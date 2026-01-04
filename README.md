# 🎯 Prompt Database

> 114+ curated prompts for Claude Code mastery

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Prompts](https://img.shields.io/badge/prompts-114+-green.svg)
![Categories](https://img.shields.io/badge/categories-19-orange.svg)

## 🌐 Live Demo

**[View Live Site](https://YOUR_USERNAME.github.io/prompt-database/)**

## 📸 Screenshot

![Prompt Database Screenshot](https://via.placeholder.com/800x450/1a1a2e/00d9ff?text=Prompt+Database+Preview)

## ✨ Features

- 🔍 **Smart Search** - Search by title, tags, or content
- 🏷️ **Category Filters** - 19 categories (SaaS, AI, Games, etc.)
- ⭐ **Quality Scores** - Monetization, Learning, Uniqueness ratings
- ⚡ **Quick Filters** - Find quick wins, high-value prompts
- 📋 **One-Click Copy** - Copy prompts directly to clipboard
- 📱 **Responsive** - Works on desktop and mobile
- 🌙 **Dark Mode** - Easy on the eyes

## 📦 Categories

| Category | Prompts | Description |
|----------|---------|-------------|
| BUILD_SAAS | 10 | Full SaaS products |
| BUILD_TOOLS | 5 | Developer tools |
| BUILD_GAMES | 5 | Games for kids |
| LEARN_DEEP | 5 | Deep technical learning |
| LEARN_AI | 5 | AI/ML topics |
| RESEARCH | 5 | Market research |
| CREATE_CONTENT | 5 | YouTube, ebooks |
| SOLVE_ALGORITHMS | 5 | Algorithms |
| WILDCARD | 10 | Creative projects |
| CONSULTING_SERVICES | 5 | Consulting frameworks |
| AUTOMATION_SCRIPTS | 5 | Productivity automation |
| JAPANESE_MARKET | 5 | Japan-specific |
| FAMILY_PROJECTS | 5 | Projects with kids |
| META_PRODUCTIVITY | 5 | Self-improvement |
| RARE_TECHNIQUES | 8 | Advanced techniques |
| UNCONVENTIONAL | 8 | Unique ideas |
| EXPERIMENTAL_AI | 5 | AI experiments |
| NICHE_MARKETS | 5 | Niche products |
| QUICK_WINS | 8 | <4 hour projects |

## 🚀 Deploy to GitHub Pages

### Option 1: Quick Deploy (Recommended)

1. **Fork this repository**
   - Click the "Fork" button at the top right

2. **Enable GitHub Pages**
   - Go to your forked repo → Settings → Pages
   - Source: "Deploy from a branch"
   - Branch: `main` / `root`
   - Click Save

3. **Access your site**
   - Wait 1-2 minutes
   - Visit: `https://YOUR_USERNAME.github.io/prompt-database/`

### Option 2: Manual Upload

1. **Create new repository**
   ```bash
   # On GitHub: Create new repo named "prompt-database"
   ```

2. **Clone and upload**
   ```bash
   git clone https://github.com/YOUR_USERNAME/prompt-database.git
   cd prompt-database
   
   # Copy all files from this project
   # Then push
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Settings → Pages → Deploy from branch: main

## 📁 Project Structure

```
prompt-database/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styles
├── js/
│   └── app.js          # Application logic
├── data/
│   └── prompts.json    # All prompts data
└── README.md           # This file
```

## 🛠️ Local Development

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/prompt-database.git
cd prompt-database

# Start local server (Python)
python -m http.server 8000

# Or use Node.js
npx serve

# Open browser
open http://localhost:8000
```

## 📝 Adding New Prompts

Edit `data/prompts.json`:

```json
{
  "YOUR_CATEGORY": {
    "description": "Category description",
    "prompts": [
      {
        "id": "CAT-001",
        "title": "Prompt Title",
        "prompt": "Full prompt text...",
        "estimated_hours": 5,
        "difficulty": "medium",
        "monetization_potential": 4,
        "learning_value": 5,
        "uniqueness": 4,
        "tags": ["tag1", "tag2"]
      }
    ]
  }
}
```

## 🎨 Customization

### Change Colors

Edit `css/style.css`:

```css
:root {
    --accent-cyan: #00d9ff;
    --accent-green: #00ff88;
    /* ... */
}
```

### Add Category Colors

Edit `js/app.js`:

```javascript
const categoryColors = {
    'YOUR_CATEGORY': '#ff6b6b',
    // ...
};
```

## 📊 Stats

- **Total Prompts:** 114+
- **Total Hours of Work:** 1,091+
- **Categories:** 19
- **Average Time per Prompt:** ~10 hours

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use and modify!

## 👤 Author

**Duong Van**

- GitHub: [@duongvan](https://github.com/duongvan)
- YouTube: [Code with AI](https://youtube.com/@codewithAI)

## 🙏 Acknowledgments

- Built with Claude Code
- Inspired by the need to maximize AI subscription ROI

---

⭐ **Star this repo if you find it useful!**
