# Visual QA

## Phase 5

[Design states](https://creators-app-eta.vercel.app/states) uses the same components as the app. Chrome captured each frame at its original dimensions and device scale 1. Pixelmatch used a 0.1 threshold with the entire backdrop included. The 45 comparisons ran on 18d6e46. C51 and C51b were measured again on e8a6cc4 after restoring their heading weight. The table uses those final results.

| Frame           | Figma node           | Route                   | Pixels | Full diff | Remaining differences                                                                          |
| --------------- | -------------------- | ----------------------- | -----: | --------: | ---------------------------------------------------------------------------------------------- |
| L0              | Landing Page (Lo-Fi) | /states/L0              |   6346 |    0.316% | Header and hero type, hero button edges                                                        |
| 3a              | 1-1527               | /states/3a              |   3067 |    0.222% | Text and provider icon rasterization                                                           |
| 3a-filled       | 1-1770               | /states/3a-filled       |   3880 |    0.281% | Body text, provider marks and label rasterization                                              |
| 3a-error        | 1-2686               | /states/3a-error        |   4603 |    0.333% | 1px vertical offset, error border and warning text                                             |
| 3a-phone        | 1-1647               | /states/3a-phone        |   2275 |    0.165% | Envelope, placeholder and rounded corner rasterization                                         |
| 3a-phone-filled | 1-1793               | /states/3a-phone-filled |   2650 |    0.192% | Envelope, phone digits and button text                                                         |
| 3e              | 1-1628               | /states/3e              |   1746 |    0.126% | Heading, resend timer and disabled label                                                       |
| 3e-filled       | 1-1863               | /states/3e-filled       |   1918 |    0.139% | Digits, heading and Verify label                                                               |
| 3e-error        | 1-2626               | /states/3e-error        |   2984 |    0.216% | Red cell edges, warning glyph and text                                                         |
| 3b              | 1-1550               | /states/3b              |   2114 |    0.153% | Summary, password placeholder and eye icon                                                     |
| 3b-filled       | 1-1809               | /states/3b-filled       |   2058 |    0.149% | Password dots, eye icon and text rasterization                                                 |
| 3b-error        | 1-2606               | /states/3b-error        |   2946 |    0.213% | Error border, warning text and eye icon                                                        |
| 3c              | 1-1567               | /states/3c              |   3459 |    0.250% | Password hint, labels and eye icon                                                             |
| 3c-filled       | 1-1826               | /states/3c-filled       |   3561 |    0.258% | Hint, password dots and eye icon                                                               |
| 3c-error        | 1-2586               | /states/3c-error        |   3811 |    0.276% | Weak password warning and text rasterization                                                   |
| 3b-recovery-1   | 1-2561               | /states/3b-recovery-1   |   1845 |    0.133% | Email summary, heading and button text                                                         |
| 3b-recovery-2   | 1-2573               | /states/3b-recovery-2   |   2338 |    0.169% | Email summary, inbox copy and resend text                                                      |
| 3f              | 1-1583               | /states/3f              |   1356 |    0.098% | Labels, avatar outline and field edges                                                         |
| 3f-filled       | 1-1842               | /states/3f-filled       |   1383 |    0.100% | Entered text and button label                                                                  |
| 3f-photo        | 1-1888               | /states/3f-photo        |   1822 |    0.132% | Portrait resampling and Replace Photo label                                                    |
| 3f-taken        | 1-2654               | /states/3f-taken        |   2283 |    0.165% | Warning text, username outline and suggestion labels                                           |
| 3f-required     | 1-1704               | /states/3f-required     |   1613 |    0.117% | Photo warning glyph and text                                                                   |
| 3f-large        | 1-1680               | /states/3f-large        |   2033 |    0.147% | Photo error text and border                                                                    |
| 3f-crop         | 1-2506               | /states/3f-crop         |   3681 |    0.266% | Photo resampling, mask edge and slider icons                                                   |
| 3f-failed       | 1-1728               | /states/3f-failed       |   1902 |    0.138% | Underlying card and warning alignment                                                          |
| 3g              | 1-1909               | /states/3g              |  27046 |    1.608% | Preview photo shading, small text, scrollbar and font option borders                           |
| C0              | 3-6382               | /states/C0              |  16356 |    1.109% | Rotated card and title. Rings now use fractional SVG strokes.                                  |
| C5              | 3-6514               | /states/C5              |  22389 |    1.518% | Weekly card aligns at y=148–746. Small type, strokes and sidebar text remain visible.          |
| C25             | 3-6140               | /states/C25             |  18791 |    1.274% | Time labels and footer                                                                         |
| C26             | 3-5893               | /states/C26             |  20659 |    1.401% | Day labels and buttons                                                                         |
| C26b            | 3-6744               | /states/C26b            |  21804 |    1.479% | Summary text and matching rows                                                                 |
| C27             | 3-7970               | /states/C27             |  14295 |    0.969% | Date glyphs and warning text                                                                   |
| C40             | 3-7002               | /states/C40             |  18933 |    1.284% | The 92px button aligns horizontally. Top edge and lettering differ by about 1px.               |
| C40b            | 3-7215               | /states/C40b            |  18133 |    1.230% | Status text and checkmark                                                                      |
| C41             | 3-7424               | /states/C41             |  13926 |    0.944% | Heading and action text                                                                        |
| C42             | 3-7660               | /states/C42             |  14037 |    0.952% | Tab-specific action text                                                                       |
| C1              | 3-3860               | /states/C1              |  24290 |    1.647% | Sidebar and card text, small icon alignment, active navigation outline and action button edges |
| C23             | 3-4092               | /states/C23             |  19432 |    1.318% | Type rendering and small calendar and wallet glyphs                                            |
| C36             | 3-4641               | /states/C36             |  21318 |    1.446% | Reason chips, placeholder and background text                                                  |
| C32             | 3-4414               | /states/C32             |  23724 |    1.371% | Toast text and checkmark spacing within the 370 × 41 bounds                                    |
| C48             | 3-5189               | /states/C48             |  23134 |    1.337% | Join button, green clock and row text                                                          |
| C50             | 3-5424               | /states/C50             |  22980 |    1.328% | Live badge, camera and row text                                                                |
| C49             | 3-4941               | /states/C49             |  22374 |    1.293% | Label rasterization and rounded corners                                                        |
| C51             | 3-5659               | /states/C51             |   7693 |    0.522% | Reminder heading and lobby action                                                              |
| C51b            | 3-5774               | /states/C51b            |   8935 |    0.606% | Live heading and footer                                                                        |

### Areas reviewed

- Three frames exceed 1.5%. On 3g the differences cluster in the preview image, type and controls. C5 shows differences along the weekly schedule and sidebar text. C1 shows small type, icons and strokes throughout the page. The C1 crops measured 2.185% for the sidebar, 1.539% for stats, 2.976% and 2.274% for the two requests, 2.050% for the next call, 2.444% for upcoming calls and 4.863% for the agent strip.
- At 390 × 844 both guards measured 358 × 214 at (16, 315). Sunday’s copy panel and its actions fit inside 1440 × 1024. C26 and C26b retained their previous scores.
- The layout sweep covered 360, 390, 768, 1024, 1280 and 1440px. The drawer and desktop account menu were checked at their applicable widths. The keyboard tests used reduced motion. The browser supplied the sample file after the keyboard opened the picker.
- Axe 4.14.1 scanned 42 live views including open dialogs and the gallery. 26 had no violations. The other 16 had 200 serious colour contrast occurrences, counting repeated elements across views. No critical or other serious violations remained. See [colour decisions](DECISIONS.md). Both unknown-page routes also returned 404 and had clean local axe scans.
- A fresh clone at e8a6cc4 passed frozen install, formatting, lint, typecheck, 10 unit tests, build and 55 Chrome tests. All 55 passed on [Vercel](https://creators-app-eta.vercel.app) in 56.7 seconds. Firefox smoke checks covered sign-in, navigation, Sunday copy and the pricing guard. Phone sizes were emulated. A physical phone was unavailable.

## Earlier measurements

Production Chrome, device scale factor 1, at the reference dimensions. Pixelmatch used a 0.1 threshold with the backdrop included. The Phase 2 Part A auth cards, input rows and primary buttons were inspected against the open diffs. Sampled edges were at most 1px apart. The invalid-email card, input and primary button account for that 1px difference.

| Frame           | Figma node           | Route                   | Full diff | Remaining differences                                                                          |
| --------------- | -------------------- | ----------------------- | --------: | ---------------------------------------------------------------------------------------------- |
| 3a-filled       | 1-1770               | /states/3a-filled       |    0.281% | Body text, provider marks and label rasterization                                              |
| 3a-error        | 1-2686               | /states/3a-error        |    0.333% | 1px vertical offset, error border and warning text                                             |
| 3a-phone        | 1-1647               | /states/3a-phone        |    0.165% | Envelope, placeholder and rounded corner rasterization                                         |
| 3a-phone-filled | 1-1793               | /states/3a-phone-filled |    0.192% | Envelope, phone digits and button text                                                         |
| 3b-filled       | 1-1809               | /states/3b-filled       |    0.149% | Password dots, eye icon and text rasterization                                                 |
| 3b-error        | 1-2606               | /states/3b-error        |    0.213% | Error border, warning text and eye icon                                                        |
| 3c              | 1-1567               | /states/3c              |    0.250% | Password hint, labels and eye icon                                                             |
| 3c-filled       | 1-1826               | /states/3c-filled       |    0.258% | Hint, password dots and eye icon                                                               |
| 3c-error        | 1-2586               | /states/3c-error        |    0.276% | Weak password warning and text rasterization                                                   |
| 3e              | 1-1628               | /states/3e              |    0.126% | Heading, resend timer and disabled label                                                       |
| 3e-filled       | 1-1863               | /states/3e-filled       |    0.139% | Digits, heading and Verify label                                                               |
| 3e-error        | 1-2626               | /states/3e-error        |    0.216% | Red cell edges, warning glyph and text                                                         |
| 3b-recovery-1   | 1-2561               | /states/3b-recovery-1   |    0.133% | Email summary, heading and button text                                                         |
| 3b-recovery-2   | 1-2573               | /states/3b-recovery-2   |    0.169% | Email summary, inbox copy and resend text                                                      |
| L0              | Landing Page (Lo-Fi) | /states/L0              |    0.316% | Header and hero type, hero button edges                                                        |
| 3a              | 1-1527               | /states/3a              |    0.222% | Text and provider icon rasterization                                                           |
| 3b              | 1-1550               | /states/3b              |    0.153% | Summary, password placeholder and eye icon                                                     |
| C1              | 3-3860               | /states/C1              |    1.648% | Sidebar and card text, small icon alignment, active navigation outline and action button edges |
| 3f              | 1-1583               | /states/3f              |    0.098% | Labels, avatar outline and field edges                                                         |
| 3f-filled       | 1-1842               | /states/3f-filled       |    0.100% | Entered text and button label                                                                  |
| 3f-taken        | 1-2654               | /states/3f-taken        |    0.165% | Warning text, username outline and suggestion labels                                           |
| 3f-required     | 1-1704               | /states/3f-required     |    0.117% | Photo warning glyph and text                                                                   |
| 3f-large        | 1-1680               | /states/3f-large        |    0.147% | Photo error text and border                                                                    |
| 3f-photo        | 1-1888               | /states/3f-photo        |    0.131% | Portrait resampling and Replace Photo label                                                    |
| 3f-crop         | 1-2506               | /states/3f-crop         |    0.313% | Photo resampling, mask edge and slider icons                                                   |
| 3f-failed       | 1-1728               | /states/3f-failed       |    0.138% | Underlying card and warning alignment                                                          |
| 3g              | 1-1909               | /states/3g              |    1.611% | Preview photo shading, small text, scrollbar and font option borders                           |

## Phase 1 region recheck

| Frame | Regions                                                                                                                       |
| ----- | ----------------------------------------------------------------------------------------------------------------------------- |
| L0    | Header 1.380%, hero 1.535%, media 0.051%                                                                                      |
| 3a    | Card 0.895%, input 1.067%, button 0.897%                                                                                      |
| 3b    | Card 0.786%, input 0.796%                                                                                                     |
| C1    | Sidebar 2.185%, stats 1.539%, first request 2.980%, second request 2.274%, next call 2.060%, upcoming 2.444%, AI agent 4.863% |

C1 was 1.765% at the Phase 1 gate. Its stat region remains at 1.539%. The 360px browser test checks that all four trend lines stay inside their cards.

## Phase 3 production comparisons

The same Chrome configuration and 0.1 Pixelmatch threshold apply to the full frames and sampled regions. The crop column measures only the named component. Small text differences have a larger effect on the narrow toast.

| Frame | Figma node | Route        | Full diff | Crop                 | Remaining differences                                          |
| ----- | ---------- | ------------ | --------: | -------------------- | -------------------------------------------------------------- |
| C23   | 3-4092     | /states/C23  |    1.318% | Panel 0.679%         | Type rendering and small calendar and wallet glyphs            |
| C36   | 3-4641     | /states/C36  |    1.446% | Modal 1.413%         | Reason chips, placeholder and background text                  |
| C32   | 3-4414     | /states/C32  |    1.371% | Toast 7.917%         | Toast text and checkmark spacing within the 370 × 41 bounds    |
| C49   | 3-4941     | /states/C49  |    1.292% | Cancel action 2.848% | Label rasterization and rounded corners                        |
| C48   | 3-5189     | /states/C48  |    1.338% | Next call 2.025%     | Row lacks green clock and white camera                         |
| C50   | 3-5424     | /states/C50  |    1.336% | Next call 2.164%     | Row lacks live dot and white camera                            |
| C51   | 3-5659     | /states/C51  |    0.515% | Notification 1.888%  | Open lobby lacks white camera. Reused the exported close glyph |
| C51b  | 3-5774     | /states/C51b |    0.603% | Notification 4.406%  | Missing live dot and white camera. Footer sits 1px lower       |

The three missing variants were absent from `design/icons`. No substitute artwork was drawn. The measured C49 button matches the reference bounds at (588, 926). C32’s summary and its request list intentionally disagree in the fixture. Live counts share the same source.

### Rechecked frames

| Frame    | Figma node | Route            | Full diff | Notes                                                                                                                                                     |
| -------- | ---------- | ---------------- | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1       | 3-3860     | /states/C1       |    1.647% | Sidebar 2.185%, stats 1.539%, requests 2.973% and 2.274%, upcoming 2.444%, next call 2.050%, AI agent 4.863%. Text and icons remain the main differences. |
| 3g       | 1-1909     | /states/3g       |    1.608% | Small preview type, photo shading and controls remain visible in the diff.                                                                                |
| 3f-photo | 1-1888     | /states/3f-photo |    0.132% | Portrait resampling                                                                                                                                       |
| 3f-crop  | 1-2506     | /states/3f-crop  |    0.266% | Photo resampling and mask                                                                                                                                 |
| 3f-taken | 1-2654     | /states/3f-taken |    0.165% | Suggestion text unchanged                                                                                                                                 |

## Phase 3 approval fixes

Production Chrome at the reference dimensions, Pixelmatch threshold 0.1. Run `pnpm compare C1-live` to open Aanya’s initial demo time in a fresh browser and compare the product route to C1.png. The live page and fixture each differ from the PNG by 24,290 pixels. Compared directly with each other, they have zero differing pixels at this threshold.

| Frame   | Figma node | Route        | Full diff | Notes                                                                                         |
| ------- | ---------- | ------------ | --------: | --------------------------------------------------------------------------------------------- |
| C1 live | 3-3860     | /bookings    |    1.647% | Stats 1.539%, upcoming 2.444%, requests 2.976% and 2.274%. Type and small icons still differ. |
| C1      | 3-3860     | /states/C1   |    1.647% | Same measurements as live                                                                     |
| C32     | 3-4414     | /states/C32  |    1.371% | October earnings and September trend                                                          |
| C48     | 3-5189     | /states/C48  |    1.337% | Green clock and white camera                                                                  |
| C50     | 3-5424     | /states/C50  |    1.328% | Live dot and white camera                                                                     |
| C51     | 3-5659     | /states/C51  |    0.522% | Open lobby camera                                                                             |
| C51b    | 3-5774     | /states/C51b |    0.606% | Live dot and Join now camera                                                                  |

The approved SVG recolours and live dot supersede the earlier missing-variant notes.

## Phase 4

Each comparison also opens the corresponding live flow and captures live.png. Fixture percentages use the original Figma PNGs and include modal backdrops. The live pages use the selected account, actual bookings and the entry route’s tabs. Fixture-specific differences are recorded in DECISIONS.md.

| Frame | Figma node | Route        | Full diff | Detail crop          | Notes                                                                                 |
| ----- | ---------- | ------------ | --------: | -------------------- | ------------------------------------------------------------------------------------- |
| C5    | 3-6514     | /states/C5   |    1.518% | Weekly hours 1.710%  | Weekly card aligns at y=148–746. Small type, strokes and sidebar text remain visible. |
| C25   | 3-6140     | /states/C25  |    1.274% | Time menu 1.598%     | Time labels and footer                                                                |
| C26   | 3-5893     | /states/C26  |    1.401% | Copy menu 2.361%     | Day labels and buttons                                                                |
| C26b  | 3-6744     | /states/C26b |    1.479% | Copy menu 3.195%     | Summary text and matching rows                                                        |
| C27   | 3-7970     | /states/C27  |    0.969% | Calendar 0.798%      | Date glyphs and warning text                                                          |
| C40   | 3-7002     | /states/C40  |    1.284% | Saving button 8.431% | The 92px button aligns horizontally. Top edge and lettering differ by about 1px.      |
| C40b  | 3-7215     | /states/C40b |    1.230% | Toast 3.205%         | Status text and checkmark                                                             |
| C41   | 3-7424     | /states/C41  |    0.944% | Dialog 0.992%        | Heading and action text                                                               |
| C42   | 3-7660     | /states/C42  |    0.952% | Dialog 1.110%        | Tab-specific action text                                                              |
| C0    | 3-6382     | /states/C0   |    1.109% | Hero 1.449%          | Rotated sample, title and rings                                                       |
