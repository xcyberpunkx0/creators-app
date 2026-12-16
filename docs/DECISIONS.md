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
