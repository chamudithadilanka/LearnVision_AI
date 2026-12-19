# LearnVision AI system design

## අද තියෙන කොටස

`Browser → Next.js App Router → app/layout.tsx + app/page.tsx → HTML`

Browser එකෙන් `/` ඉල්ලුවාම Next.js එකෙන් home page එක layout එක ඇතුළට දාලා පෙන්වනවා. මේ starter එකට LearnVision API එකක් සම්බන්ධ කරලා නැහැ.

## ඉදිරියේදී යෝජිත සැලැස්ම

```text
Browser → Next.js → NestJS API → PostgreSQL
                          ├──→ Private object storage
                          └──→ Redis / BullMQ → NestJS worker
                                                  ├──→ Python AI service
                                                  └──→ Video renderer
```

Next.js එකේ user interface එක තියෙනවා. NestJS මඟින් අවසර පරීක්ෂා කරලා දිගු වැඩ queue එකට දානවා. NestJS worker එක Python service එකට ආරක්ෂිත internal API එකක් හරහා කතා කරනවා. පරිශීලකයා script එක බලලා අනුමත කළාම renderer එකට යවන්නේ පරීක්ෂා කළ scene data විතරයි.

Business rules database එකෙන් හෝ web framework එකෙන් වෙන් කරලා තැබුවාම ඒවා තනිව test කරන්න පුළුවන්. ඒ කොටස් අවශ්‍ය වෙද්දී එකින් එක එකතු කරමු.
