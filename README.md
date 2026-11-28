# iyel | Personal Portfolio

The personal portfolio website of **Princess Miel Dimaculangan**, a 1st year computer science student at Batangas State University who builds websites, apps and ui/ux.

A minimalist, Apple-inspired site written in plain HTML, CSS and JavaScript. There is no framework, no build step and no dependencies.

## Pages

| Page | File | What it shows |
| --- | --- | --- |
| Home | `index.html` | Introduction, skills, photo and links to the other pages |
| About | `pages/about.html` | Background, what I study and make, contact email |
| Creations | `pages/creations.html` | Projects, including AcciSense |
| Social | `pages/social.html` | Facebook, Instagram, LinkedIn and GitHub |

## Features

- **Logo loader:** on first visit and on every reload, the ring of the iyel logo draws itself around the lettering from 0% to 100%, then the page fades in.
- **Entrance and scroll animations:** the header and page content animate in after the loader, and sections reveal as you scroll.
- **Dark and light mode:** a circular reveal transition from the toggle. The choice is remembered across pages and visits.
- **Smooth wheel scrolling:** slightly slower than the browser default. It can be tuned in `js/main.js` (`WHEEL_SPEED`, `LERP_SECONDS`).
- **AcciSense showcase:** an animated CCTV viewfinder that shows what the project does.
- **Responsive:** works on desktop and mobile.
- **Reduced motion:** animations are toned down for visitors who enable "Reduce motion" in their system settings.

## Project structure

```
iyel-portfolio/
├── index.html              Home page
├── pages/
│   ├── about.html
│   ├── creations.html
│   └── social.html
├── css/
│   ├── fonts.css           @font-face for SF Pro Display
│   ├── base.css            Colors, themes, reset, shared bars and buttons
│   ├── components.css      Loader, header, footer, page heads, motion
│   ├── home.css            Page styles
│   ├── about.css
│   ├── creations.css
│   └── social.css
├── js/
│   ├── theme-init.js       Runs in <head>: saved theme, loader decision
│   ├── components.js       Builds the shared header, footer and loader
│   └── main.js             Theme switch, scrolling, loader, reveals
└── assets/
    ├── fonts/              SF Pro Display (Regular, Italic, Bold)
    └── pictures/           Logo files and portrait
```

The header, footer and loader are defined once in `js/components.js`, so changing the navigation or footer is a one-file edit. Each page only sets `data-root` and `data-page` on its `<body>`.

## Running locally

Open `index.html` in a browser. For the most reliable results, serve the folder instead:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve
```

Then visit `http://localhost:8000`. In VS Code you can also use the **Live Server** extension.

## Customizing

- **Social links:** edit the four `href` values in `pages/social.html`.
- **Projects:** edit the cards in `pages/creations.html`. The AcciSense Explore button links to its GitHub repository.
- **Colors and theme:** change the variables at the top of `css/base.css`.
- **Loader speed:** change `RING_DURATION` in `runLoader()` in `js/main.js`.
- **Logo:** the loader uses `iyel-letters.png` and `iyel-ring.png`, two layers cut from the original logo. Together they reproduce `iyel-logo.jpeg` exactly.

## Deploying

The site is fully static, so it can be hosted on GitHub Pages, Netlify, Vercel or any static host. Upload the project folder as it is. For GitHub Pages: **Settings, Pages, Deploy from a branch, `main`, root folder**.

## Fonts and licensing

Text is set in **SF Pro Display**. San Francisco is Apple's typeface and is licensed for use in designing and developing apps and websites for Apple platforms. Check Apple's font license before making the font files public. If you prefer, remove the files in `assets/fonts/` and the system font stack (`-apple-system, "Helvetica Neue", Arial`) takes over automatically.

The iyel logo is not set in SF and should not be redrawn or replaced with it.

## Browser support

Built for current versions of Safari, Chrome, Edge and Firefox. The circular dark-mode transition uses the View Transitions API. Browsers without it switch themes instantly.

## Author

**Princess Miel Dimaculangan**

- GitHub: [@iyel-stargirl](https://github.com/iyel-stargirl)
- Instagram: [@iyeldmc](https://www.instagram.com/iyeldmc/)
- LinkedIn: [princssdmc23](https://www.linkedin.com/in/princssdmc23/)
- Facebook: [princessmieldimaculangan](https://www.facebook.com/princessmieldimaculangan)
- Email: princessmieldimaculangan08@gmail.com

© Princess Miel Dimaculangan. All rights reserved.
