# Phase 0 decisions

- The manifest uses the frame ID as its fixture key and the live page pathname as `liveRoute`. Notification fixtures use `/dashboard` because C51 and C51b show that page. The landing node ID is null because the plan identifies it by layer name and the full-screen SVG was unavailable. The 3a export has the frame suffix `1_1527`.
- Reference dimensions come from the PNG headers. `PRO-002` maps to `3f-photo`. The two `Upload Error (Invalid File)` PNGs map to `3f-required` and `3f-large` by the visible messages.
- SVGs with an isolated icon clip retain that viewport. Flattened icons preserve the source geometry and use a viewport around the visible paths when the component box is unavailable. Repeated marks and identical bitmap payloads are shared. Embedded bitmaps retain their source format and bytes.
- C48, C49 and C50 colours come from pixels in the reference PNGs because those SVGs were absent. Outlined SVG text does not carry font properties.
- C23, C32 and C36 show requester quotes in their fixtures. The live bookings page follows C1.
- Both 3g actions open bookings. New accounts see C0.

## Foundation measurements

- 3a uses a 560px card centred at y=480, 48px horizontal padding, a 72px logo, 24px form gaps and 42px social buttons. The real landing backdrop shifts up 26px to align its placeholder with the auth export.
- 3b starts at y=251. Its back arrow is 16px, the email summary and password field are each 56px tall, and the login button is 48px tall.

- L0 is 1440 × 1396. Its 65px header has 24px side padding and a 110 × 24 logo placeholder. The hero starts 96px below the header with a 12px eyebrow, a 48px heading, 18px supporting copy and a 1000 × 460 media placeholder.

## Phase 2 Part A decisions

- The filled-email export puts the card 49px lower than the existing empty entry frame. Only the 3a-filled fixture uses that position. Live email entry stays at y=176 at 960px viewport height across edits and validation.
- Phone, create-password, OTP and recovery card offsets come from their PNGs. OTP and recovery fixtures share their live layouts and auth controls.
- The OTP error export shows the accepted demo code in all six red fields. Its fixture reproduces that combination. Live verification accepts the demo code and shows the error for other values.
- New email accounts and verified mobile accounts save their identity and pending profile status. The temporary step resumes from the session on refresh. Google and Apple use the existing demo account. Recovery confirms mock requests without sending messages.
- Browser history contains a step and an index. Identity and the resend deadline stay in the auth flow's in-memory history. A failed password stays in the mounted input component for editing and visibility toggling. Success clears it and leaving the step unmounts it.

## Phase 2 Part B

- Profile and photo errors keep y=222. The saved-photo export uses an 85px portrait and a separate Replace Photo action. The original 459 × 871 raster uses a 9% vertical position for that fixture. Live crops use the creator’s selection.
- The crop dialog starts at y=160 with a 376px image and 280px circular mask. The dimming applies only to the displayed image. The comparison waits for the cropper to report a selection before capturing.
- The 5MB threshold uses 5 × 1024 × 1024 bytes. Images must decode and measure at least 300 pixels in both dimensions. Offline Save keeps the selected JPEG in memory for retry. Cancel discards the replacement.
- Live username checks reserve maya. The taken fixture also reserves aanya to reproduce the export. Suggestions use lowercased names with spaces removed.
- A pending session restores the profile step after refresh. Profile submission saves the names, username and 256px JPEG. Website choices save per identity on each change. Either website action marks the account complete. Bookings currently uses the existing C1 page pending Phase 3.
- The 3g preview keeps the supplied Maya Chen sample content and shows the chosen username in its address bar. Its miniature navigation and posts illustrate the theme. The surrounding controls use Inter.
