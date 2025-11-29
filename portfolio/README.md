# Personal Portfolio Website

A modern, responsive personal portfolio website built with HTML, CSS, and JavaScript. This portfolio showcases your skills, projects, resume, and contact information in a professional and visually appealing way.

## 🌟 Features

- **Responsive Design** - Works perfectly on all devices (desktop, tablet, mobile)
- **Modern UI** - Clean and professional interface with smooth animations
- **Easy to Customize** - Simple HTML/CSS structure for easy personalization
- **Sections Include:**
  - Header with navigation
  - Hero section with introduction
  - About section with profile image and bio
  - Skills section with progress bars
  - Projects showcase with images
  - Resume download section
  - Contact section with form
  - Footer with social links

## 📁 Project Structure

```
portfolio/
│
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── README.md           # This file
│
├── images/             # Image assets folder
│   ├── README.md       # Image instructions
│   ├── profile.jpg     # Your profile photo (add this)
│   ├── project1.jpg    # Project screenshots (add these)
│   ├── project2.jpg
│   ├── project3.jpg
│   ├── project4.jpg
│   ├── project5.jpg
│   └── project6.jpg
│
└── resume/             # Resume folder
    ├── README.md       # Resume instructions
    └── resume.pdf      # Your resume PDF (add this)
```

## 🚀 Getting Started

### 1. Customize Your Information

Open `index.html` and replace the placeholder content with your own information:

#### Header & Hero Section

- Replace "Your Name" with your actual name
- Update the tagline (e.g., "Web Developer | Designer | Problem Solver")
- Modify the hero description

#### About Section

- Add your profile photo to the `images/` folder as `profile.jpg`
- Write your own bio (replace the placeholder text)
- Update location, education, and availability information

#### Skills Section

- List your actual skills
- Adjust the skill bar percentages (change `style="width: XX%"`)
- Add or remove skill categories as needed

#### Projects Section

- Add your project screenshots to the `images/` folder
- Update project titles and descriptions
- Change technology tags
- Add links to live projects or GitHub repos (replace `#` with actual URLs)

#### Resume Section

- Add your resume PDF to the `resume/` folder as `resume.pdf`
- Update the career highlights list

#### Contact Section

- Replace email address: `your.email@example.com`
- Replace phone number: `+1 (234) 567-890`
- Update location information
- Add your social media links (LinkedIn, GitHub, Twitter, Instagram)

#### Footer

- Update copyright year if needed
- Add any additional links

### 2. Add Your Images

1. Place your profile photo in the `images/` folder as `profile.jpg`
2. Add project screenshots as `project1.jpg`, `project2.jpg`, etc.
3. See `images/README.md` for image specifications

**Temporary Placeholder Images:**
While you're setting up, you can use placeholder services:

- https://via.placeholder.com/400x400 (for profile)
- https://via.placeholder.com/800x600 (for projects)

### 3. Add Your Resume

1. Save your resume as `resume.pdf`
2. Place it in the `resume/` folder
3. See `resume/README.md` for resume tips

### 4. Customize Colors (Optional)

To change the color scheme, edit the CSS variables in `styles.css`:

```css
:root {
  --primary-color: #2563eb; /* Main blue color */
  --secondary-color: #1e40af; /* Darker blue */
  --accent-color: #3b82f6; /* Light blue */
  /* ... other colors */
}
```

Popular color schemes:

- **Purple:** `--primary-color: #8b5cf6;`
- **Green:** `--primary-color: #10b981;`
- **Orange:** `--primary-color: #f97316;`
- **Pink:** `--primary-color: #ec4899;`

## 🌐 How to View Your Portfolio

### Option 1: Open Directly in Browser

1. Navigate to the portfolio folder
2. Double-click `index.html`
3. It will open in your default web browser

### Option 2: Use Live Server (Recommended for Development)

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Your portfolio will open with auto-reload on changes

### Option 3: Local Server with Python

```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

## 📤 Deployment

### Deploy to GitHub Pages (Free)

1. Create a GitHub repository
2. Push your portfolio files to the repository
3. Go to Settings > Pages
4. Select main branch as source
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Other Hosting Options

- **Netlify** - Drag and drop deployment (free)
- **Vercel** - One-click deployment (free)
- **Surge** - Command-line deployment (free)
- **000webhost** - Free web hosting
- **InfinityFree** - Free hosting with cPanel

## ✨ Features Included

### Interactive Elements

- Smooth scrolling navigation
- Mobile-responsive hamburger menu
- Animated skill progress bars
- Hover effects on projects and buttons
- Scroll-to-top button
- Form validation on contact form

### Responsive Design

- Mobile-first approach
- Breakpoints for tablets and desktops
- Fluid layouts and flexible images
- Touch-friendly navigation on mobile

## 🛠️ Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling and animations
- **JavaScript** - Interactivity and dynamic features
- **Font Awesome** - Icons (loaded via CDN)
- **Google Fonts** - Typography (optional)

## 📝 Customization Tips

### Adding More Projects

1. Copy a project card div from the HTML
2. Paste it in the projects grid
3. Update the image, title, description, and tags

### Changing Fonts

Add this to the `<head>` section of `index.html`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

Then update the CSS:

```css
body {
  font-family: "Poppins", sans-serif;
}
```

### Adding More Sections

You can add sections like:

- Testimonials
- Blog posts
- Certifications
- Experience timeline
- Contact form backend integration

## 🤝 Contact Form Setup

The current contact form shows an alert. To make it functional:

### Option 1: Formspree (Easiest)

1. Go to https://formspree.io/
2. Create a free account
3. Update the form in `index.html`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST"></form>
```

### Option 2: EmailJS

1. Create account at https://www.emailjs.com/
2. Follow their integration guide
3. Update `script.js` with their SDK

### Option 3: Backend Integration

Implement your own backend with:

- Node.js + Express
- Python + Flask/Django
- PHP

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🐛 Troubleshooting

### Images not showing?

- Check that image files are in the correct folder
- Verify file names match exactly (case-sensitive)
- Ensure image paths in HTML are correct

### Styles not loading?

- Confirm `styles.css` is in the same folder as `index.html`
- Check for typos in the `<link>` tag
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)

### JavaScript not working?

- Open browser console (F12) to check for errors
- Ensure `script.js` is in the same folder
- Verify the `<script>` tag at the end of `index.html`

## 📄 License

This portfolio template is free to use for personal and commercial projects. Attribution is appreciated but not required.

## 🎉 Next Steps

1. ✅ Customize all placeholder content
2. ✅ Add your images and resume
3. ✅ Test on different devices
4. ✅ Deploy to a hosting service
5. ✅ Share your portfolio with the world!

## 💡 Need Help?

- Check the comments in the code files
- Review the README files in each folder
- Search for HTML/CSS/JavaScript tutorials online
- Customize and experiment!

---

**Good luck with your portfolio! 🚀**

Made with ❤️ for aspiring developers
