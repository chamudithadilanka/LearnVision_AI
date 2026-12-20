# Lesson 07 · React State

## පියවර 1 — Menu button එකකින් links පෙන්වමු, සඟවමු

කුඩා screen එකේ Navbar එකට ඉඩ අඩුයි. මුලින් නම සහ Menu button එක පෙන්වමු. Button එක එබුවාම Home, About සහ Sign In පෙන්වමු. නැවත එබුවාම ඒවා සඟවමු. 640px සිට සාමාන්‍ය settings යටතේ links දිගටම පෙන්වමු.

`app/layout.tsx` → `components/layout/Navbar.tsx` → Menu button සහ links තියෙන div එක

කලින් පාඩමේ `title` වගේ **props** ලැබුණේ parent එකෙන්. Menu එක විවෘතද කියලා මතක තියාගන්නේ Navbar එකමයි. Component එක නැවත පෙන්වද්දීත් React මතක තබාගන්නා මේ අගයට **state** කියනවා.

| අවස්ථාව | `isMenuOpen` | කුඩා screen එකේ button එක | Links |
| --- | --- | --- | --- |
| මුලින් | `false` | Menu | සැඟවී ඇත |
| පළමු click එක | `true` | Close | පෙනෙනවා |
| දෙවැනි click එක | `false` | Menu | සැඟවී ඇත |

## වෙනස් කරන්නේ Navbar.tsx විතරයි

**1.** `frontend/components/layout/Navbar.tsx` එකේ පළමු `import Link` පේළිය වෙනුවට මේ පේළි ලියන්න.

```tsx
"use client";

import Link from "next/link";
import { useState } from "react";
```

Browser එකේ clicks වලට ප්‍රතිචාර දක්වන්න මේ component එක Client Component එකක් කරමු. `"use client"` සියලුම imports වලට ඉහළින් තියෙන්න ඕන. `useState` කියන්නේ අගයක් මතක තබාගෙන ඒක වෙනස් කරන්න React ලබාදෙන Hook එකක්.

**2.** `Navbar` function එක ඇතුළේ `const menuItems` පේළියට ඉහළින් මේක ලියන්න.

```tsx
const [isMenuOpen, setIsMenuOpen] = useState(false);
```

- `false` ආරම්භක අගයයි. `true` සහ `false` අගයන් දෙකට Boolean values කියනවා.
- `isMenuOpen` දැනට තියෙන අගයයි.
- `setIsMenuOpen` මඟින් අලුත් අගය ලබා දුන්නාම React එකෙන් අලුත් අගයට ගැළපෙන විදිහට UI එක නැවත පෙන්වනවා.

**3.** `<span className="font-bold">{title}</span>` එකට පහළින් සහ links තියෙන `<div>` එකට ඉහළින් මේ button එක එකතු කරන්න.

```tsx
<button
  type="button"
  className="rounded-lg px-3 py-2 sm:hidden"
  aria-expanded={isMenuOpen}
  aria-controls="navbar-links"
  onClick={() => setIsMenuOpen(open => !open)}
>
  {isMenuOpen ? "Close" : "Menu"}
</button>
```

- `sm:hidden` නිසා ලොකු screen එකේ මේ button එක සැඟවෙනවා.
- `aria-expanded` මඟින් links විවෘතද කියලා screen reader එකට කියනවා. `aria-controls` එකේ අගය ඊළඟ div එකේ `id` එකට ගැළපෙන්න ඕන.
- `onClick` වලට දීපු arrow function එක click කළාම ක්‍රියාත්මක වෙනවා. `open` කියන්නේ පෙර state එක. `!` මඟින් `false` නම් `true` කරනවා. `true` නම් `false` කරනවා.
- `condition ? A : B` කියන්නේ **ternary operator** එක. කොන්දේසිය හරි නම් A, නැත්නම් B. මෙතැන විවෘත නම් Close, නැත්නම් Menu.

