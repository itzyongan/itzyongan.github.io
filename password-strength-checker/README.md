# Password Strength Checker

A simple, responsive, browser-based tool that evaluates password strength and displays an estimated time it could take to crack a password.

**Live Demo:** https://itzyongan.github.io/password-strength-checker/

## Features

- **Instant strength feedback** — Updates as you type.
- **Five strength levels** — Very weak, Weak, Fair, Strong, and Very strong.
- **Visual strength indicator** — Color-coded progress bar and status label.
- **Show/hide password** — Toggle password visibility while typing.
- **Estimated cracking time** — Displays a rough estimate based on password length and character types.
- **Lightweight and dependency-free** — Built with plain HTML, CSS, and JavaScript.

## How Strength Is Evaluated

The checker awards one point for each condition met:

| Condition | Point |
|---|---:|
| At least 8 characters | 1 |
| At least 12 characters | 1 |
| Contains lowercase and uppercase letters | 1 |
| Contains at least one number | 1 |
| Contains at least one special character | 1 |

The total score maps to the following levels:

| Score | Strength |
|---:|---|
| 1 | Very weak |
| 2 | Weak |
| 3 | Fair |
| 4 | Strong |
| 5 | Very strong |

An empty input has no strength rating. A non-empty password that meets none of the conditions is assigned the lowest level.

## Estimated Cracking Time

The displayed estimate uses a simplified calculation:

1. Builds an assumed character pool based on the character types present:
   - Lowercase letters: 26 characters
   - Uppercase letters: 26 characters
   - Digits: 10 characters
   - Special characters: 33 characters
2. Estimates the number of guesses as half of the possible combinations:

   `pool size ^ password length / 2`

3. Divides the estimated guesses by an assumed rate of 10 billion guesses per second.
4. Displays the result as a readable duration.

**Important:** This is an illustrative estimate, not a security guarantee. Actual cracking time depends on password hashing algorithms, hardware, attack methods, rate limits, and password predictability. The estimate does not account for dictionary attacks, common passwords, or compromised credentials.

## Technologies

- **HTML5** — Page structure and password input.
- **CSS3** — Layout, styling, responsive sizing, and strength indicator.
- **Vanilla JavaScript** — Password evaluation, visibility toggle, and cracking-time estimation.
- **GitHub Pages** — Application deployment.

## Getting Started

No build step or package installation is required.

### 1. Clone the repository

```bash
git clone https://github.com/itzyongan/itzyongan.github.io.git
```

### 2. Navigate to the project directory

```bash
cd itzyongan.github.io/password-strength-checker
```

### 3. Run the application

Open `index.html` directly in your browser.

Alternatively, start a local development server:

```bash
python -m http.server 8000 --directory ..
```

Visit:

```text
http://localhost:8000/password-strength-checker/
```

## Install and use offline

Open the [app](https://itzyongan.github.io/password-strength-checker/) online and wait for **Preparing offline copy…** to disappear. The app clears this message after verifying its worker and cached files. If preparation fails, reconnect and reopen the page.

- **iOS Safari** — Open the Share menu, choose **Add to Home Screen**, enable **Open as Web App** if offered, then tap **Add**.
- **Android Chrome** — Open the browser menu and choose **Install app** or **Add to Home screen**, then confirm installation.

Open the installed app once online and wait for preparation to finish. Browsers can give the installed app separate storage. The OS or browser can evict cached files. Clearing site data or removing the app can also remove its offline copy. Reopen online to prepare it again.

## Cache and releases

The worker at `/password-strength-checker/sw.js` controls `/password-strength-checker/`. It stores the HTML (including the password analysis and styles), offline setup script, manifest, favicon, and three PNG icons in `password-strength-checker-shell-v7`. Directory and `index.html` navigations use the cached HTML. Other cached assets use exact URL matches. User input never enters the cache.

For each release that changes an application asset, bump the version suffix in this app's `sw.js` and update its file list if needed. Publish the complete directory together through GitHub Pages on `main` with the repository root as the publishing source. HTTPS and the canonical trailing slash are required for the published installation flow. No build step is needed.

Installation caches the complete release in one batch. A failed update leaves the active cache available. Browsers check for worker updates on visits, and the app requests a check when connectivity returns. After all open tabs and standalone windows for this app close, the downloaded worker can activate and remove this app's obsolete caches. Active sessions keep their inputs throughout the update. If you reopen immediately, the browser may keep the previous release active until the next time all of its windows close.

## Offline checks

1. For local testing, serve the repository root with `python -m http.server 8000` and open `http://localhost:8000/password-strength-checker/`. A direct file preview supports the tool's calculations only.
2. On iOS and Android, install as above, let the installed app finish preparing its offline copy, then enable airplane mode and turn Wi-Fi off. Close all instances, launch from its home-screen icon, and refresh. Check the icon, standalone layout, and controls in portrait and landscape.
3. Type sample passwords, check the strength bar and cracking estimate, and toggle visibility.
4. With both apps prepared, stop the local server or disconnect the host. Reopen each canonical URL in a new tab. Both should work independently.
5. On a local test copy, bump only this worker's cache version and temporarily withhold a required icon. Check for a worker update in browser developer tools. The install should fail and the old version should still work offline. Restore the icon and retry online. Close this app's windows and reopen. Verify that only its own cache version changed.

## Privacy

Password-strength checks and cracking-time calculations are performed locally in the browser using JavaScript. The application code does not send entered passwords to a backend or API.

The interface uses system fonts. The app never transmits, logs, or saves password input. Only the theme preference is written to local storage.

For sensitive accounts, use a trusted password manager to generate and store unique passwords. Do not treat a strength score or cracking-time estimate as proof that a password is secure.

## Contributing

Contributions and suggestions are welcome!

1. Fork this repository.
2. Create a feature branch.
3. Make and test your changes.
4. Submit a pull request describing your improvements.

## License

No license is currently specified in this repository. Unless a license is added, the code should not be assumed to be available for unrestricted reuse.
