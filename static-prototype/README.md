# AI Expert Platform - Static Prototype

This is a front-end-only prototype for a "Mercor for China" style platform connecting AI labs with domain experts for AI model fine-tuning.

## 📁 Files Included

- **index.html** - Main HTML file with all website sections
- **styles.css** - All styling including modern dark theme with gradients
- **script.js** - Interactive features (project modals, smooth scrolling)

## 🚀 How to Use

### Local Testing

Simply open `index.html` in your web browser:

1. Navigate to the `static-prototype` folder
2. Double-click `index.html`
3. Your default browser will open and display the website

That's it! No installation, no build process, no dependencies needed.

### Making Changes

All files are heavily commented to help you understand what each section does:

- **HTML**: Each section is clearly labeled (HERO, WHAT WE DO, BROWSE PROJECTS, etc.)
- **CSS**: Organized by section with clear comments
- **JS**: Functions are documented with comments explaining their purpose

Feel free to:
- Change colors in the CSS (search for color codes like `#8b5cf6` or `#ec4899`)
- Edit text content directly in the HTML
- Add or remove projects in the `projects` array in `script.js`
- Modify contact information in the "Get In Touch" section

## 🌐 Deploying to the Web

### Option 1: Netlify (Recommended - Easiest)

1. **Prepare your files:**
   - Create a ZIP file containing all three files (index.html, styles.css, script.js)
   - Or just drag the folder directly

2. **Deploy:**
   - Go to [Netlify Drop](https://app.netlify.com/drop)
   - Drag and drop your folder or ZIP file
   - Netlify will give you a live URL instantly (e.g., `random-name-123.netlify.app`)
   - You can customize the URL in Netlify settings

3. **Custom domain (optional):**
   - In Netlify dashboard, go to "Domain settings"
   - Add your own domain name if you have one

### Option 2: Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "Add New Project"
3. Upload your folder
4. Deploy - you'll get a live URL

### Option 3: GitHub Pages

1. Create a GitHub repository
2. Upload these files to the repository
3. Go to repository Settings → Pages
4. Select the branch to deploy
5. Your site will be live at `username.github.io/repository-name`

### Option 4: Surge

1. Install Surge: `npm install -g surge` (one-time setup)
2. Navigate to the `static-prototype` folder in terminal
3. Run `surge`
4. Follow prompts to get a live URL

## 📝 Customization Guide

### Changing Colors

The main brand colors are:
- Primary purple: `#8b5cf6`
- Accent pink: `#ec4899`
- Light purple: `#a78bfa`

Search for these in `styles.css` and replace with your preferred colors.

### Adding/Removing Projects

Edit the `projects` array in `script.js`:

```javascript
const projects = [
    {
        id: 0,
        tag: "Your Category",
        title: "Project Name",
        brief: "Short description",
        fullDescription: "Longer description...",
        requirements: ["Requirement 1", "Requirement 2"],
        skills: ["Skill 1", "Skill 2"],
        duration: "3-6 months",
        commitment: "10 hours/week"
    },
    // Add more projects...
];
```

Then add a corresponding card in the HTML "Browse Projects" section.

### Updating Contact Information

Find the "Get In Touch" section in `index.html` and update:
- Email address
- WeChat ID

### Changing Company Name

Search for "AI Expert Platform" in all files and replace with your company name.

## 🎨 Design Features

- **Dark theme** with gradient backgrounds
- **Responsive design** - works on desktop, tablet, and mobile
- **Smooth animations** - hover effects and transitions
- **Modal dialogs** for project details
- **Clean typography** using system fonts
- **No external dependencies** - everything is self-contained

## 📱 Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## 💡 Tips for Showing to Investors/CTOs

1. **Mobile view**: Make sure to show how it looks on mobile (resize browser window)
2. **Interactivity**: Click on project cards to show the modal feature
3. **Smooth scrolling**: Use the "For AI Labs" and "For Experts" buttons to demonstrate navigation
4. **Professional look**: Point out the modern design and attention to detail

## ❓ Need Help?

If you need to make changes and aren't sure how:

1. Each HTML section is labeled with comments like `<!-- ========== HERO SECTION ========== -->`
2. CSS is organized by section matching the HTML
3. JavaScript functions have descriptive names and comments

## 📊 What's NOT Included (Intentionally)

This prototype does NOT include:
- Backend server
- Database
- User authentication
- Form submissions (contact forms are placeholders)
- Payment processing
- Real project management

These can be added later when working with a technical co-founder or CTO.

---

**Ready to deploy?** Zip this folder and drop it on Netlify - you'll have a live site in 30 seconds! 🚀