**4.** දැනට `{menuItems.map(...)}` ට ඉහළින් තියෙන `<div className="pt-5 px-3 sm:px-10 flex gap-5 pb-10 items-center">` ආරම්භක tag එක විතරක් මාරු කරන්න.

```tsx
<div
  id="navbar-links"
  className={`${isMenuOpen ? "flex" : "hidden"} flex-col items-center gap-4 sm:flex sm:flex-row`}
>
```

මේ පේළියේ class නම් එකට එකතු කරන්න backticks භාවිත කරනවා. `${...}` ඇතුළේ තියෙන කොටසෙන් කුඩා screen එකේ `flex` හෝ `hidden` තෝරනවා. `sm:flex sm:flex-row` නිසා ලොකු තිරවල links තිරස්ව පෙනෙනවා. කලින් තියෙන `map()`, Sign In button එක සහ අවසන් `</div>` එලෙසම තබන්න.

## පරීක්ෂා කරමු

Ctrl+S ඔබන්න. Server එක නතර වෙලා නම් පළමු command එකෙන් දැන් තියෙන `frontend` folder එකට යන්න. දෙවැන්නෙන් development server එක පටන් ගන්න.

```powershell
Set-Location 'D:\my_projects\video_teacher\frontend'
npm.cmd run dev
```

