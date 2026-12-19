# Lesson 04 · Responsive Web Design

## පියවර 1 — Screen එකේ පළලට ගැළපෙන heading එකක්

Phone එකෙන් page එක බලන කෙනෙකුට නම කියවන්න පැත්තට scroll කරන්න වෙනවද බලමු. Edge එකේ අපේ page එක 320px සහ 390px පළලට පරීක්ෂා කළා. දෙකේම `LearnVision` වචනයේ අග කොටස කැපෙනවා.

![320px සහ 390px දෙකේම heading එක දකුණු පැත්තෙන් කැපෙන හැටි](04-before.png)

## එකම heading එකට ප්‍රමාණ දෙකක්

Browser එකේ page එක පෙන්වන ප්‍රදේශයට **viewport** කියනවා. පළල අනුව style එකක් මාරු වෙන සීමාව **breakpoint** එකක්. අපි එකම React component එක තියාගෙන Tailwind CSS වලින් font size එක වෙනස් කරමු.

`/` → `app/page.tsx` → `Home` → `<main>` → `<h1>`

දැනට `text-7xl` නිසා හැම පළලකටම එකම ලොකු අකුරු ලැබෙනවා. VS Code එකේ `<h1>` පේළිය හොයාගෙන එහි `text-7xl` වෙනුවට මේ classes දෙක විතරක් ලියන්න.

```text
text-3xl md:text-7xl
```

- `text-3xl` මුලින් යෙදෙන ප්‍රමාණයයි. සාමාන්‍ය settings සමඟ මෙය 30px.
- `md:` කියන්නේ මේ project එකේ පළල 48rem සිට ඉහළට. Browser එකේ මුල් font size එක 16px නම් ඒ සීමාව 768px.
- `md:text-7xl` නිසා ඒ සීමාවේ සිට අකුරු 72px වෙනවා. සීමාවට වඩා පළල වැඩි desktop එකටත් මේක අදාළයි.

අනිත් classes, paragraph එක සහ button එක එලෙසම තියන්න. මේ වෙනසට JavaScript ලියන්න අවශ්‍ය නැහැ.

## ඔයාම පරීක්ෂා කරමු

