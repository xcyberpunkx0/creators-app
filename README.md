# Creators.app

[Open the live app](https://creators-app-eta.vercel.app) · [Explore all 45 design states](https://creators-app-eta.vercel.app/states)

| Bookings                                          | Blocking dates                                  |
| ------------------------------------------------- | ----------------------------------------------- |
| ![Requests and upcoming calls](docs/bookings.png) | ![Availability calendar](docs/availability.png) |

## Two-minute walkthrough

1. Sign in with `aanya@example.com` and `Creator@123`. Open Priya’s details, decline her request, then choose **Undo**.
2. Open **Manage availability & Pricing**. Copy Monday’s hours to four days. Switch to Pricing to see the unsaved changes prompt. Save, return to Availability and reload.
3. In [Design states](https://creators-app-eta.vercel.app/states), try **8 min before** for Kabir’s reminder and **2 min after** for the live call. The account menu can reset the demo bookings and hours.

For signup, use a new email and a password with at least eight characters, including a letter, number and symbol. Or use a 10-digit mobile number and OTP `482916`. Try `maya` for a taken username. Crop a PNG or JPEG under 5 MB, at least 300 × 300, then choose website colours and a font. Save your first schedule to unlock bookings.

## What works

Sign-in, profile setup, website preview, weekly hours, blocked dates, requests, history and reminders run in the browser. There is no backend or real access control. Google, Apple, recovery, email, SMS, calls, payments and refunds are simulated. Use sample data.

## How it fits together

- `src/app` holds routes. `src/features` holds the flows. A typed reducer keeps sign-in steps separate. Shared controls live in `src/components`.
- `src/lib` holds the clock and navigation guard. The session clock starts at 1:45 PM IST on 5 October 2026. Saved profiles and bookings stay in local storage. The session stays in the tab. Availability edits stay in memory until saved. Passwords and OTPs aren't persisted.
- `src/fixtures` renders the live components with isolated data. Figma properties took priority over PNGs. Where screens disagreed, live bookings followed C1 and each preview kept its own layout. Pricing had no design, so it is a small read-only panel. See [decisions](docs/DECISIONS.md) and [visual checks](docs/VISUAL_QA.md).

## Run and test

Use Node 24 and the pnpm version in `package.json`. Run `pnpm install --frozen-lockfile`, then `pnpm dev` and open [localhost](http://localhost:3000). Stop the dev server before production tests.

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm e2e
```

Browser tests include axe and keyboard checks. On Windows they use installed Chrome. With the app running, `pnpm exec tsx scripts/thumbnails.ts` captures the gallery. `pnpm compare C1` also needs the private reference exports and manifest, which are excluded from Git.

AI coding tools were used for implementation and review.
