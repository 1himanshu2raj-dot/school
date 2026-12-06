# Swami Vivekanand Prep School — frontend recreation

A responsive, dependency-free recreation of the public site at [svpshjp.com](https://svpshjp.com/). This repository is not the live school website or the ERP.

## Run locally

Open `index.html` in a browser, or start a static server from the repository root:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/`. On macOS or Linux, use `python3 -m http.server 8000` instead.

## What's included

- Home, About, Academics, Facilities, Gallery, Contact, and Sitemap.
- Responsive navigation, dark mode, notice filters and details, searchable class subjects, and a gallery preview.
- The official website handles enrollment, application tracking and OTP, fees, and login. This project does not collect payment or login information and has no backend.
- The homepage banner is rebuilt with web text and illustrative imagery, not the original student-photo collage. The gallery uses illustrative Unsplash images; the official gallery link points to the original albums. Images need an internet connection.
- `index.html` contains page content, `styles.css` contains the responsive design, and `app.js` handles navigation and interaction.

This commit does not deploy a website. Confirm school approval, content accuracy, and image rights before publishing this recreation as a public website.
