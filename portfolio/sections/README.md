# Portfolio Sections

This folder contains modular HTML files for each section of the portfolio website. Each section is stored in a separate file for easier maintenance and updates.

## Section Files

1. **header.html** - Navigation bar and hero section
2. **about.html** - About me section with profile image and bio
3. **skills.html** - Skills section with progress bars
4. **projects.html** - Projects showcase grid
5. **resume.html** - Resume download and career highlights
6. **contact.html** - Contact information and form
7. **footer.html** - Footer with links and copyright

## How It Works

The main `index.html` file uses JavaScript to dynamically load these section files using the Fetch API. This modular approach offers several benefits:

### Benefits of Modular Structure

- **Easy Maintenance**: Update individual sections without touching other parts
- **Better Organization**: Each section has its own file
- **Reusability**: Sections can be reused across multiple pages
- **Cleaner Code**: Smaller, focused files are easier to read and edit
- **Collaboration**: Multiple people can work on different sections simultaneously

## Editing Sections

To edit a section:

1. Open the corresponding HTML file (e.g., `about.html`)
2. Make your changes to the HTML content
3. Save the file
4. Refresh your browser to see the changes

**Note**: Since sections are loaded dynamically, you need to use a local server or open the files through a web server. Simply opening `index.html` directly may not work due to CORS restrictions.

## Using a Local Server

### Option 1: VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 2: Python HTTP Server

```bash
# Navigate to the portfolio folder
cd d:\code\CODSOFT\portfolio

# Start a simple HTTP server
python -m http.server 8000

# Open http://localhost:8000 in your browser
```

### Option 3: Node.js http-server

```bash
# Install http-server globally
npm install -g http-server

# Run from portfolio folder
http-server

# Open http://localhost:8080 in your browser
```

## File Structure

```
sections/
├── header.html      # Navigation + Hero
├── about.html       # About section
├── skills.html      # Skills with bars
├── projects.html    # Project cards
├── resume.html      # Resume download
├── contact.html     # Contact form
└── footer.html      # Footer
```

## Loading Process

The sections are loaded by `loader.js` in this order:

1. Header (navigation and hero)
2. About
3. Skills
4. Projects
5. Resume
6. Contact
7. Footer

After all sections are loaded, the interactive features are initialized (smooth scrolling, animations, etc.).

## Customization Tips

### Adding a New Section

1. Create a new HTML file in this folder (e.g., `testimonials.html`)
2. Write your section HTML
3. Add a container div in `index.html`: `<div id="testimonials-container"></div>`
4. Update `loader.js` to load the new section:
   ```javascript
   await loadSection("testimonials", "testimonials-container");
   ```

### Removing a Section

1. Delete or comment out the container div in `index.html`
2. Remove the corresponding `loadSection()` call in `loader.js`
3. Optionally delete the section HTML file

### Changing Section Order

Simply rearrange the container divs in `index.html` and/or the `loadSection()` calls in `loader.js`.

## Important Notes

- All sections use relative paths for images, CSS, and links
- Make sure paths remain correct when editing
- The CSS classes are defined in `styles.css`
- JavaScript interactions are handled by `loader.js` and `script.js`

## Troubleshooting

**Sections not loading?**

- Make sure you're using a local server (see above)
- Check browser console (F12) for errors
- Verify file names match exactly (case-sensitive on some systems)

**Styling issues?**

- Ensure `styles.css` is loaded in `index.html`
- Check that CSS class names match between HTML and CSS

**JavaScript not working?**

- Verify both `loader.js` and `script.js` are loaded
- Check browser console for errors
- Make sure sections are fully loaded before JavaScript runs

---

This modular structure makes your portfolio more maintainable and professional!
