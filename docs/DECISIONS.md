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

## Phase 3

- Profile validation uses the requested character list. Draft fields live under the pending identity. The 59px preview avatar uses 118px width. The crop raster uses 751px height for the 376px box, preserving its aspect ratio and keeping both dimensions above the upload minimum.
- C23 uses a 500px panel, 28px inset, 20px gaps, 52px portrait and Geist 19/600 title. Its measured backdrop is 22% ink. Native dialogs handle focus and Escape. The C1 fixture retains the original sample values. The live seed adds Ananya’s competing request at Priya’s time. Upcoming handles use given names where no handle was supplied. Live totals count confirmed bookings including history, with zero streams and no previous-week activity in the seed.
- Bookings use a single React context and a versioned Zod schema per account. A reset clears that account’s booking data and restarts the clock. Profiles are preserved. The shared assignment placeholder remains accessible from C1 previews. Availability is Phase 4.

- C36 uses a 560px dialog at y=245, 28px padding, 18px gaps, 31px selected reason and 13px Geist labels. The message field receives focus. The mock saves the selected reason, optional message and link choice with the declined request. Undo clears them. No refund or message is sent.

- C32 has a 370 × 41 toast at y=951, 13px medium text, 12px gaps and a 1024px sidebar. Summary cards use 16px gaps and 24px totals. Live week totals count through Sunday IST. Earnings count ended calls. Only the latest decline can be undone and the original record keeps its list position.

- C49 uses the 1024px sidebar and no top stats. The exported 198 × 47 cancel button sits below the list. In live use it opens beside the invoking More button. Confirmation uses existing dialog controls. Cancellation keeps ended calls in history.

- C48 has a 33px Join button, 28px starts-in chip, Geist 12/500, and a 16px gap. The green clock and white camera exports are missing. Fixture request deadlines move with the frame’s clock to preserve the drawn 22h and 40h. The three time links start an Aanya session at the selected offset without clearing bookings.

- C50 uses the same 33px action height with a 107px red row button and 12px Live label. The separate live dot and white camera were unavailable. Elapsed minutes round down. Ended calls stay confirmed and appear only in history.

- C51 uses 360px width, 24px top/right offsets, 16px padding, 40px initial, Geist 11/600 status and 15/600 heading. The dashboard shows four 110px placeholders and two 380px panels. Notifications reuse the exported close glyph. No white camera is available for Open lobby. A positive reminder value is the wake-up time, and −1 dismisses that stage.

- C51b uses the same width and gaps, adding one 20px line for the live heading. The dot and white camera are unavailable here too. Notifications pick the earliest qualifying start time, so a live call takes precedence over a future one.

### Design conflicts from PLAN section 8

| Conflict                                                                                                         | Live app                                                                                        |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Sidebar: soft grey with white active item (C0, C1, C5, C40) or white with warm grey active item (C25, C26, C26b) | Soft grey version                                                                               |
| DM Automation and Learn & Earn missing in some frames                                                            | Show both                                                                                       |
| Title "Availability" without tabs (C5, C25, C26, C40) or "Availability & pricing" with tabs (C27, C41, C42)      | From C0: no tabs. From "Manage availability & Pricing": tabs. Every state stays reachable       |
| Pricing tab has no design                                                                                        | Minimal panel from existing components. Flag in README                                          |
| Brands/Fans tabs and "Schedule a brand call" appear in C23 and C36. Request quotes appear in C23, C32 and C36.   | The live app follows C1 and leaves them out. The corresponding `/states` fixtures show them.    |
| Photo avatars in C1, initials elsewhere                                                                          | Photos, falling back to initials                                                                |
| C32 adds three summary cards, with counts that do not match the list                                             | Show the cards after a response, with counts computed from state. Exact values in `/states/C32` |
| C51 frame and copy say 10 minutes, its UX note says 30                                                           | 10 minutes, as one constant `NOTIFY_BEFORE_MIN`                                                 |
| Barter card only in C5, with text running past its edge                                                          | Keep the card, let the text wrap                                                                |
| `aanya` is both accepted and "taken"                                                                             | Accepted live. Taken in `/states/3f-taken`                                                      |
| Calendar greys out dates to 11 Oct, but the bookings page is set on 5 Oct                                        | Grey out dates before the clock's today. The C27 fixture uses 12 Oct                            |
| Names differ: Aanya, Karina Dang, creator.link/aisha                                                             | Keep verbatim                                                                                   |
| C51 shows the home page with Bookings highlighted                                                                | Highlight the current page. Exact version in `/states/C51`                                      |
| Two toast greens (C40b and C32)                                                                                  | `#2E9260` for both. Exact colour in `/states/C32`                                               |
| Photo errors use a different red from field errors                                                               | Keep both, as drawn                                                                             |

