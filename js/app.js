/**
 * Prompt Database App
 * Author: Duong Van
 * Version: 1.0
 */

// Global state
let allPrompts = [];
let filteredPrompts = [];
let currentPrompt = null;
let activeCategory = null;
let activeFilter = 'all';
let sortBy = 'score';

// Category colors
const categoryColors = {
    'BUILD_SAAS': '#00d9ff',
    'BUILD_TOOLS': '#00b4d8',
    'BUILD_GAMES': '#48cae4',
    'LEARN_DEEP': '#9b5de5',
    'LEARN_AI': '#f15bb5',
    'RESEARCH': '#fee440',
    'CREATE_CONTENT': '#00f5d4',
    'SOLVE_ALGORITHMS': '#ff6b6b',
    'WILDCARD': '#ffd93d',
    'CONSULTING_SERVICES': '#00ff88',
    'AUTOMATION_SCRIPTS': '#72efdd',
    'JAPANESE_MARKET': '#ff9f1c',
    'FAMILY_PROJECTS': '#ff85a1',
    'META_PRODUCTIVITY': '#a5b4fc',
    'RARE_TECHNIQUES': '#ef476f',
    'UNCONVENTIONAL_PROJECTS': '#06d6a0',
    'EXPERIMENTAL_AI': '#118ab2',
    'NICHE_MARKETS': '#ffd166',
    'QUICK_WINS': '#06ffa5'
};

// Initialize app
async function init() {
    showLoading(true);
    
    try {
        // Load prompts data
        const response = await fetch('data/prompts.json');
        const data = await response.json();
        
        // Flatten all prompts
        Object.entries(data).forEach(([category, categoryData]) => {
            if (categoryData.prompts) {
                categoryData.prompts.forEach(prompt => {
                    allPrompts.push({
                        ...prompt,
                        category: category,
                        categoryColor: categoryColors[category] || '#888',
                        categoryDescription: categoryData.description || ''
                    });
                });
            }
        });
        
        // Calculate stats
        updateStats();
        
        // Render UI
        renderCategories(data);
        applyFilters();
        
        // Setup event listeners
        setupEventListeners();
        
    } catch (error) {
        console.error('Error loading prompts:', error);
        showError('Failed to load prompts. Please refresh the page.');
    }
    
    showLoading(false);
}

// Update statistics
function updateStats() {
    document.getElementById('totalCount').textContent = allPrompts.length;
    document.getElementById('categoryCount').textContent = Object.keys(categoryColors).filter(
        cat => allPrompts.some(p => p.category === cat)
    ).length;
    document.getElementById('hoursValue').textContent = allPrompts.reduce(
        (sum, p) => sum + (p.estimated_hours || 0), 0
    ).toLocaleString();
}

// Render category tags
function renderCategories(data) {
    const container = document.getElementById('categories');
    const categoryCounts = {};
    
    allPrompts.forEach(p => {
        categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });
    
    const categories = Object.keys(data).filter(key => categoryCounts[key] > 0);
    
    container.innerHTML = categories.map(key => {
        const count = categoryCounts[key] || 0;
        const color = categoryColors[key] || '#888';
        const displayName = formatCategoryName(key);
        return `
            <span class="category-tag" 
                  data-category="${key}" 
                  style="border-color: ${color}"
                  title="${data[key].description || ''}">
                ${displayName} (${count})
            </span>
        `;
    }).join('');
}

