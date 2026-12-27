# 🌐 Yong An Hong | Cybersecurity Portfolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

[Visit the portfolio](https://itzyongan.github.io/)

I'm Yong An Hong, a cybersecurity student at the American University of Phnom Penh. My portfolio brings together the projects I build, the tools I use, and ways to get in touch.

I built the homepage with HTML, CSS, and vanilla JavaScript. The homepage runs directly from [index.html](./index.html) without a build step.

## ✨ Features

- 📱 Responsive layout with a collapsible navigation menu on small screens.
- 🗂️ Project cards with links to live sites and source code.
- ⭐ Project descriptions and star counts that refresh from GitHub.
- 🛠️ A toolkit organized by languages, frameworks, development tools, and cloud platforms.
- 🌗 Light and dark themes that remember your preference across visits.
- 📬 Contact links for email, GitHub, LinkedIn, and Facebook.

## 🚀 Getting Started

### Prerequisites

You'll need Git to clone the repository, Python 3 to run the local server, and a modern browser.

### Installation

1. Clone the repository and enter its root directory.

   ```bash
   git clone https://github.com/itzyongan/itzyongan.github.io.git
   cd itzyongan.github.io
   ```

2. Start a local server from the repository root.

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

   On Windows, you can use `py -m http.server 8000 --bind 127.0.0.1`.

3. Open [the local portfolio](http://127.0.0.1:8000/) in your browser.

The homepage requires no package installation or build step.

## 📁 Project Structure

```text
itzyongan.github.io/
├── assets/
│   ├── css/style.css       # Layout, themes and responsive styles
│   ├── icons/              # Favicon and GitHub star icon
│   └── js/
│       ├── app.js          # Navigation, theme controls and interactions
│       └── projects.js     # GitHub data, language tags, caching and sorting
├── index.html              # Page content, metadata and initial theme
├── package.json            # Local development command
├── package-lock.json
├── README.md
├── robots.txt
└── sitemap.xml
```

The Google verification file stays at the site root.

## 📂 Featured Projects

| Project | What you can do |
| --- | --- |
| [Asia PvP Server List](https://asia.minecraft.pe/) | Browse Minecraft PvP servers in Asia by game mode and kit. |
| [Everyday](https://everydayx.pages.dev/) | Check password strength and calculate sugar per serving. |
| [Angkor to Antarctica](https://angkortoantarctica.live/) | Learn about a Cambodian youth expedition to the South Pole. |
| [SmartRoute AI](https://smartroute-dev.vercel.app) | Plan trips in Cambodia, estimate costs, and find fuel or charging stations. |

## ⚙️ How It Works

### Project Cards

Each project card includes a description and links in the HTML so visitors can browse the projects even when GitHub is unavailable.

The page uses each card's `data-repo-id` to request public repository details from the GitHub API. Each card displays the description, star count, links and language tags ordered by code size as reported by GitHub. The browser caches results for 10 minutes and keeps the last available tags if GitHub is unreachable.

### 🌗 Light and Dark Mode

On your first visit, the portfolio uses your device's color scheme. Use the theme button in the navigation bar to switch modes. The browser saves your choice when local storage is available.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure, navigation, and project cards |
| CSS3 | Responsive layouts and color themes |
| JavaScript | Mobile menu, theme switching, and project updates |
| GitHub REST API | Public repository details and star counts |
| localStorage | Saved theme and cached project details |
| Google Fonts | Inter typeface |
| GitHub Pages | Static site hosting |

## 🔒 Privacy

You can browse the portfolio without an account. The homepage stores your theme choice and public project details in your browser. It contacts Google Fonts to load Inter and GitHub to refresh project information.

## 🤝 Contributing

Suggestions, bug reports, and contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a pull request.

## 👤 Author

Developed by [itzyongan](https://github.com/itzyongan).

---

If you find this project useful, consider giving it a ⭐ on GitHub!
