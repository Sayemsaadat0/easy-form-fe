# Design System

Single source of truth for colors, typography, and breakpoints. All artifacts and UI code must use these values.

Brand palette: **blue, gray, black, pistachio green, white.**
Values come from the Formloom landing page CSS (`--primary`, `--brand-lime`, `--brand-ink`, `--brand-surface`, `--muted`, `--border`) and its card screenshot.

---

## 1. Breakpoints

| Device  | Range          | Notes                  |
| ------- | -------------- | ---------------------- |
| Mobile  | `< 768px`      | Default (mobile-first) |
| Tablet  | `768px–1023px` | `md`                   |
| Desktop | `>= 1024px`    | `lg`                   |

---

## 2. Colors

### 2.1 Primary: Blue

| Token           | Hex       | Usage                                      |
| --------------- | --------- | ------------------------------------------ |
| primary-50      | `#F0F8FF` | Subtle backgrounds                         |
| primary-100     | `#E1F1FF` | Accent background, hover surfaces          |
| primary-200     | `#BBDDFC` | Borders, tags                              |
| primary-300     | `#8CC5FA` | Disabled states                            |
| primary-400     | `#55ABF7` | Primary on dark backgrounds                |
| primary-500     | `#1E85D4` | Brand blue, icons, card gradient start     |
| **primary-600** | `#0073CA` | **Main brand color, buttons (light mode)** |
| primary-700     | `#005DAF` | Button hover                               |
| primary-800     | `#004591` | Button active, card gradient end           |
| primary-900     | `#023B6C` | Text on light blue surfaces                |
| primary-950     | `#0B1F3A` | Darkest shade                              |

Blue card gradient (the "NOW" card): `linear-gradient(160deg, #4A8BE0 0%, #2B4FAE 100%)`.

### 2.2 Secondary: Gray

| Token        | Hex       | Usage                               |
| ------------ | --------- | ----------------------------------- |
| gray-50      | `#F7F8F9` | App background                      |
| gray-100     | `#F2F5F7` | Muted surfaces                      |
| gray-150     | `#EFF0F1` | Gray cards ("Review criteria" card) |
| gray-200     | `#DFE2E5` | Borders, dividers                   |
| gray-300     | `#C5CACF` | Input borders                       |
| gray-400     | `#97A0A7` | Placeholder, muted text on dark     |
| **gray-500** | `#5E666C` | **Muted text, paragraphs on light** |
| gray-600     | `#49515A` | Body text                           |
| gray-700     | `#323A41` | Strong body text                    |
| gray-800     | `#1E2830` | Dark muted surface                  |
| gray-900     | `#161E25` | Dark surface                        |

### 2.3 Tertiary: Pistachio green

| Token             | Hex       | Usage                                        |
| ----------------- | --------- | -------------------------------------------- |
| pistachio-50      | `#F7FDE0` | Subtle highlight                             |
| pistachio-100     | `#EEFBC2` | Tag background                               |
| pistachio-200     | `#E2F891` | Hover                                        |
| pistachio-300     | `#D6F566` | Accent border                                |
| **pistachio-400** | `#C9F14C` | **Brand accent, highlight cards ("7" card)** |
| pistachio-500     | `#B4DC2E` | Hover on accent                              |
| pistachio-600     | `#8FB61C` | Pressed                                      |
| pistachio-700     | `#6D8A16` | Text on light backgrounds                    |
| pistachio-800     | `#526716` | Dark accents                                 |
| pistachio-900     | `#3F5017` | Darkest                                      |

Text on pistachio: `#0E1216` (never white).

### 2.4 Black (ink)

| Token       | Hex       | Usage                                                 |
| ----------- | --------- | ----------------------------------------------------- |
| ink-950     | `#040608` | Deepest black                                         |
| ink-900     | `#080E13` | Dark mode page background                             |
| **ink-800** | `#0B1014` | **Primary text on light, black cards ("Areas" card)** |
| ink-700     | `#0E1216` | Text on pistachio                                     |
| ink-600     | `#161E25` | Dark mode surface                                     |

### 2.5 White

| Token | Hex       | Usage                                                |
| ----- | --------- | ---------------------------------------------------- |
| white | `#FFFFFF` | Page background, white stat card, text on blue/black |

### 2.6 Status colors

Not part of the brand palette, so these are standard defaults.

| Role    | Light (bg) | Base (500) | Dark (700) |
| ------- | ---------- | ---------- | ---------- |
| Warning | `#FEF3C7`  | `#F59E0B`  | `#B45309`  |
| Error   | `#FEE2E2`  | `#EF4444`  | `#B91C1C`  |
| Success | `#DCFCE7`  | `#22C55E`  | `#15803D`  |

### 2.7 Semantic roles

