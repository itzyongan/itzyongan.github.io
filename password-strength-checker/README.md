# 🔐 Password Strength Checker

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-None-success?style=flat-square)

A simple, lightweight, and responsive browser-based tool that checks password strength and displays an illustrative estimate of how long it could take to crack a password.

Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, external dependencies, or backend required.

## ✨ Features

- ⚡ Instant strength feedback as you type.
- 📊 Five strength levels: Very weak, Weak, Fair, Strong, and Very strong.
- 🚦 Color-coded strength bar and status label.
- 👁️ Show or hide the password while typing.
- ⏱️ Illustrative cracking-time estimate based on password length and character types.
- 🌗 Light and dark themes with system preference detection.
- 💾 Saves the selected theme preference using localStorage.
- 📱 Responsive, mobile-friendly interface.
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
   cd itzyongan.github.io/password-strength-checker
   ```

3. Open `index.html` in your browser.

No package installation, build process, or server is required.

## 📖 How to Use

1. Type a password into the input field.
2. View its strength level and the illustrative cracking-time estimate.
3. Use the eye button to show or hide the password.
4. Use the theme button to switch between light and dark mode.

## 🧮 How It Works

The checker awards one point for each condition met:

| Condition | Point |
| --- | ---: |
| At least 8 characters | 1 |
| At least 12 characters | 1 |
| Contains lowercase and uppercase letters | 1 |
| Contains at least one number | 1 |
| Contains at least one special character | 1 |

The total score maps to the following levels:

| Score | Strength |
| ---: | --- |
| 1 | Very weak |
| 2 | Weak |
| 3 | Fair |
| 4 | Strong |
| 5 | Very strong |

An empty input has no strength rating. A non-empty password that meets none of the conditions is assigned the lowest level.

### ⏱️ Cracking-Time Estimate

The estimate uses a simplified calculation:

1. Builds an assumed character pool from the character types present:
   - Lowercase letters: 26 characters
   - Uppercase letters: 26 characters
   - Digits: 10 characters
   - Special characters: 33 characters
2. Estimates guesses as half of the possible combinations:

   ```text
   character pool size ^ password length / 2
   ```

3. Divides the estimated guesses by an assumed rate of 10 billion guesses per second.
4. Displays the result as a readable duration.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure and password input |
| CSS3 | Styling, responsive layout, and themes |
| JavaScript | Strength evaluation, visibility toggle, and time estimate |
| LocalStorage | Persistent theme preference |
| GitHub Pages | Application deployment |

## Add to Home Screen

Open the [app](https://itzyongan.github.io/password-strength-checker/) in your mobile browser.

- **iOS Safari** — Tap **Share**, then **Add to Home Screen** and **Add**.
- **Android Chrome** — Open the browser menu and choose **Add to Home screen** or **Install app**.

The shortcut opens the hosted page using the app's full name and icon. Keep `sw.js` at its existing URL when publishing so older browsers can remove this app's previous offline cache and registration.

## 🔒 Privacy

Password-strength checks and cracking-time calculations happen locally in your browser.

- No account is required.
- No analytics or tracking scripts are used.
- No backend or external API receives the password.
- Password input is not logged or saved by the application.
- Only the theme preference is stored in localStorage.

## 🤝 Contributing

Suggestions, bug reports, and contributions are welcome!

1. Fork this repository.
2. Create a feature branch.
3. Make and test your changes.
4. Commit and push your branch.
5. Open a pull request describing your improvements.

## ⚠️ Disclaimer

The strength rating and cracking-time estimate are illustrative only and are not a security guarantee. The estimate relies on simplified assumptions and does not account for password predictability, dictionary attacks, compromised credentials, password-hashing algorithms, hardware, or attack methods.

For sensitive accounts, use a trusted password manager to generate and store unique passwords. Do not treat a strength score or time estimate as proof that a password is secure.

## 👤 Author

Developed by [itzyongan](https://github.com/itzyongan).

## 📄 License

No license is currently specified in this repository. Unless a license is added, the code should not be assumed to be available for unrestricted reuse.

---

**Made with ❤️ for safer password habits.**
