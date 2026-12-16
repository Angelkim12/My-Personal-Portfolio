# My Personal Portfolio

A responsive personal portfolio for Angel Kim, built with HTML, CSS, and vanilla JavaScript.

## Features

- Responsive desktop, tablet, and mobile layouts
- Sticky navigation with a mobile menu
- Light and dark themes
- Active-section highlighting and smooth scrolling
- Scroll reveal animations and a back-to-top button
- About, skills, education, and contact sections
- Client-side contact form validation
- Reduced-motion support

## Project Structure

```text
My Personal Portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Run Locally

No build tools or dependencies are required.

1. Open this project folder in Visual Studio Code.
2. Open `index.html`.
3. Use the **Live Server** extension, or open `index.html` directly in a browser.

To use Live Server:

1. Install the **Live Server** extension by Vercel.
2. Right-click `index.html` and select **Open with Live Server**.

## Personalization

Update the portfolio content in `index.html`, including:

- Name and introduction
- About Me information
- Technical and personal skills
- Education details
- Email and social links
- Footer name

Update the theme colors in the `:root` and `html[data-theme="dark"]` sections of `css/style.css`.

## Contact Form

The contact form validates the name, email, subject, and message before submission. It is a front-end demo only and does not send or store messages. Connect a form service or backend to receive submissions.

## Testing

Check the following before publishing:

- Navigation links and the mobile menu
- Light and dark themes
- Contact form validation
- Back-to-top button
- Desktop, tablet, and mobile layouts
- Keyboard navigation and visible focus states
