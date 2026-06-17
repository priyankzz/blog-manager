# BlogForge — Content Creator Blog Manager

A clean, minimal React app for freelance writers to manage blog drafts and published posts.

## Features

- **Create / Edit / Delete** posts with a rich text editor
- **Draft vs Published** status toggle — instantly switch between states
- **Search** across titles, content, and tags in real time
- **View detailed blog page** with read time, word count, and formatted content
- **Tag system** to organize your posts
- **Persistent storage** via localStorage — your posts survive page refreshes

## Tech Stack

- React 18
- React Router v6
- Context API + localStorage
- CSS Modules (component-scoped styles)
- Google Fonts (Playfair Display + Inter)

---

## Getting Started

### Prerequisites
- Node.js v16+
- npm v8+

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/blog-manager.git
cd blog-manager

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
npm run build
```

---

## Project Structure

```
src/
├── context/
│   └── BlogContext.js     # Global state (posts CRUD + localStorage)
├── components/
│   ├── Navbar.js / .css   # Top navigation
│   └── PostCard.js / .css # Post grid card
├── pages/
│   ├── Dashboard.js / .css    # Home — post list, search, filter
│   ├── PostEditor.js / .css   # Create & edit posts
│   └── PostDetail.js / .css   # Single post view
├── App.js                 # Router + provider setup
├── index.js               # React entry point
└── index.css              # Global design tokens
```

---

## Pushing to GitHub

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: BlogForge Content Manager"

# Add your GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/blog-manager.git

# Push
git push -u origin main
```

---

## License

MIT