1. [Home page එක](http://localhost:3000/) විවෘත කරන්න. F12 සහ Ctrl+Shift+M මඟින් Responsive mode වෙත යන්න.
2. 390px දී page එක reload කරලා Menu → Close → Menu බලන්න. Links විවෘතව තියෙන විට පමණක් පෙනෙන්න ඕන.
3. 900px දී Menu button එක සැඟවී links පෙනෙන්න ඕන. කුඩා screen එකට ආපහු ගිහින් Tab මඟින් Menu වෙත ගොස් Enter ඔබන්න.

**Error එකක් ආවොත්** `useState` ගැන Client Component error එකක් නම් මුල් පේළිය බලන්න. 390px දී links දිගටම පෙනේ නම් පරණ div එකේ ස්ථිර `flex` class එක ඉතිරි වෙලාද බලන්න. 900px දී Menu button එක නොපෙනීම හරි.

**අභ්‍යාසය** — Button එක තුන්වරක් එබුවාම state එක මොකක් වෙයිද කියලා මුලින් හිතන්න. ඊට පස්සේ 390px දී ඒක පරීක්ෂා කරන්න. ඒ වෙලාවේ button එකේ පෙනෙන වචනය මොකක්ද?

## පළමු browser පරීක්ෂාව — Menu එකම සැඟවුණේ ඇයි?

390px දී පිටත div එකේ `hidden` නිසා ඒක ඇතුළේ තිබුණු button එකත් සැඟවුණා. 900px දී `sm:flex` ක්‍රියාත්මකයි. නමුත් `xl:hidden` පටන් ගන්නේ 1280px සිට නිසා 900px දී button එකත් පෙනුණා. Button එක click කළාම නම මාරු වුණු නිසා state එක වැඩ කරන බව තහවුරු වුණා.

1. `return (` පසුව ඇති පළමු div එකේ opening tag එක සම්පූර්ණයෙන්ම `<div className="px-3 pt-5 pb-10">` කරන්න. ඒකේ `id` එකත් ඉවත් කරන්න.
2. Menu button එකේ `xl:hidden` වෙනුවට `sm:hidden` යොදන්න.
3. `menuItems.map` ට කෙළින්ම ඉහළින් තියෙන div එකේ opening tag එකට විතරක් ඉහත පියවර 4 හි `id` සහ `className` යොදන්න.

## නිවැරදි කළ පසු

Parent එකට `hidden` දැම්මම ඒක ඇතුළේ තියෙන හැම element එකක්ම සැඟවෙනවා. ඔයාගේ Menu button එක දැන් `#navbar-links` div එකෙන් පිටත තියෙන නිසා links සැඟවුණත් කුඩා තිරයේ Menu button එක පෙනෙනවා. පිටත div එකේ padding ඔයාට කැමති විදිහට තියාගන්න පුළුවන්.

390px දී ඔයාගේ code එක Edge එකෙන් පරීක්ෂා කළා.

| ක්‍රියාව | `aria-expanded` | Button එක | Home, About සහ Sign In |
| --- | --- | --- | --- |
| Page එක විවෘත කළා | `false` | Menu | සැඟවුණා |
| Menu click කළා | `true` | Close | පෙනුණා |
| Close click කළා | `false` | Menu | සැඟවුණා |
| Button එකට focus කරලා Enter එබුවා | `true` | Close | පෙනුණා |

900px දී `sm:flex` නිසා menu එකේ state එක `false` වුණත් links පෙනුණා. `sm:hidden` නිසා Menu button එක සැඟවුණා. [Progress සටහන](../PROGRESS.md) බලන්න.

## පියවර 2 — Link එකක් click කළාම menu එක වසමු

`frontend/app/layout.tsx` එකේ Navbar එක Home සහ About දෙකටම පොදුයි. පිටුව මාරු වුණත් menu එක විවෘතව තියෙන්න පුළුවන්. කුඩා තිරයේ අලුත් පිටුවට ඉඩ දෙන්න link එක click කළ විට menu එක වසමු.

`frontend/components/layout/Navbar.tsx` එකේ `menuItems.map()` ඇතුළේ `<Link>` එක සොයන්න. `href={items.href}` සහ `className` අතර මේ පේළිය විතරක් ලියන්න.

```tsx
onClick={() => setIsMenuOpen(false)}
```

- `onClick` මඟින් click කළ විට ක්‍රියාත්මක විය යුතු function එක React වෙත ලබා දෙනවා.
- `() =>` නිසා function එක click කරන තුරු බලා ඉන්නවා. `onClick={setIsMenuOpen(false)}` ලිව්වොත් page එක render වෙන වෙලාවෙම state එක වෙනස් කරන්න උත්සාහ කරනවා.
- `setIsMenuOpen(false)` මඟින් menu එක වසනවා. Menu button එකේ `(open) => !open` එලෙසම තබන්න. ඒ button එකට විවෘත කිරීම සහ වැසීම දෙකම අවශ්‍යයි.

Ctrl+S ඔබලා 390px දී [Home](http://localhost:3000/) → Menu → About උත්සාහ කරන්න. About පිටුවේ Menu button එක පෙනෙන්නත් links සැඟවෙන්නත් ඕන. දැන් Menu → Home උත්සාහ කරන්න. 900px දී links දිගටම පෙනෙන එක සාමාන්‍යයි.

**අභ්‍යාසය** — Home පිටුවේ ඉඳගෙන Menu → Home click කරන්න. URL එක වෙනස් නොවුණත් menu එක වැසෙනවද බලන්න.

**මතක් කරමු** — `false` දුන්නාම menu එකට මොකද වෙන්නේ? එකම `onClick` පේළිය Home සහ About දෙකටම ලැබෙන්නේ කොහොමද?

**පියවර 2 ප්‍රතිඵල** — `setIsMenuOpen(false)` නිසා menu එක වැසෙනවා. `map()` එක හැම item එකකටම එකම JSX එකෙන් `<Link>` එකක් හදන නිසා Home සහ About දෙකටම `onClick` ලැබෙනවා.

390px දී Edge එකෙන් Home → About සහ About → Home යන අවස්ථා දෙකේම පිටුව මාරු වෙලා menu එක වැසුණා. Home පිටුවේ නැවත Home click කළාමත් URL එක වෙනස් නොවී menu එක වැසුණා. ඒ නිසා menu එක වහන්න පිටුව මාරු වෙන්න අවශ්‍ය නැහැ.
