# 🕸️ Spider Web Background - Quick Setup Guide

Your portfolio now has an **interactive animated spider web background** in the hero section!

## ✅ What's Been Added

### New Files Created:
```
background/
├── spider.js           # Main animation engine
├── spider.css          # Animation styling
├── spider-init.js      # Auto-initialization
└── README.md           # Detailed documentation
```

### Updated Files:
- `index.html` - Added spider background scripts and styles

## 🎨 What You'll See

- **Animated Particles**: Hundreds of colorful circles floating across the hero section
- **Spider Web Lines**: Dynamic connections between particles and your mouse cursor
- **Interactive Movement**: Particles are attracted to your mouse and glow brighter
- **Smooth Animations**: 60fps performance with CSS transitions
- **Responsive Design**: Works on all screen sizes

## 🚀 How to View

1. **Start a local server** (required for the modular structure):
   ```cmd
   cd d:\code\CODSOFT\portfolio
   python -m http.server 8000
   ```

2. **Open in browser**: http://localhost:8000

3. **Move your mouse** over the hero section to see the interactive effects!

## ⚙️ Customization Options

### Change Particle Count
Edit `background/spider.js`, line 49:
```javascript
const numCircles = Math.floor((width * height) / 8000);
// Smaller number = more particles (e.g., 5000)
// Larger number = fewer particles (e.g., 10000)
```

### Adjust Interaction Range
Edit `background/spider.js`, line 85:
```javascript
const maxDistance = 200;
// Increase for wider mouse effect
// Decrease for tighter mouse effect
```

### Change Colors
Edit `background/spider.js`, line 51:
```javascript
const hue = Math.random() * 360;
// For blue theme: const hue = Math.random() * 60 + 180;
// For purple theme: const hue = Math.random() * 60 + 270;
```

### Modify Background Gradient
Edit `background/spider.css`:
```css
.spider-gradient {
    background: linear-gradient(to bottom right, 
        rgba(26, 26, 46, 1),     /* Change these */
        rgba(0, 0, 0, 1),         /* to your */
        rgba(22, 22, 42, 1));     /* preferred colors */
}
```

## 🎯 Features

- ✨ Particle system with dynamic behavior
- 🕸️ Web connections to mouse and between particles
- 🎨 Rainbow color particles with brightness effects
- 📱 Fully responsive (adapts to screen size)
- ⚡ Performance optimized
- 🖱️ Mouse tracking with smooth animations

## 🔧 Troubleshooting

### Animation Not Showing?
1. Make sure you're using a **local server** (not opening index.html directly)
2. Check browser console (F12) for errors
3. Verify all files are in the `background/` folder

### Performance Issues?
1. Reduce particle count in `spider.js`
2. Lower the interaction distance
3. Close other browser tabs

### Want to Disable It?
Comment out these lines in `index.html`:
```html
<!-- <link rel="stylesheet" href="background/spider.css"> -->
<!-- <script src="background/spider.js"></script> -->
<!-- <script src="background/spider-init.js"></script> -->
```

## 📖 More Information

See `background/README.md` for detailed documentation and advanced customization options.

## 🎉 Enjoy!

Your portfolio now has a stunning animated background that will impress visitors!

**Pro tip**: Try moving your mouse slowly across the hero section to see the web connections form and particles follow your cursor.

---

Created with ❤️ for an amazing portfolio experience
