# HeartWise by Magnetar

**Tagline:** Everyday guidance for a heart-conscious life.

HeartWise is a responsive, front-end-only educational website with a daily meal timetable, seven-day food plan, balanced-plate guide, food choices, meat guide and Acitrom safety reminders.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required. The JavaScript uses native ES modules, so if your browser blocks modules from a local file, run a small local server (for example, VS Code Live Server).

## Project structure

```text
HeartWise/
├── index.html
├── assets/
│   └── food-icons/             # 16 individual transparent PNG food illustrations
├── css/
│   ├── styles.css              # Main stylesheet; imports the modules below
│   └── modules/
│       ├── tokens.css          # Brand colours, spacing and design tokens
│       ├── base.css            # Reset, typography and shared foundations
│       ├── layout.css          # Hero, page layout and balanced plate
│       ├── components.css      # Cards, timetable, medicine and habit components
│       ├── food-choices.css    # Food-choice tiles and image presentation
│       ├── brand.css           # Magnetar brand and disclaimer styling
│       ├── motion.css          # Hover, reveal and animation effects
│       └── responsive.css      # Tablet, mobile and print layouts
├── js/
│   ├── main.js                 # Application entry point
│   └── modules/
│       ├── navigation.js       # Mobile navigation
│       ├── meal-planner.js     # Seven-day meal selector
│       └── interactions.js     # Balanced plate, reveal, scroll and print
└── README.md
```

## Food icon library

The `assets/food-icons/` folder contains 16 separate transparent PNG files:

**Choose often:** `lauki-tori.png`, `seasonal-greens.png`, `whole-fruits.png`, `dal-chana.png`, `oats-dalia.png`, `beans-carrots.png`, `fish.png`, `skinless-chicken.png`.

**Eat less / keep occasional:** `samosa.png`, `pakora.png`, `chips.png`, `fatty-meat.png`, `ghee.png`, `namkeen-papad.png`, `indian-sweets.png`, `soft-drink.png`.

The images are decorative; the visible food labels remain as text for accessibility.

## Deploy to GitHub Pages

1. Upload the **contents** of this folder to the repository root (do not upload only the ZIP).
2. Keep the `assets`, `css` and `js` folder structures unchanged.
3. In repository **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/(root)`, then save.
4. Wait for the Pages deployment workflow to finish.

## Important health and legal notice

HeartWise by Magnetar is an educational information resource only. It is not a dietitian, doctor, hospital, medical clinic or emergency service. Its content is not medical advice, diagnosis or a personalised diet plan. Users should consult their cardiologist, treating doctor or a qualified registered dietitian before changing food, activity or medication routines. Never start, stop or change Acitrom based on this website. The disclaimer communicates the site's limits but cannot guarantee protection from legal consequences; obtain legal review before commercial publication.

## Technical notes

- Static HTML, modular CSS and vanilla JavaScript ES modules.
- No backend, API keys, build system or external image hotlinks.
- Food illustrations are stored locally in the repository.
- Respect reduced-motion preferences.
