# Karthik M Gowda — Resume & Course Registration

Clean, static frontend projects organized into two standalone folders, ready for instant deployment on **Vercel** (zero build step required).

## Folder Structure

```text
RESUME KARTHIK/
├── index.html                  # Root portal linking to both apps
├── styles.css                  # Cream-themed portal styles
├── vercel.json                 # Enables clean trailing-slash subfolder routing
├── resume/                     # Folder 1: Interactive Animated Resume
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── vercel.json
│   └── assets/
│       └── profile.jpg         # Cropped & enhanced portrait (name/date removed)
└── course-registration/        # Folder 2: Engineering Course Registration Form
    ├── index.html
    ├── styles.css
    ├── script.js
    └── vercel.json
```

## Deploying to Vercel

You can deploy either **both together** or **each folder separately**:

1. **Deploy both together (from root folder `RESUME KARTHIK`)**:
   - Push to GitHub and import the repository in Vercel (Framework Preset: **Other**, Build Command: *empty*, Output Directory: `.`), **or**
   - Run `npx vercel` inside `D:\RESUME KARTHIK`.
   - Access `/resume/` and `/course-registration/` directly.

2. **Deploy each folder as its own Vercel project**:
   - In Vercel Project Settings, set **Root Directory** to `resume` (or `course-registration`), **or** run `npx vercel` inside `resume\` or `course-registration\`.
