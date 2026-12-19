# Lesson 03 · Hero Section

## පියවර 1 — Heading එකට පහළින් විස්තරයක් ලියමු

Website එකට ආපු කෙනෙකුට මුලින්ම පෙනෙන ප්‍රධාන හැඳින්වීම Hero Section එකයි. නමෙන් විතරක් මේ app එක කරන දේ පැහැදිලි නැති නිසා කෙටි වාක්‍යයක් එකතු කරමු.

`/` → `app/layout.tsx` → `app/page.tsx` → `Home`

```text
main
├── h1   LearnVision AI
└── p    Turn your PDFs into videos.
```

`<main>` කියන්නේ page එකේ ප්‍රධාන අන්තර්ගතය තියෙන තැන. Screen reader එකක් භාවිත කරන කෙනෙකුට මේ කොටසට කෙළින්ම යන්න පුළුවන්. `<h1>` ප්‍රධාන මාතෘකාවයි. `<p>` කියන්නේ paragraph එකක්.

## ඔයාම ලියන්න

1. `app/page.tsx` එකේ `return (` යටින් `<main>` ලියන්න. දැනට තියෙන `<h1>` එක ඒ ඇතුළට ගන්න. `</h1>` ට පහළින් `</main>` ලියන්න.
2. Heading එකේ `Learn` සහ `Vision` අතර හිස්තැන ඉවත් කරන්න. දැනට තියෙන classes තියාගන්න.
3. `</h1>` සහ `</main>` අතර `<p>` සහ `</p>` යොදා විස්තරය ලියන්න. එය මැදට ගන්න කලින් ඉගෙනගත් `text-center` class එක paragraph එකට යොදන්න.

## ප්‍රතිඵලය බලමු

