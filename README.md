# My Personal Portfolio

A simple, responsive college-student portfolio made with HTML, CSS, and vanilla JavaScript. No build tools or backend are required.

## Project files

```text
my-personal-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── profile.jpg   (add your own image here)
```

## Open the project in Visual Studio Code

1. Create a folder named `my-personal-portfolio` wherever you keep your projects.
2. Open Visual Studio Code.
3. Choose **File > Open Folder...**, then select `my-personal-portfolio`.
4. In the Explorer panel, create `index.html`, `README.md`, a `css` folder with `style.css`, and a `js` folder with `script.js`. Add an `images` folder for your profile photo.
5. Paste the matching source code into each file and save.

## Add your profile picture

1. Copy your image into the `images` folder and name it `profile.jpg` (or update the filename in the HTML).
2. In `index.html`, find the `.portrait-placeholder` element inside the hero and replace that element with:

   ```html
   <img class="profile-photo" src="images/profile.jpg" alt="Portrait of Alex Morgan">
   ```

3. For the About Me section, you can reuse that image in another `<img>` element if you want a photo there too. Keep the `alt` text descriptive.
4. Add this rule to `css/style.css` to make the photo fill the existing frame:

   ```css
   .profile-photo {
     width: 100%;
     height: 100%;
     object-fit: cover;
     border-radius: inherit;
   }
   ```

The starter design uses a styled initials placeholder, so the page looks complete before you add a photo.

## Run with Live Server

1. In VS Code, open **Extensions** from the Activity Bar.
2. Search for **Live Server** and install the extension by Ritwick Dey.
3. Open `index.html` in the editor.
4. Right-click inside the editor and select **Open with Live Server** (or click **Go Live** in the status bar).
5. Your browser will open the site. Save changes in VS Code to see them refresh.

You can also open `index.html` directly in a browser; Live Server is helpful for automatically refreshing while you edit.

## Personalize the portfolio

Use VS Code's search (`Ctrl+F` in a file or `Ctrl+Shift+F` across the project) to replace the example details:

- In `index.html`, update **Alex Morgan**, the introduction, school name, degree details, year level, academic year, location, email, and social links.
- Replace `Your School Name`, `Your City`, and other education placeholders with accurate information.
- Update the skill percentages in both the inline `--level` value and the matching progress-bar `aria-valuenow` and visible percentage.
- Change the pink palette in the `:root` color variables near the top of `css/style.css`.
- Adjust navigation labels or section content in `index.html`. Keep each navigation `href` matched to a section's `id`.
- The current year in the footer updates automatically. Update the footer name and email/social destinations when you personalize the page.

## Contact form note

The contact form validates the name, email, subject, and message in the browser. Since this is a static website, it does **not** send or store messages. To receive submissions, connect a backend or a form service and follow that provider's setup instructions.

## Test on mobile and desktop

1. Open the website in a desktop browser and check every navigation link, the theme toggle, the contact form validation, and the back-to-top button.
2. In Chrome or Edge, open Developer Tools with `F12`, then click the device toolbar icon (or press `Ctrl+Shift+M`).
3. Try a few phone and tablet presets, and resize the viewport to check the responsive menu, text wrapping, cards, and form.
4. Also test by narrowing the browser window and tabbing through the page to check keyboard focus.

## Built-in features

- Sticky navigation with a mobile menu
- Light and dark themes
- Active section navigation and smooth scrolling
- Scroll reveal animations and a back-to-top button
- Client-side contact form validation
- Responsive layouts and reduced-motion support
