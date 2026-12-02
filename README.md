# Samiksha Pande | Portfolio Website

An animated, responsive personal portfolio built with plain **HTML, CSS and JavaScript** (no frameworks, no build step).

## Features

- **Two resume views:** switch the whole site between **Software / Full-Stack** and **Hardware & Embedded**. The summary, skills and projects change with the view.
- **Animations:** typing role effect, floating gradient background, scroll-reveal sections, card hover effects and a rotating ring around the profile photo.
- **Light / dark theme:** follows the device setting, with a manual toggle button.
- **Resume viewer:** both resumes are shown on the page, view only.
- **Responsive:** works on phones, tablets and desktops.

## Project structure

```
portfolio-site/
├── index.html      # Page structure and sections
├── style.css       # Styling, theme colors, animations
├── script.js       # Content data, mode switch, typing effect, scroll reveal
├── README.md
└── images/
    ├── samiksha.jpg          # Profile photo
    ├── weather.jpg           # Smart Weather Monitoring project
    ├── streetlight.jpg       # Automatic Street Light Control project
    ├── resume-software.jpg   # Software resume (page image)
    └── resume-hardware.jpg   # Hardware & Embedded resume (page image)
```

## Run locally

1. Download or clone this folder.
2. Open `index.html` in any browser.

Optional: run a local server, for example `python -m http.server 8000`, then visit `http://localhost:8000`.

## Customize

- **Text, skills and projects:** edit the `D` object at the top of `script.js`. It has a `sw` (software) and an `hw` (hardware) section, each with roles, tagline, summary, skills and projects.
- **Add a project image:** put the image in `images/`, add its path to the `IMG` object in `script.js`, then use its key as the fourth item of a project entry.
- **Update a resume:** export the new resume as an image and replace the matching file in `images/`.
- **Colors:** change the variables at the top of `style.css` (`--accent`, `--accent2`, `--bg`, and so on).
- **Contact details:** edit the Contact section in `index.html`.

## Deploy (GitHub Pages)

1. Create a public repository, for example `sampande200.github.io`.
2. Upload all files and the `images` folder, keeping `index.html` in the root.
3. Go to **Settings, Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. Your site goes live at `https://<username>.github.io` in a minute or two.

Netlify also works: drag the whole folder onto app.netlify.com/drop.

## Projects featured

- **Sakhi Care:** UPI-enabled sanitary napkin vending machine (ESP32, IR sensor, Node.js, Razorpay, Telegram Bot API)
- **IoT-Based Smart Weather Monitoring System:** ESP32 / Arduino, DHT sensor, LCD display
- **Automatic Street Light Control System:** Arduino Uno, LDR sensor, LED and relay module
- **Her Safety, Our Priority:** MERN stack web application
- **Expense Tracker:** React web application

## Credits

- The street light image is a reference circuit diagram from microcontrollerslab.com. Replace it with a photo of your own build when available.

## Contact

Samiksha Pande, Aurangabad, Maharashtra, India
Email: Samikshapande21@gmail.com
LinkedIn: linkedin.com/in/samiksha-pande-b43794316
GitHub: github.com/sampande200
