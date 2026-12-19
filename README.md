# Bennz — Developer Profile

A responsive, single-page profile built with plain HTML, CSS, and JavaScript. No build tools or framework dependencies are needed.

## Run it

Open `index.html` in a current desktop or mobile browser. The page works offline after opening; theme and game scores are saved in that browser's local storage.

## Features

- Responsive profile, education, skills, and optional tools sections
- Accessible light and dark theme toggle that follows the operating system on first visit and remembers your selection
- Reaction Time Challenge playable by mouse, touch, or Space key, with best time and last-five average saved locally
- Reduced-motion support and visible keyboard focus styles

## Responsive testing

The layout uses phone, large-phone, tablet, desktop, and short-landscape breakpoints. I could not run the requested Playwright/Puppeteer viewport assertions or theme screenshots here: the browser tool blocks local `file://` previews and does not permit another browser route for the same local page. The 320–1440px layouts therefore still need a rendered browser check.

## Customize

Edit the `profile` object at the top of `script.js` to change the name, role, company, location, availability, bio, stack, education, skills, and tools. Set `photo` to a relative image path (for example, `images/profile.jpg`) to use a profile photo; leave it empty to show the initials. Update the portfolio, GitHub, LinkedIn, and email destinations there. Adjust colors, spacing, and breakpoints in `styles.css`.
