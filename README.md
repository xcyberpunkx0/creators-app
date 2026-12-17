# Creators.app

The demo covers landing, sign-in, and the populated bookings page. New email and mobile accounts complete a profile, crop a photo, and customize their website before reaching bookings. Returning accounts go straight to bookings after sign-in. Visit [/states](http://localhost:3000/states) to open the implemented design frames directly.

## Run locally

```sh
pnpm install --frozen-lockfile
pnpm dev
```

| Flow             | Demo input                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------- |
| Existing creator | `aanya@example.com` and `Creator@123`                                                     |
| New creator      | Any other valid email and a password with 8+ characters, a letter, a number, and a symbol |
| Mobile sign-in   | An Indian mobile number with 10 digits and code `482916`                                  |

Google, Apple, SMS, and password recovery are simulated. The browser-only route guard supports the demo. Account identity and onboarding status are saved locally. Entered passwords and verification codes are kept out of persistent storage.

Use `pnpm compare <frame>` with the local design exports and a running app to compare a frame. Run `pnpm build` before `pnpm e2e` to test the production app locally.
