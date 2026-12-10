# 🥤 Sugar Calculator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-None-success?style=flat-square)

A simple, lightweight, and responsive web calculator that helps users understand how much sugar they consume from drinks and food and compare it with daily added sugar limits.

Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, external dependencies, or backend required.

## ✨ Features

- ⚡ Real-time sugar calculations as you type.
- 🥄 Converts grams of sugar into teaspoons.
- 📊 Separate male and female daily sugar limit comparisons.
- 🚦 Color-coded indicators for sugar consumption.
- ⚠️ Warnings when daily sugar limits are exceeded.
- 🌗 Light and dark mode with smooth transitions.
- 💾 Automatically saves theme preferences using localStorage.
- 🖥️ Automatically detects system theme preferences.
- 📱 Responsive, mobile-friendly interface.
- ♿ Keyboard-accessible theme toggle and reduced motion support.
- 📦 Zero external dependencies.

## 🚀 Getting Started

### Prerequisites

All you need is a modern web browser.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/itzyongan/itzyongan.github.io.git
   ```

2. Navigate to the project directory:

   ```bash
   cd itzyongan.github.io/sugar-calculator
   ```

3. Open `index.html` in your browser.

No package installation, build process, or server is required.

## 📖 How to Use

1. Check the nutritional label, then choose **Drink** or **Food**.
2. Enter the sugar content in grams per 100 ml (drink) or 100 g (food).
3. Enter the amount in milliliters (drink) or grams (food).
4. View your results instantly.

The calculator displays:

- Total sugar in grams.
- Approximate teaspoons of sugar.
- Percentage of the daily sugar limit.
- Remaining sugar allowance or exceeded amount.

## 🧮 How It Works

### Total Sugar

```
Total sugar (g) = Sugar per 100 ml or g × Amount (ml or g) / 100
```

### Teaspoons of Sugar

```
Teaspoons = Total sugar (g) / 4
```

### Daily Limit Percentage

```
Percentage = Total sugar / Daily limit × 100
```

### Example

For a 330 ml beverage containing 10.6 g of sugar per 100 ml:

| Measurement | Result |
| --- | ---: |
| Drink volume | 330 ml |
| Sugar per 100 ml | 10.6 g |
| Total sugar | 35 g |
| Approximate teaspoons | 8.7 tsp |
| Male daily limit consumed | 97% |
| Female daily limit consumed | 140% |

## 🎯 Daily Sugar Limits

The calculator uses the following added sugar reference limits:

| Category | Daily limit | Approx. teaspoons |
| --- | ---: | ---: |
| Male | 36 g | 9 tsp |
| Female | 25 g | 6.25 tsp |

These reference values are consistent with commonly cited American Heart Association added sugar recommendations.

- 🟢 **Green:** Within the daily limit.
- 🔴 **Red:** Exceeds the daily limit.

## 🌗 Light and Dark Mode

The application supports both light and dark appearances.

- Automatically follows the device's preferred color scheme.
- Allows manual switching using the theme button.
- Remembers the selected theme across visits when local storage is available.
- Respects system reduced motion preferences.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure and input fields |
| CSS3 | Styling, responsive layout, and themes |
| JavaScript | Calculations and dynamic updates |
| LocalStorage | Persistent theme preferences |
| SVG | Theme toggle icons |

## Install and use offline

Open the [app](https://itzyongan.github.io/sugar-calculator/) online and wait for **Preparing offline copy…** to disappear. The app clears this message after verifying its worker and cached files. If preparation fails, reconnect and reopen the page.

- **iOS Safari** — Open the Share menu, choose **Add to Home Screen**, enable **Open as Web App** if offered, then tap **Add**.
- **Android Chrome** — Open the browser menu and choose **Install app** or **Add to Home screen**, then confirm installation.

Open the installed app once online and wait for preparation to finish. Browsers can give the installed app separate storage. The OS or browser can evict cached files. Clearing site data or removing the app can also remove its offline copy. Reopen online to prepare it again.

## Cache and releases

The worker at `/sugar-calculator/sw.js` controls `/sugar-calculator/`. It stores the HTML (including the calculator logic and styles), offline setup script, manifest, favicon, and three PNG icons in `sugar-calculator-shell-v7`. Directory and `index.html` navigations use the cached HTML. Other cached assets use exact URL matches. User input never enters the cache.

For each release that changes an application asset, bump the version suffix in this app's `sw.js` and update its file list if needed. Publish the complete directory together through GitHub Pages on `main` with the repository root as the publishing source. HTTPS and the canonical trailing slash are required for the published installation flow. No build step is needed.

Installation caches the complete release in one batch. A failed update leaves the active cache available. Browsers check for worker updates on visits, and the app requests a check when connectivity returns. After all open tabs and standalone windows for this app close, the downloaded worker can activate and remove this app's obsolete caches. Active sessions keep their inputs throughout the update. If you reopen immediately, the browser may keep the previous release active until the next time all of its windows close.

## Offline checks

1. For local testing, serve the repository root with `python -m http.server 8000` and open `http://localhost:8000/sugar-calculator/`. A direct file preview supports the tool's calculations only.
2. On iOS and Android, install as above, let the installed app finish preparing its offline copy, then enable airplane mode and turn Wi-Fi off. Close all instances, launch from its home-screen icon, and refresh. Check the icon, standalone layout, and controls in portrait and landscape.
3. Try a drink with 10.6 g per 100 ml and a 330 ml serving. Expect 35 g, 8.7 teaspoons, and a warning for the 25 g limit. Switch to Food, try another serving, then toggle the theme and reopen.
4. With both apps prepared, stop the local server or disconnect the host. Reopen each canonical URL in a new tab. Both should work independently.
5. On a local test copy, bump only this worker's cache version and temporarily withhold a required icon. Check for a worker update in browser developer tools. The install should fail and the old version should still work offline. Restore the icon and retry online. Close this app's windows and reopen. Verify that only its own cache version changed.

## 🔒 Privacy

All calculations are performed locally in your browser.

- No account required.
- No analytics or tracking scripts.
- No external API requests.
- No personal information collected by the application.
- Only the theme preference is stored locally.

## 🤝 Contributing

Suggestions, bug reports, and contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a pull request.

## ⚕️ Disclaimer

This calculator is intended for educational and informational purposes only.

Nutrition labels may report total sugar rather than added sugar. Comparing total sugar against added sugar limits may therefore overestimate added sugar consumption.

This tool does not replace professional medical or nutritional advice.

## 👤 Author

Developed by [itzyongan](https://github.com/itzyongan).

---

If you find this project useful, consider giving it a ⭐ on GitHub!

**Made with ❤️ for healthier everyday choices.**