// Format category name for display
function formatCategoryName(name) {
    return name.replace(/_/g, ' ').toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Render prompts grid
function renderPrompts(prompts) {
    const grid = document.getElementById('promptsGrid');
    const empty = document.getElementById('emptyState');
    const info = document.getElementById('resultsInfo');
    
    // Update filtered count
    document.getElementById('filteredCount').textContent = prompts.length;
    
    if (prompts.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'block';
        info.innerHTML = '';
        return;
    }
    
    empty.style.display = 'none';
    info.innerHTML = `
        <span>Showing <strong>${prompts.length}</strong> prompt${prompts.length !== 1 ? 's' : ''}</span>
        <select class="sort-select" id="sortSelect" onchange="handleSort(this.value)">
            <option value="score" ${sortBy === 'score' ? 'selected' : ''}>Sort by: Best Score</option>
            <option value="hours-asc" ${sortBy === 'hours-asc' ? 'selected' : ''}>Sort by: Quickest First</option>
            <option value="hours-desc" ${sortBy === 'hours-desc' ? 'selected' : ''}>Sort by: Longest First</option>
            <option value="money" ${sortBy === 'money' ? 'selected' : ''}>Sort by: Monetization</option>
            <option value="learning" ${sortBy === 'learning' ? 'selected' : ''}>Sort by: Learning Value</option>
            <option value="unique" ${sortBy === 'unique' ? 'selected' : ''}>Sort by: Uniqueness</option>
        </select>
    `;
    
    grid.innerHTML = prompts.map(p => `
        <div class="prompt-card" 
             onclick="openModal('${p.id}')"
             style="--card-accent-color: ${p.categoryColor}">
            <div class="prompt-id">
                ${p.id}
                <span class="prompt-category">• ${formatCategoryName(p.category)}</span>
            </div>
            <div class="prompt-title">${escapeHtml(p.title)}</div>
            <div class="prompt-meta">
                <div class="meta-item">
                    ⏱️ <strong>${p.estimated_hours}</strong>hr
                </div>
                <div class="meta-item">
                    💰 <span class="score-stars">${renderStars(p.monetization_potential)}</span>
                </div>
                <div class="meta-item">
                    📚 <span class="score-stars">${renderStars(p.learning_value)}</span>
                </div>
                <div class="meta-item">
                    🎲 <span class="score-stars">${renderStars(p.uniqueness)}</span>
                </div>
            </div>
            <div class="prompt-tags">
                ${renderTags(p.tags)}
            </div>
        </div>
    `).join('');
}

// Render star rating
function renderStars(score) {
    return '★'.repeat(score) + '☆'.repeat(5 - score);
}

// Render tags
function renderTags(tags) {
    if (!tags || tags.length === 0) return '';
    
    return tags.slice(0, 5).map(tag => {
        let className = 'tag';
        if (tag === 'priority') className += ' priority';
        if (tag === 'high-value') className += ' high-value';
        return `<span class="${className}">${escapeHtml(tag)}</span>`;
    }).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Setup event listeners
function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(applyFilters, 300);
    });
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    // Category tags
    document.getElementById('categories').addEventListener('click', (e) => {
        if (e.target.classList.contains('category-tag')) {
            handleCategoryClick(e.target);
        }
    });
    
    // Modal close
    document.getElementById('modal').addEventListener('click', (e) => {
        if (e.target.id === 'modal') closeModal();
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            searchInput.focus();
        }
    });
}

// Handle filter button click
function handleFilter(e) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    activeFilter = e.target.dataset.filter;
    applyFilters();
}

// Handle category click
function handleCategoryClick(tag) {
    const category = tag.dataset.category;
    
    if (activeCategory === category) {
        activeCategory = null;
        tag.classList.remove('active');
    } else {
        document.querySelectorAll('.category-tag').forEach(t => t.classList.remove('active'));
        activeCategory = category;
        tag.classList.add('active');
    }
    
    applyFilters();
}

// Handle sort change
function handleSort(value) {
    sortBy = value;
    applyFilters();
}

