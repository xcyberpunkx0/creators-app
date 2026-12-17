# Visual QA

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