Ctrl+S ඔබලා [local home page එක](http://localhost:3000/) බලන්න. කහ පසුබිම තියෙන heading එකට පහළින් විස්තරය වෙනම පේළියක මැදට වෙලා පෙනෙන්න ඕන. Server එක නතර වෙලා නම් `forntend` folder එකේ `npm.cmd run dev` මඟින් පටන් ගන්න.

විස්තරයත් කහ පසුබිම ඇතුළේ පේනවා නම් `</h1>` ඉවර වුණාට පස්සේ `<p>` පටන් ගත්තද බලන්න. JSX error එකක් ආවොත් `</main>` තියෙන්නේ `);` ට කලින්ද බලන්න.

## හිතලා බලන්න

`<h1>` සහ `<p>` එකම `<main>` එකේ දරුවන්. මේ වගේ එකම parent එකක් තියෙන elements වලට siblings කියනවා. Heading එකට යොදපු `text-center` එහි sibling එක වන paragraph එකට බලපාන්නේ නැහැ.

## පළමු පරීක්ෂාව

Server එකෙන් ලැබුණු HTML එකේ heading එකට පස්සේ paragraph එක නිවැරදිව තිබුණා. ESLint සහ TypeScript සමත් වුණා. `<p>` එකට `className` නැති එක JSX error එකක් නෙවෙයි. ඒ නිසා මේ tests දෙක සමත් වුණත් අපට ඕන styles තියෙනවද වෙනම බලන්න ඕන.

ඔයා `<p>` එකට `className="text-2xl text-blue-600 text-center p-5"` යෙදුවා. නැවත පරීක්ෂා කළ විට HTML එකේ classes හතරත් CSS එකේ අදාළ rules හතරත් තිබුණා. ESLint සහ TypeScript පරීක්ෂණ සමත් වුණා.

## පියවර 2 — Get Started button එක

Button එකක් භාවිත කරන්නේ යම් ක්‍රියාවක් ආරම්භ කරන්න. මේ අභ්‍යාසයේදී එහි පෙනුම හදමු. ක්‍රියාව පසුව එකතු කරන තුරු `disabled` යොදලා button එක අක්‍රියව තබමු.

`app/page.tsx` එකේ `</p>` ට පසුව සහ `</main>` ට කලින් මේ කොටස ලියන්න.

```tsx
<button type="button" disabled className="bg-blue-600 text-white">
  Get Started
</button>
```

- `type="button"` නිසා මේ button එක form එකක් ඇතුළේ තිබුණත් ඒක ඔබද්දී form එක submit වෙන්නේ නැහැ.
- `disabled` නිසා දැනට button එක ඔබන්න බැහැ.
- `bg-blue-600` පසුබිම නිල් කරනවා. `text-white` අකුරු සුදු කරනවා.

කලින් ඉගෙනගත් `p-4`, `rounded-lg` සහ `font-bold` එකම `className` එකට එකතු කරන්න. Save කරලා [local home page එකේ](http://localhost:3000/) paragraph එකට පහළින් සුදු අකුරු සහ වටකුරු කොන් සහිත නිල් button එකක් තියෙනවද බලන්න. මේ පියවරේදී button එක වම් පැත්තේ පෙනෙන්න පුළුවන්.

පළමු පරීක්ෂාවේදී `p-4` විතරයි අඩු වුණේ. ඒක එකතු කරන්න කලින් අකුරු සහ නිල් පසුබිමේ දාරය අතර ඉඩ බලන්න. ඊට පස්සේ `p-4` යොදලා වෙනස බලන්න. අකුරු ප්‍රමාණය එලෙසම තියෙද්දී පැති හතරේම ඇතුළත ඉඩ වැඩි වෙනවා.

`<p>` එකට යෙදූ `text-center` නිසා button එකත් මැදට එයිද? [Progress සටහන](../PROGRESS.md) බලන්න.

## පියවර 3 — Flexbox භාවිතයෙන් button එක මැදට ගනිමු

Button එකට `text-center` දුන්නාම එහි අකුරු මැදට එනවා. Button එකම මැදට ගන්න ඒක වටේ `<div>` එකක් දාලා එහි ඇති ඉඩ භාවිත කරමු. `<div>` කියන්නේ elements එකට තබාගන්න පුළුවන් සාමාන්‍ය container එකක්.

1. `app/page.tsx` එකේ `</p>` ට පසුව, `<button` ට පෙර `<div className="flex justify-center">` ලියන්න.
2. `</button>` ට පසුව, `</main>` ට පෙර `</div>` ලියන්න. දැනට තියෙන button එක එලෙසම තබන්න.
3. Ctrl+S ඔබලා [home page එක](http://localhost:3000/) බලන්න. Button එක paragraph එකට පහළින් තිරස් අතට මැදින් පෙනෙන්න ඕන.

`flex` මඟින් මේ div එකේ දරුවන් පෙළගස්වන්න Flexbox භාවිත කරනවා. මෙතැන පෙරනිමි දිශාව තිරස් නිසා `justify-center` Button එකේ වම් හා දකුණු පැතිවලට ඉතිරි ඉඩ සමානව බෙදනවා. Heading එක සහ paragraph එකත් එකම පේළියට ආවොත් `flex` යෙදුවේ `<main>` එකටද බලන්න.

## ප්‍රතිඵලය

ඔයාගේ `<div>` එකේ `flex justify-center` නිවැරදිව තිබුණා. ESLint සහ TypeScript සමත් වුණා. Edge screenshot එකේ පළල 1100 px. Button එකේ පළල 118 px. ඉතිරි ඉඩ දෙකට බෙදුවාම `(1100 - 118) / 2 = 491` px. Screenshot එකේ මැනලා බැලුවාම දෙපසම ඒ තරම් ඉඩ තිබුණා.

Button එක තවම අක්‍රියයි. මේ පාඩමේදී පරීක්ෂා කළේ එහි තිරස් පිහිටීමයි.

## පුහුණු ප්‍රශ්න

1. Button එකේ අකුරු මැදට ගන්න යොදන class එක මොකක්ද?
2. මේ layout එකේ Button එක දකුණට ගන්න නම් `<div>` එකේ `justify-center` වෙනුවට ලියන්නේ මොකක්ද?