// Apply all filters and sort
function applyFilters() {
    const searchValue = document.getElementById('searchInput').value.toLowerCase().trim();
    const searchTerms = searchValue.split(/\s+/).filter(t => t.length > 0);
    
    // Filter prompts
    filteredPrompts = allPrompts.filter(p => {
        // Search filter
        const matchesSearch = searchTerms.length === 0 || searchTerms.every(term =>
            p.title.toLowerCase().includes(term) ||
            p.id.toLowerCase().includes(term) ||
            (p.tags || []).some(t => t.toLowerCase().includes(term)) ||
            (p.prompt || '').toLowerCase().includes(term) ||
            p.category.toLowerCase().replace(/_/g, ' ').includes(term)
        );
        
        // Category filter
        const matchesCategory = !activeCategory || p.category === activeCategory;
        
        // Button filter
        let matchesFilter = true;
        switch (activeFilter) {
            case 'quick':
                matchesFilter = p.estimated_hours <= 4;
                break;
            case 'money':
                matchesFilter = p.monetization_potential >= 5;
                break;
            case 'learn':
                matchesFilter = p.learning_value >= 5;
                break;
            case 'unique':
                matchesFilter = p.uniqueness >= 5;
                break;
            case 'priority':
                matchesFilter = (p.tags || []).includes('priority');
                break;
        }
        
        return matchesSearch && matchesCategory && matchesFilter;
    });
    
    // Sort prompts
    filteredPrompts.sort((a, b) => {
        switch (sortBy) {
            case 'hours-asc':
                return a.estimated_hours - b.estimated_hours;
            case 'hours-desc':
                return b.estimated_hours - a.estimated_hours;
            case 'money':
                return b.monetization_potential - a.monetization_potential;
            case 'learning':
                return b.learning_value - a.learning_value;
            case 'unique':
                return b.uniqueness - a.uniqueness;
            case 'score':
            default:
                const scoreA = a.monetization_potential + a.learning_value + a.uniqueness;
                const scoreB = b.monetization_potential + b.learning_value + b.uniqueness;
                return scoreB - scoreA;
        }
    });
    
    renderPrompts(filteredPrompts);
}

// Open modal with prompt details
function openModal(id) {
    currentPrompt = allPrompts.find(p => p.id === id);
    if (!currentPrompt) return;
    
    const modal = document.getElementById('modal');
    
    document.getElementById('modalId').innerHTML = `
        ${currentPrompt.id} 
        <span style="color: ${currentPrompt.categoryColor}">• ${formatCategoryName(currentPrompt.category)}</span>
    `;
    
    document.getElementById('modalTitle').textContent = currentPrompt.title;
    
    document.getElementById('modalMeta').innerHTML = `
        <div class="meta-item">
            ⏱️ <strong>${currentPrompt.estimated_hours}</strong> hours
        </div>
        <div class="meta-item">
            <span class="difficulty ${currentPrompt.difficulty}">${currentPrompt.difficulty}</span>
        </div>
        <div class="meta-item">
            💰 Monetization: <span class="score-stars">${renderStars(currentPrompt.monetization_potential)}</span>
        </div>
        <div class="meta-item">
            📚 Learning: <span class="score-stars">${renderStars(currentPrompt.learning_value)}</span>
        </div>
        <div class="meta-item">
            🎲 Uniqueness: <span class="score-stars">${renderStars(currentPrompt.uniqueness)}</span>
        </div>
    `;
    
    document.getElementById('modalTags').innerHTML = `
        <div class="prompt-tags">
            ${(currentPrompt.tags || []).map(t => 
                `<span class="tag ${t === 'priority' ? 'priority' : ''}">${escapeHtml(t)}</span>`
            ).join('')}
        </div>
    `;
    
    document.getElementById('modalPrompt').textContent = currentPrompt.prompt;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    document.getElementById('modal').classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Copy prompt to clipboard
async function copyPrompt() {
    if (!currentPrompt) return;
    
    try {
        await navigator.clipboard.writeText(currentPrompt.prompt);
        showToast('✅ Prompt copied to clipboard!');
    } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = currentPrompt.prompt;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('✅ Prompt copied to clipboard!');
    }
}

// Show toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Show/hide loading state
function showLoading(show) {
    const grid = document.getElementById('promptsGrid');
    if (show) {
        grid.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    }
}

// Show error message
function showError(message) {
    const grid = document.getElementById('promptsGrid');
    grid.innerHTML = `
        <div class="empty-state">
            <div class="icon">❌</div>
            <p>${escapeHtml(message)}</p>
        </div>
    `;
}

// Download all prompts as JSON
function downloadPrompts() {
    const dataStr = JSON.stringify(allPrompts, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prompts-database.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('📥 Prompts downloaded!');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