## Phase 3 approval fixes

- The saved base applies separately to each C1 metric. Acceptance and cancellation affect the relevant call type and total bookings, including the trend. The stream count stays independent. The live comparison opens the existing Aanya demo time link in a fresh browser context.

- Priya carries a competition count of one. The overlap test introduces a second request only during the test. The approved white camera and green clock keep the exported paths. The 6px live dot uses the specified red.
- The upcoming list covers a rolling seven days. Cancel all includes later confirmed calls. Ananya and Mamaearth use the existing voice and video durations and prices. The calendar reads every confirmed call.
- The three past calls use September 27–29 to preserve the October earnings base.
- The mobile header reuses the wordmark, 16px margins and outlined header button. The stat background grows from a 64px minimum.

## Phase 4

- C5 has 716px and 360px columns with a 24px gap. Geist 24/600 title, 16/600 weekly heading, 14/600 days, 13/500 hours, 58px rows and 33px slots. The booking pill opens the displayed HTTPS address. Live barter text wraps and the C5 fixture preserves the reference crop.
- Availability belongs to each identity. Standard rule options surround the three recommended values. The saved timezone is the wall-clock zone for weekly hours. Save validates the complete schedule. Invalid stored records fall back to the starting schedule.
- C25 uses 92px time controls, a 190px list with 31px rows and a 2px gap. The reference marks the 6 PM endpoint in use. Live slots can touch. The editor defaults to a two-hour block an hour after the last slot. Removing the final block disables its day.
- C26 uses a 280px popover, 16px inset, 10px gaps and 18px checks. The exported popover sits below Monday. Live opens beside Copy. A disabled source copies its unavailable state.
- C26b adds a 48px matched-day summary and uses Tuesday as the source after Monday is copied to four days. Reset is shortened only in this preview.
- C27 uses a 560px modal at y=60 with 28px padding, 18px gaps, 36px cells and 6px row gaps. Selecting one date allows a single-day block. The second endpoint can precede the first. Dates and warning times use the chosen timezone. The fixture uses October 12.
- C40 shows a 92px saving action. Wednesday ends at 2 PM and Thursday has one slot. The mock save waits 650ms and treats offline or storage errors as failures. The draft stays editable after failure.
- C40b has a centered 41px status toast with 12px gaps. Live feedback clears after four seconds. The preview keeps it visible.
- C41 is a 440px dialog with 24px padding, 14px gaps and Geist 18/600 heading. The guard adds a temporary entry while dirty unless doing so would erase a Forward destination. It restores the current location before prompting and removes the temporary entry when clean. Browser unload uses the native warning.
- C42 reuses the 440px guard with the tab-specific copy. Pricing has no supplied design. It uses the weekly card to show the demo video and voice rates, without introducing price editing.
- C0 uses the 1094 × 404 SVG hero, three concentric rings, a 260 × 109 example rotated 3 degrees and a 185 × 48 setup action. Both actions open setup without tabs. A saved record unlocks C1 for new identities. The example request is illustrative.
- C0 keeps the literal lowercase s in “GET STARTED · 2 STEPS + 2 s OPTIONAL” from the reference.

- The browser listener registers before router hydration. A guarded history traversal must be handled before the router can unmount the editor, especially when Forward points to another page.

## Phase 5

- Only the calendar fills the phone screen. The guard keeps its 16px outside margin, 24px padding and 14px gaps. Copy measures the open panel and uses the space above when needed. Off days require explicit choices.
- C0 uses the three original SVG radii and token opacities so a fractional stroke survives at device scale 1.
- The gallery uses a 1200px container, 16px gaps, 16px card corners and Geist. The time shortcuts are navigation links styled as buttons. Chrome encodes the preview routes at 576px wide using WebP.
- At phone widths the booking link follows the last availability card in normal flow. Live call notices get their own row on pages with header controls. The fixed dashboard notification and desktop previews retain their original coordinates.
- Axe reports serious colour contrast issues on the landing placeholders and navigation, booking stats and trends, request hints and deadlines, date labels, summaries, decline and cancel actions, Undo, call badges and Join now, muted availability controls and calendar labels. These use the supplied colours. The audit reports contrast on these screens and fails on other serious or critical violations. Time buttons include the displayed time in their accessible name.
- The 404 page uses a 440px white card on the soft background with a 24px heading and a link home. Page titles use the route name and Creators.app.