1. Ctrl+S ඔබන්න. Server එක වැඩ නම් [home page එක](http://localhost:3000/) විවෘත කරන්න. නතර වෙලා නම් `forntend` folder එකේ `npm.cmd run dev` මඟින් server එක පටන් ගන්න.
2. Edge හෝ Chrome එකේ F12 ඔබලා DevTools විවෘත කරන්න. Ctrl+Shift+M මඟින් device toolbar එක විවෘත කර **Responsive** තෝරන්න.
3. Width එක 320 සහ 390 ලෙස මාරු කරලා නම සම්පූර්ණයෙන් පෙනෙනවද, පහළ තිරස් scrollbar එක නැති වෙලාද බලන්න.
4. Width එක 767 සිට 768 දක්වා වෙනස් කරලා අකුරු ලොකු වෙනවද බලන්න. ඉන්පසු 1100 දී කලින් තිබුණු විශාල heading එක පෙනෙන්න ඕන.

අකුරු මාරු වෙන්නේ නැත්නම් `md:` සහ `text-7xl` අතර හිස්තැනක් දාලද, file එක save කළාද බලන්න.

## හිතලා බලන්න

සාමාන්‍ය settings යටතේ පළල 600px නම් භාවිත වෙන්නේ මොන font size එකද? 900px නම් මොකක්ද?

## ඔයා අත්හදා බැලූ breakpoints

ප්‍රශ්නයේ උදාහරණයේ 600px දී `text-3xl` කියන පිළිතුර හරි. ඔයා save කළ code එකේ මුල් class එක `sm:text-3xl`. සාමාන්‍ය settings වලදී ඒක පටන් ගන්නේ 640px සිටයි. ඒ නිසා 600px දී heading එකට ලැබෙන්නේ parent එකෙන් එන අකුරු ප්‍රමාණයයි.

![කුඩා පළල තුනේ නම පෙනෙන නමුත් paragraph එකට වඩා කුඩායි. 1100px දී නම විශාලයි.](04-breakpoints.png)

Project එකේ Tailwind theme එකේ නම් කළ ලොකුම font size එක `text-9xl`. `text-10xl` සහ `text-12xl` මෙහි සකසා නැහැ. ඒ නිසා 1100px දී `md:text-6xl` දිගටම යෙදෙනවා. ESLint සහ TypeScript දෙකම සමත් වුණත් Tailwind class නමකට CSS rule එකක් නැති බව ඒවා පෙන්වන්නේ නැහැ.

## අවසාන පරීක්ෂාව

ඔයාගේ `<h1>` එකට යෙදූ classes පහ දැන් නිවැරදියි.

```text
text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl
```

1100px දී `lg:` සීමාව පසු කරලා තියෙනවා. 1280px වෙත ළඟා වුණාම `xl:` පටන් ගන්නවා. ඒ නිසා 1100px දී `text-7xl` සහ 1400px දී `text-8xl` ලැබෙනවා.

Edge එකේ 320, 390, 600, 640, 768, 1100 සහ 1400px පළලවලදී නම කැපුණේ නැහැ. [Progress සටහන](../PROGRESS.md) යාවත්කාලීන කළා.

## පියවර 2 — Color contrast

අකුරු පසුබිමෙන් වෙන් වෙලා පෙනෙන්න එළිය සහ අඳුර අතර වෙනස උපකාරී වෙනවා. මේ වෙනසට **contrast** කියනවා. කොළ සහ කහ වෙනස් වර්ණ දෙකක් වුණත් මෙතැන ඒවායේ දීප්තිය ළඟයි. තද Indigo පාට අකුරු ලා Indigo පසුබිමක තියලා බලමු.

![වම් පැත්තේ දැනට ඇති පාට සහ දකුණු පැත්තේ යෝජිත Indigo පාට](04-contrast.png)

**අත්හදා බලන්න.** File Explorer එකෙන් [04-contrast.html](04-contrast.html) browser එකේ විවෘත කරන්න. පළමු උදාහරණය එලෙසම තියෙද්දී දෙවැන්නේ අකුරු සහ පසුබිම වෙන වෙනම මාරු කරන්න පුළුවන්. මේකෙන් Next.js app එක වෙනස් වෙන්නේ නැහැ.

**ඔයාගේ code එක.** `app/page.tsx` → `Home` → `<main>` → `<h1>` එකේ `className` තුළ classes දෙකක් මාරු කරන්න.

| දැනට | අලුත් class එක | බලපාන්නේ |
| --- | --- | --- |
| `text-green-600` | `text-indigo-900` | අකුරු පාට |
| `bg-yellow-600` | `bg-indigo-100` | පසුබිමේ පාට |

මේ Indigo පරාසයේ `900` තද පාටක්. `100` ලා පාටක්. `text-3xl` වගේ අකුරු ප්‍රමාණ පාලනය කරන classes තියාගන්න. පරණ පාට දෙක ඉවත් නොකර අලුත් පාට දෙකත් එකතු කළොත් එකම දේ පාලනය කරන classes දෙකක් ඉතිරි වෙනවා.

Ctrl+S ඔබලා [home page එක](http://localhost:3000/) බලන්න. Server එක නතර කරලා නම් `forntend` ඇතුළේ `npm.cmd run dev` මඟින් පටන් ගන්න. පළල වෙනස් කරද්දී පියවර 1 වගේම අකුරු ප්‍රමාණය වෙනස් වෙන්න ඕන. Heading එකේ පාට දෙකම එකම විදිහට තියෙන්න ඕන.

**හිතලා බලන්න.** `text-indigo-900` සහ `text-3xl` දෙකෙන් අකුරු ප්‍රමාණය වෙනස් කරන්නේ කොයි එකද?

ඔයා තෝරපු `text-indigo-600` උදාහරණයේ `text-indigo-900` ට වඩා ලා පාටක්. Server එකෙන් ලැබුණු CSS එකේ අකුරු `#4f39f6` සහ පසුබිම `#e0e7ff`. ඒ අගයන් අනුව contrast ratio එක ආසන්න වශයෙන් 5.25:1. Responsive font sizes පහත් එලෙසම තියෙනවා.

## පියවර 3 — Margin සහ Padding

Button එකේ නිල් පැහැති දාරය දිහා බලන්න. අකුරු සහ දාරය අතර ඇතුළත ඉඩ **Padding**. Element එකක දාරයෙන් පිටත ඉඩ **Margin**.

අපි Button එකේ ප්‍රමාණය එලෙසම තියාගෙන paragraph එක සහ Button එක අතර පරතරය වැඩි කරමු. `app/page.tsx` එකේ Button එක වටේ තියෙන `<div>` එකේ ආරම්භක tag එක විතරක් මේ විදිහට වෙනස් කරන්න.

```tsx
<div className="flex justify-center mt-6">
```

`mt` කියන්නේ `margin-top`. මේ project එකේ `mt-6` නිසා div එකට ඉහළින් 1.5rem (සාමාන්‍යයෙන් 24px) එකතු වෙනවා. Button එකේ `p-4` වෙනස් කරන්න එපා.

Ctrl+S ඔබලා [home page එක](http://localhost:3000/) බලන්න. Button එක මැදින්ම ටිකක් පහළට යන්න ඕන. නිල් කොටසේ ප්‍රමාණය එලෙසම තියෙන්න ඕන. ඉඩ වෙනස් වුණේ කොතැනද බලන්න. අකුරු වටේ නිල් පාට ඉඩ වැඩි කරන්න ඕන නම් වෙනස් කරන්නේ මොන class එකද?

## පියවර 4 — Hover සහ Transition

Mouse pointer එක button එක උඩට ගෙනා විට ඇති තත්ත්වයට **hover** කියනවා. එක් පෙනුමකින් තවත් පෙනුමකට ටිකෙන් ටික මාරු වීමට **transition** කියනවා. මේ දෙකේ වෙනස බලන්න එකම button එක දෙවරක් පරීක්ෂා කරමු.

`app/page.tsx` → `Home` → `main` → `div` → `button`

1. Button එකේ `className` ඇතුළේ `px-8` පසුව හිස්තැනක් තියලා `hover:bg-blue-700` ලියන්න. `bg-blue-600` තියාගන්න. Ctrl+S ඔබලා [home page එකේ](http://localhost:3000/) button එක උඩට mouse එක ගෙන එන්න. නිල් පාට එකවර තද වෙන්න ඕන.
2. දැන් ඒ `className` එකටම පහත classes තුනත් එකතු කරලා නැවත බලන්න.

```text
motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-300
```

- `hover:scale-105` නිසා button එක මුල් ප්‍රමාණයෙන් 105%ක්, ඒ කියන්නේ 5%ක් විශාලව පෙනෙනවා. අසල තියෙන paragraph එක වෙනස් වෙන්නේ නැහැ.
- `transition` නිසා පාට සහ ප්‍රමාණය ක්‍රමයෙන් වෙනස් වෙනවා. Mouse එක ඉවත් කළාමත් ආපසු ක්‍රමයෙන් මාරු වෙනවා.
- `duration-300` නිසා වෙනසට මිලි තත්පර 300ක් හෙවත් තත්පර 0.3ක් ගත වෙනවා.
- `motion-safe:` යෙදූ කොටස් ක්‍රියාත්මක වෙන්නේ පරිශීලකයා චලනය අඩු කරන්න තෝරාගෙන නැති විටයි. චලනය අඩු කරලා නම් පාට විතරක් එකවර වෙනස් වෙනවා.

**පරීක්ෂාව.** Mouse එක උඩට ගෙනැවිත් ආයෙත් ඉවත් කරන්න. Click කරන්න අවශ්‍ය නැහැ. Touch screen එකක hover නොපෙනෙන්න පුළුවන්. Classes වටේ හිස්තැන් තිබුණත් `hover:` සහ `bg-blue-700` අතර හිස්තැනක් තියන්න එපා.

මේ පෙනුම පුහුණුව සඳහා පමණයි. Button එකට තවම ක්‍රියාවක් සම්බන්ධ කරලා නැති නිසා `disabled` තියාගන්න. සැබෑ භාවිතයට සකස් කරන විට අක්‍රිය button එකක් ක්‍රියාකාරී වගේ පෙනීම වළක්වන්න hover වෙනස්කම් `enabled:hover:` මඟින් සීමා කරමු.

**හිතලා බලන්න.** `motion-safe:duration-300` වෙනුවට `motion-safe:duration-700` ලිව්වොත් වෙනස ඉක්මන් වෙයිද, හෙමින් වෙයිද?

### Mouse එක උඩට ගෙනාවත් පාට මාරු වෙන්නේ නැත්නම්

ඔයාගේ `hover:bg-blue-800` class එක වලංගුයි. Tailwind හදපු CSS එකේ මේ rule එක ක්‍රියාත්මක වෙන්නේ `@media (hover: hover)` කොන්දේසිය සපුරන විටයි. ඒ කියන්නේ browser එකට අනුව ප්‍රධාන input එකෙන් hover කරන්න පුළුවන් වෙන්න ඕන.

1. කලින් පාඩමේ phone preview එක තවම පේනවා නම් DevTools එක ඇතුළේ Ctrl+Shift+M ඔබලා ඒක වහන්න.
2. Mouse pointer එක button එකෙන් ඉවතට ගෙන ගිහින් නැවත උඩට ගේන්න. Edge පරීක්ෂාවේදී `disabled` තිබුණත් සාමාන්‍ය mouse එකෙන් නිල් පාට තද වුණා. Touch simulation එකේදී පාට එලෙසම තිබුණා.
3. තවම වෙනසක් නැත්නම් DevTools Console එකේ `matchMedia('(hover: hover)').matches` ලියලා Enter ඔබන්න. එයින් browser එකේ hover කොන්දේසිය පරීක්ෂා කරනවා. `false` ලැබුණොත් මේ CSS rule එක ක්‍රියාත්මක වෙන්නේ නැහැ.

පාට එකවර වෙනස් වෙනවා නම් hover වැඩ කරනවා. විශාල වීම සහ ක්‍රමයෙන් මාරු වීම බලන්න ඉහත `motion-safe:` classes තුනත් එකතු කරන්න.
