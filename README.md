# Aurelia Care — Hospital Appointment Booking App

Group Assignment IV-a · INSY 8313 Management Information System (MIS)
Instructor: Eric Maniraguha

**Group members:** _[Name 1, Reg. No.]_ · _[Name 2, Reg. No.]_

A coded front-end prototype of a hospital appointment booking app: browse doctors by specialty, pick a date and time, confirm a visit, and track upcoming/past appointments. Built with React, Vite, Tailwind CSS, and React Router.

## Live screens

| Route | Screen |
|---|---|
| `/login` | Login |
| `/home` | Home / Dashboard |
| `/doctors` | Find Doctors |
| `/book` | Book Appointment (date & time) |
| `/confirm` | Confirm Booking |
| `/profile` | Profile & Visit History |

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
aurelia-care/
├── src/
│   ├── components/       # Button, Card, Chip, Avatar, BottomNav
│   ├── pages/             # Login, Home, FindDoctors, BookAppointment, ConfirmBooking, Profile
│   ├── App.jsx             # Routes
│   ├── main.jsx
│   └── index.css
├── design/
│   ├── wireframes/                # Low-fidelity wireframe board (wireframes.html)
│   ├── high-fidelity-designs/     # High-fidelity UI board (hifi-ui.html)
│   ├── assets/                    # Exported screens / images
│   └── prototype/                 # Figma prototype link
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Design system

| Token | Value |
|---|---|
| Ink (text) | `#20281F` |
| Background | `#F6F3EC` |
| Pine (primary) | `#2F5D50` |
| Clay (accent) | `#B5654A` |
| Line | `#E1DCCB` |
| Display font | Fraunces |
| Body font | Inter |
| Data font | IBM Plex Mono |

## Deploying / sharing a live link

Push this repo to GitHub, then connect it to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) (both have a free "import GitHub repo" flow) to get a shareable live URL — useful alongside your Figma link for submission.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Aurelia Care app"
git branch -M main
git remote add origin https://github.com/<your-username>/aurelia-care.git
git push -u origin main
```

## Accessibility

- Text sizes kept at readable minimums (13–14px body, larger headings).
- Ink-on-parchment and white-on-pine both meet WCAG AA contrast for normal text.
- Bottom nav has a clear active-state indicator, not color alone.
- Buttons and nav targets sized ≥44px for touch accessibility.
