# Karan Vaghela — Portfolio

React + Vite + Tailwind + Three.js portfolio. **All content lives in `src/data.js`.**

## Edit content
- Add / remove / reorder objects in `experiences`, `education`, `projects`, `technologies`, `skills`, `services` — the page follows the array order.
- `sections` controls which sections appear, their order, and the navbar.
- `profile` / `about` / `contact` hold name, hero text, resume link, contact links.

## Images
Put files in `public/` and reference them from `src/data.js` with a path starting with `/`:

| File | Path in data.js |
| --- | --- |
| `public/images/projects/pricetracker-1.png` | `/images/projects/pricetracker-1.png` |
| `public/images/company/mks.png` | `/images/company/mks.png` |
| `public/images/personal/karan.png` | `/images/personal/karan.png` |
| `public/icons/favicon-black-2.ico` | `/icons/favicon-black-2.ico` |

## Run
```
npm install
npm run dev      # development
npm run build    # production build in /dist
```

## Contact form
Fill `contact.emailjs` (serviceId, templateId, publicKey) in `data.js` to send via EmailJS.
Until then the form opens the visitor's mail app.

## Credit
Design based on [shaqdeff/Portfolio-Template](https://github.com/shaqdeff/Portfolio-Template) (MIT, see `MIT.md`).
