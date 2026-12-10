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
   git clone https://github.com/itzyongan/sugar-calculator.git
   ```

2. Navigate to the project directory:

   ```bash
   cd sugar-calculator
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

## 📁 Project Structure

```
sugar-calculator/
├── index.html    # HTML, CSS, and JavaScript
└── README.md     # Project documentation
```

The entire application is contained within a single HTML file, making it easy to maintain, distribute, and deploy.

## 🌐 Deployment

This project can be hosted on any static website hosting platform, including:

- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages

### Deploy with GitHub Pages

1. Open the repository settings.
2. Navigate to **Pages**.
3. Select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` directory.
5. Click **Save**.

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