| Role                  | Light     | Dark        |
| --------------------- | --------- | ----------- |
| background            | `#FFFFFF` | `#080E13`   |
| foreground            | `#0B1014` | `#F3F5F8`   |
| muted background      | `#F2F5F7` | `#1E2830`   |
| muted foreground      | `#5E666C` | `#97A0A7`   |
| border                | `#DFE2E5` | `#FFFFFF1F` |
| primary               | `#0073CA` | `#55ABF7`   |
| primary foreground    | `#FAFAFA` | `#070E16`   |
| accent (hover bg)     | `#E1F1FF` | `#1F303B`   |
| accent foreground     | `#023B6C` | `#F3F5F8`   |
| brand-lime            | `#C9F14C` | `#C9F14C`   |
| brand-lime foreground | `#0E1216` | `#0E1216`   |

### 2.8 Accessibility

- Body text must meet WCAG AA (>= 4.5:1); large text >= 3:1.
- White on `primary-600` and on `ink-800` passes. Use dark text (`#0E1216`) on pistachio, never white.
- Never use color alone to convey status. Pair it with an icon or label.

---

## 3. Typography

### 3.1 Font families

One font family is used everywhere: **DM Sans**. Use weights 300, 400 and 500 only, so never use semibold or bold.

| Role                    | Font      | Fallback                               |
| ----------------------- | --------- | -------------------------------------- |
| Heading, body and label | `DM Sans` | `ui-sans-serif, system-ui, sans-serif` |

### 3.2 Font weights

| Token   | Value |
| ------- | ----- |
| light   | 300   |
| regular | 400   |
| medium  | 500   |

### 3.3 Heading titles

| Level | Desktop (>=1024) | Tablet (768–1023) | Mobile (<768)   | Weight | Line height |
| ----- | ---------------- | ----------------- | --------------- | ------ | ----------- |
| H1    | 48px / 3rem      | 40px / 2.5rem     | 32px / 2rem     | 500    | 1.2         |
| H2    | 36px / 2.25rem   | 32px / 2rem       | 28px / 1.75rem  | 500    | 1.25        |
| H3    | 28px / 1.75rem   | 24px / 1.5rem     | 22px / 1.375rem | 500    | 1.3         |

### 3.4 Section titles

| Level            | Desktop         | Tablet           | Mobile         | Weight | Line height |
| ---------------- | --------------- | ---------------- | -------------- | ------ | ----------- |
| Section title    | 24px / 1.5rem   | 22px / 1.375rem  | 20px / 1.25rem | 500    | 1.3         |
| Section subtitle | 18px / 1.125rem | 17px / 1.0625rem | 16px / 1rem    | 500    | 1.4         |

### 3.5 Paragraph

| Style               | Desktop         | Tablet           | Mobile           | Weight | Line height |
| ------------------- | --------------- | ---------------- | ---------------- | ------ | ----------- |
| Paragraph large     | 18px / 1.125rem | 17px / 1.0625rem | 16px / 1rem      | 400    | 1.6         |
| Paragraph (default) | 16px / 1rem     | 16px / 1rem      | 15px / 0.9375rem | 400    | 1.6         |
| Paragraph small     | 14px / 0.875rem | 14px / 0.875rem  | 13px / 0.8125rem | 400    | 1.5         |
| Caption / label     | 12px / 0.75rem  | 12px / 0.75rem   | 12px / 0.75rem   | 500    | 1.4         |

---

## 4. Spacing, radius, shadow

| Token        | Value                                             |
| ------------ | ------------------------------------------------- |
| spacing unit | 4px (use multiples: 4, 8, 12, 16, 24, 32, 48, 64) |
| radius-md    | 16px (`0.8 * radius`)                             |
| radius       | 20px / 1.25rem (cards, from the page CSS)         |
| radius-full  | 9999px                                            |
| shadow-sm    | `0 1px 2px rgba(0,0,0,0.05)`                      |
| shadow-md    | `0 4px 12px rgba(0,0,0,0.08)`                     |

---

## 5. CSS variables (reference implementation)

```css
:root {
  --primary: #0073ca;
  --primary-hover: #005daf;
  --brand-sky: #1e85d4;
  --accent: #e1f1ff;
  --accent-foreground: #023b6c;
  --brand-lime: #c9f14c;
  --brand-lime-foreground: #0e1216;
  --ink: #0b1014;
  --surface: #eff0f1;
  --muted: #f2f5f7;
  --muted-foreground: #5e666c;
  --border: #dfe2e5;
  --background: #ffffff;
  --foreground: #0b1014;
  --radius: 1.25rem;

  --h1: 2rem;
  --h2: 1.75rem;
  --h3: 1.375rem;
  --section-title: 1.25rem;
  --paragraph: 0.9375rem;
}

:root[data-theme='dark'] {
  --primary: #55abf7;
  --background: #080e13;
  --foreground: #f3f5f8;
  --muted: #1e2830;
  --muted-foreground: #97a0a7;
  --border: #ffffff1f;
  --surface: #161e25;
}

@media (min-width: 768px) {
  :root {
    --h1: 2.5rem;
    --h2: 2rem;
    --h3: 1.5rem;
    --section-title: 1.375rem;
    --paragraph: 1rem;
  }
}

@media (min-width: 1024px) {
  :root {
    --h1: 3rem;
    --h2: 2.25rem;
    --h3: 1.75rem;
    --section-title: 1.5rem;
    --paragraph: 1rem;
  }
}
```
