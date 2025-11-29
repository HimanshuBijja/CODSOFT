# Spider Web Animation Background

An interactive animated background with particles that respond to mouse movement, creating a spider web effect.

## Files

- **spider.js** - Main animation logic and particle system
- **spider.css** - Styling for the animation elements
- **spider-init.js** - Initialization script that applies the animation to the hero section

## Features

- ✨ Particle system with hundreds of animated circles
- 🕸️ Dynamic web connections between particles
- 🖱️ Interactive mouse tracking with particle attraction
- 🎨 Colorful particles with HSL color gradients
- 📱 Fully responsive and performance-optimized
- 🔄 Smooth animations using CSS transitions and requestAnimationFrame

## How to Use

### 1. Include the Files

Add these links to your `index.html` in the `<head>` section:

```html
<!-- Spider Background -->
<link rel="stylesheet" href="background/spider.css">
```

Add these scripts before the closing `</body>` tag:

```html
<!-- Spider Background Scripts -->
<script src="background/spider.js"></script>
<script src="background/spider-init.js"></script>
```

### 2. It's Already Applied!

The spider web animation is automatically applied to your hero section (`.hero` element).

## How It Works

1. **Particle Generation**: Creates particles based on screen size
2. **Mouse Tracking**: Tracks mouse position across the hero section
3. **Particle Movement**: Particles are attracted to the mouse cursor
4. **Web Connections**: Lines are drawn between:
   - Mouse cursor and nearby particles
   - Nearby particles to each other
5. **Color Animation**: Particles brighten and become more opaque near the cursor

## Customization

### Adjust Number of Particles

In `spider.js`, line ~49:
```javascript
const numCircles = Math.floor((width * height) / 8000);
// Change 8000 to a smaller number for more particles
// Change to a larger number for fewer particles
```

### Change Interaction Distance

In `spider.js`, line ~85:
```javascript
const maxDistance = 200;
// Increase for wider interaction range
// Decrease for tighter interaction range
```

### Modify Connection Distance

In `spider.js`, line ~192:
```javascript
if (distance < 80) {
// Change 80 to adjust when circles connect
```

### Change Colors

In `spider.css`, update the gradient:
```css
.spider-title h1 {
    background: linear-gradient(to right, 
        rgba(0, 164, 196, 0.7),  /* Change these colors */
        rgba(19, 9, 77, 0.7));
}
```

Or in `spider.js`, line ~51 for particle colors:
```javascript
const hue = Math.random() * 360; // Random colors
// Or set a fixed range: const hue = Math.random() * 60 + 180; (blue range)
```

## Performance Notes

- Uses `requestAnimationFrame` for smooth 60fps animations
- Particle count adapts to screen size
- Optimized SVG line drawing
- Efficient distance calculations
- Minimal DOM manipulation

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- Requires ES6 support

## Troubleshooting

### Animation Not Showing

1. Make sure all three files are loaded:
   ```html
   <link rel="stylesheet" href="background/spider.css">
   <script src="background/spider.js"></script>
   <script src="background/spider-init.js"></script>
   ```

2. Check browser console for errors (F12)

3. Verify the hero section exists with class `.hero`

### Performance Issues

1. Reduce particle count in `spider.js` (increase the divisor)
2. Reduce interaction distance
3. Limit connection distance between particles

### Particles Not Moving

1. Check that JavaScript is enabled
2. Verify mouse events are working (check console)
3. Try refreshing the page

## Disable the Animation

To temporarily disable:

1. Comment out the script tags in `index.html`:
   ```html
   <!-- <script src="background/spider.js"></script> -->
   <!-- <script src="background/spider-init.js"></script> -->
   ```

Or permanently remove the background folder and script references.

## Credits

Inspired by interactive particle systems and spider web visualizations.
Adapted for vanilla JavaScript from React implementation.

---

**Enjoy your interactive animated background! 🎨✨**
