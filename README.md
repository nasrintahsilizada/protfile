# Nasrin's Portfolio Website

A modern, responsive portfolio website built with React featuring dark/light mode toggle and beautiful UI/UX design.

## ✨ Features

- **🌓 Dark/Light Mode** - Seamless theme switching with persistent preferences
- **📱 Fully Responsive** - Optimized for all devices and screen sizes
- **🎨 Modern UI/UX** - Clean, professional design with smooth animations
- **⚡ Fast Performance** - Built with Vite for lightning-fast development and builds
- **♿ Accessible** - Semantic HTML and ARIA labels for better accessibility
- **🎯 Smooth Navigation** - Scroll-to-section navigation with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd protfilo-pro
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with CSS variables for theming
- **Context API** - State management for theme

## 📂 Project Structure

```
protfilo-pro/
├── src/
│   ├── components/        # React components
│   │   ├── Header.jsx     # Navigation header
│   │   ├── Hero.jsx       # Hero section
│   │   ├── About.jsx      # About section
│   │   ├── Skills.jsx     # Skills showcase
│   │   ├── Projects.jsx   # Projects portfolio
│   │   ├── Contact.jsx    # Contact form
│   │   └── Footer.jsx     # Footer
│   ├── contexts/          # React contexts
│   │   └── ThemeContext.jsx
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
└── index.html             # HTML template
```

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/index.css`:

```css
:root[data-theme="light"] {
  --accent-color: #6366f1;  /* Primary accent color */
  --bg-primary: #ffffff;     /* Background color */
  /* ... other variables */
}
```

### Updating Content

- **Personal Info**: Edit `src/components/Hero.jsx`
- **About Section**: Edit `src/components/About.jsx`
- **Skills**: Edit the skills array in `src/components/Skills.jsx`
- **Projects**: Edit the projects array in `src/components/Projects.jsx`
- **Contact Info**: Edit `src/components/Contact.jsx`

## 📱 Sections

1. **Hero** - Introduction with animated typing effect
2. **About** - Personal story and highlights
3. **Skills** - Technical skills with filterable categories
4. **Projects** - Portfolio showcase with modal details
5. **Contact** - Contact form and information
6. **Footer** - Links and copyright

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

**Nasrin**

- Portfolio: [Your Portfolio URL]
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

