# Lesson 02 — React component එකක heading එක වෙනස් කරමු

## අද අරමුණ

Home page එකේ ප්‍රධාන මාතෘකාව නිල් පාට කරන්න. එක පේළියක් වෙනස් කරලා browser එකේ වෙනස බලද්දී React සහ Tailwind CSS කරන වැඩ වෙන් කරලා තේරුම් ගන්න පුළුවන්.

`Browser → / → app/layout.tsx → app/page.tsx → Home → h1`

Next.js එකේ `/` ඉල්ලුවාම `app/page.tsx` එකේ ප්‍රධාන React component එක පොදු layout එක ඇතුළේ පෙන්වනවා. Component එක කියන්නේ මෙතැනදී UI කොටසක් ලබාදෙන function එකක්. HTML වගේ පෙනෙන කොටසට JSX කියනවා.

## ඔයා ලියපු කොටස

```tsx
export default function Home() {
  return (
    <h1 className="text-7xl font-bold text-blue-600">Learn Vision AI</h1>
  );
}
```

- `export default` නිසා මේ file එකේ ප්‍රධාන component එක ලෙස `Home` භාවිත කරන්න පුළුවන්.
- `return` මඟින් පෙන්විය යුතු JSX ලබාදෙනවා. දැන් එහි තියෙන්නේ heading එකක් විතරයි. කලින් තිබුණු logo සහ links ඉවත් වෙලා.
- `<h1>` සහ `</h1>` අතර තියෙන්නේ ප්‍රධාන මාතෘකාව. `className` ඇතුළේ හිස්තැන්වලින් CSS classes වෙන් කරනවා.
- `text-7xl` අකුරු විශාල කරනවා. `font-bold` අකුරු තද කරනවා. `text-blue-600` අකුරු නිල් පාට කරනවා.

## Run කරලා බලමු

VS Code එකේ Ctrl+S ඔබන්න. Server එක දැනටමත් වැඩ නම් [home page එක](http://localhost:3000/) බලන්න. Server එක නතර කරලා නම් `forntend` ඇතුළේ `npm.cmd run dev` මඟින් පටන් ගන්න. ලොකු නිල් පැහැති heading එකක් පෙනෙන්න ඕන.

## Test සහ debugging

වෙනත් Terminal එකක `forntend` ඇතුළේ පහත commands භාවිත කරන්න. පළමුවැන්නෙන් වෙනස් කළ පේළි බලනවා. දෙවැන්නෙන් ESLint වැරදි සහ warnings සොයනවා. තුන්වැන්නෙන් output files ලියන්නේ නැතුව TypeScript types පරීක්ෂා කරනවා.

```powershell
git diff HEAD -- app/page.tsx
npm.cmd run lint
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
```

පළමු පරීක්ෂාවේදී server එක HTTP 200 ලබා දුන්නා. HTML එකේ `Learn Vision AI` heading එකක් සහ CSS එකේ classes තුනම තිබුණා. නිල් පාට `#155dfc`. TypeScript pass වුණා. ESLint errors 0 සහ warning 1 ලැබුණා.

`1:8 'Image' is defined but never used` කියන්නේ පළමු පේළියේ අටවැනි අකුරෙන් පටන් ගන්න `Image` නම ගෙන්වා තිබුණත් භාවිත කරලා නැහැ කියන එක. `<Image />` ඉවත් කළ විට එයට අදාළ import එක ස්වයංක්‍රීයව මැකෙන්නේ නැහැ.

## ඔයාගේ අභ්‍යාසය

1. `app/page.tsx` පළමු පේළියේ `import Image from "next/image";` ඉවත් කරන්න.
2. Project එකේ නමට ගැළපෙන්න `Learn Vision AI` වෙනුවට `LearnVision AI` ලියන්න. `text-7xl` තියාගන්න පුළුවන්.
3. Save කරලා browser එක බලන්න. නැවත lint run කරලා warning එක ඉවත් වෙලාද බලන්න.

## දෙවැනි අභ්‍යාසය — අකුරු පාට සහ පසුබිම

ඔයා `Image` import එක ඉවත් කළා. නැවත පරීක්ෂා කළ විට ESLint සහ TypeScript දෙකෙන්ම errors හෝ warnings ආවේ නැහැ.

`className` කියන්නේ React element එකකට CSS classes ලබාදෙන තැන. මේ heading එකේ `text-green-600` අකුරු කොළ කරනවා. `bg-green-100` පසුබිම ලා කොළ කරනවා. අකුරුවල පාට එහෙමම තියාගෙන පසුබිම කහ කරන්න `bg-green-100` වෙනුවට `bg-yellow-400` ලියන්න.

`text-7xl`, `font-bold` සහ `text-center` හරියටම යොදලා තියෙනවා. ඔයා එකතු කළ `p-4` අකුරු වටේ ඇතුළතින් ඉඩ තබනවා. `rounded-lg` පසුබිමේ කොන් වටකුරු කරනවා. මේ දෙකත් තියාගන්න පුළුවන්.

## අවසාන අභ්‍යාසය — Padding සහ වටකුරු කොන්

ඔයා අවසාන වෙනස්කම් තුනම නිවැරදිව කළා.

- `p-4` වෙනුවට `p-10` යෙදුවාම අකුරු වටේ ඇතුළත ඉඩ පැති හතරේම `1rem` සිට `2.5rem` දක්වා වැඩි වෙනවා. අකුරු ප්‍රමාණය තීරණය කරන්නේ තවමත් `text-7xl`.
- `rounded-lg` වෙනුවට `rounded-full` යෙදුවාම පළල වැඩි heading එකේ දෙකෙළවර අර්ධ වෘත්තාකාර වෙනවා.
- `bg-yellow-400` පසුබිම කහ කරනවා. `text-green-600` නිසා අකුරු කොළ පාටින්ම තියෙනවා.

Local server එකෙන් HTML සහ අදාළ CSS rules හතම ලැබුණා. ESLint සහ TypeScript පරීක්ෂණ සමත් වුණා. Project නමට ගැළපෙන්න heading එකේ `Learn` සහ `Vision` අතර හිස්තැන විතරක් ඉවත් කරන්න.

## ආපසු හිතලා බලමු

- අකුරු ප්‍රමාණය ඒ විදිහටම තියාගෙන පාට වෙනස් කරන්න ඕන නම් මාරු කරන්නේ මොන class එකද?
- පරණ page එකේ `Image` import එක අවශ්‍ය වුණේ ඇයි?

[Progress සටහන](../PROGRESS.md) බලන්න. වෙනස්කම නැවත පරීක්ෂා කරලා ඔයා අනුමත කරන තුරු මෙතැනින් නවතිමු.
