# CipherSQLStudio — Frontend

React + Vanilla SCSS, mobile-first responsive design.

## Setup

```bash
npm install
cp .env.example .env
# Set REACT_APP_API_URL=http://localhost:5000/api

npm start    # Dev server at http://localhost:3000
npm run build  # Production build
```

## SCSS Architecture

```
src/styles/
├── abstracts/
│   ├── _variables.scss   # Colors, fonts, spacing, breakpoints
│   └── _mixins.scss      # Responsive, flex helpers, typography
├── base/
│   └── _reset.scss       # Box-sizing, body, animations
├── components/
│   └── _components.scss  # Buttons, badges, cards, tables, forms
├── layout/
│   └── _layout.scss      # App shell, navbar, two-column layout
├── pages/
│   └── _pages.scss       # Page-specific styles
└── main.scss             # Entry: imports all partials
```

## Breakpoints (mobile-first)

| Name    | Width   |
|---------|---------|
| mobile  | 320px   |
| tablet  | 641px   |
| desktop | 1024px  |
| wide    | 1281px  |

## Component Tree

```
App
├── Navbar
├── HomePage
│   └── AssignmentCard (×N)
├── AttemptPage
│   ├── SchemaViewer
│   ├── SqlEditor (Monaco)
│   ├── ResultsPanel
│   ├── AttemptHistory
│   └── HintPanel (modal)
├── LoginPage
└── RegisterPage
```
