# Lesson 08 · Active Navigation

## පියවර 1 — දැන් ඉන්න පිටුව Navbar එකෙන් පෙන්වමු

දැන් ඉන්න පිටුවට අදාළ link එක කොළ පාට කරලා යටින් ඉරක් දාමු. පාට හඳුනාගන්න අපහසු කෙනෙකුට වුණත් ඒ ඉරෙන් අදාළ link එක හඳුනාගන්න පුළුවන්.

`frontend/app/layout.tsx` → `frontend/components/layout/Navbar.tsx` → `menuItems.map()` → `<Link>`

**pathname** කියන්නේ URL එකේ පිටුවට අදාළ කොටස. Next.js වල `usePathname()` Hook එකෙන් ඒ අගය කියවන්න පුළුවන්. පිටුව මාරු වුණාම Navbar එකට අලුත් අගය ලැබෙන නිසා වෙනම `useState` එකක් අවශ්‍ය නැහැ.

| Browser එකේ ලිපිනය | `pathname` | Active link එක |
| --- | --- | --- |
| `http://localhost:3000/` | `/` | Home |
| `http://localhost:3000/about` | `/about` | About |
| `http://localhost:3000/about?tab=1` | `/about` | About |

## ඔයා ලියන code එක

**1.** `Navbar.tsx` එකේ `"use client";` මුල් පේළියේම තියාගන්න. අනෙක් imports එක්ක මේ පේළිය එකතු කරන්න.

```tsx
import { usePathname } from "next/navigation";
```

**2.** `Navbar` function එක ඇතුළේ `useState(false)` තියෙන පේළියට යටින් මේක ලියන්න. Hook එක `map()` එකට කලින් එක වරක් කැඳවන්න.

```tsx
const pathname = usePathname();
```

**3.** `menuItems.map()` ඇතුළේ `<Link>` එකේ පරණ `className` පේළිය වෙනුවට මේ පේළි දාන්න. `key`, `href` සහ menu එක වහන `onClick` තියාගන්න.

```tsx
aria-current={pathname === items.href ? "page" : undefined}
className={`${pathname === items.href ? "text-green-400 underline" : "hover:text-indigo-300"} motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-200`}
```

- `items.href` කියන්නේ දැන් `map()` එක හදන link එකේ ගමනාන්තය.
- `pathname === items.href` මඟින් මේ දෙක සමානද බලනවා. About පිටුවේදී Home සඳහා `"/about" === "/"` අසත්‍යයි. About සඳහා `"/about" === "/about"` සත්‍යයි.
- `condition ? A : B` කියන්නේ condition එක සත්‍ය නම් A, අසත්‍ය නම් B තෝරන්න කියන එකයි.
- `aria-current="page"` මඟින් screen reader එකට දැන් ඉන්න පිටුව දැනුම් දෙනවා. `undefined` ලැබුණොත් React ඒ attribute එක HTML එකට එකතු කරන්නේ නැහැ.
- සමාන නම් `text-green-400 underline` ලැබෙනවා. අනෙක් link එකට `hover:text-indigo-300` ලැබෙනවා. මුලින් තිබුණු `motion-safe:` classes දෙකටම ලැබෙනවා.

## පරීක්ෂා කරමු

Ctrl+S ඔබන්න. Server එක දැනටමත් වැඩ නම් [Home](http://localhost:3000/) විවෘත කරන්න. Server එක නතර වෙලා නම් පළමු command එකෙන් Next.js folder එකට ගිහින් දෙවැනි command එකෙන් development server එක පටන් ගන්න.

```powershell
Set-Location 'D:\my_projects\video_teacher\frontend'
npm.cmd run dev
```

1. 900px දී Home විතරක් කොළ පාටින් යටින් ඉරක් එක්ක පෙනෙන්න ඕන.
2. About click කළාම ඒ පෙනුම About වෙත මාරු වෙන්න ඕන.
3. 390px දී Menu → Home click කරන්න. Menu එක වැහුණාට පස්සේ නැවත විවෘත කරලා active link එක බලන්න.

**වැරදුණොත්** — `pathname is not defined` නම් පියවර 2 බලන්න. `items is not defined` නම් `items` තියෙන පේළි `map()` ඇතුළේද බලන්න. `className` එකේ `${...}` වැඩ කරන්න පිටතින් backticks අවශ්‍යයි.

**අභ්‍යාසය** — About පිටුවේදී browser එකේ Back ඔබන්න කලින් ඊළඟට කොළ පාට වෙන්නේ මොන link එකද අනුමාන කරන්න. ඉන්පසු Back ඔබලා බලන්න.

**මතක් කරමු** — `/about` පිටුවේදී `usePathname()` දෙන්නේ මොන අගයද? එතැනදී Home link එකේ `pathname === items.href` ප්‍රතිඵලය මොකක්ද?

උදාහරණයේ පරීක්ෂණ සහ ඉතිරි වැඩ [Progress සටහනේ](../PROGRESS.md) තියෙනවා.

## පාට වෙනස් නොවුණු හේතුව

Home සහ About මාරු කරද්දී `aria-current="page"` හරි link එකට මාරු වුණා. ඒ නිසා `pathname` හරියට ලැබෙන බව තහවුරු වුණා. Edge එකේ Inspect කළාම `class` ඇතුළේ සම්පූර්ණ `${pathname === items.href ...}` කොටසම පෙනුණා. එහෙම වුණේ පිටතින් single quotes දාලා තිබුණු නිසයි.

```tsx
const color = "text-green-800";
'${color}'  // literal text: ${color}
`${color}`  // evaluated value: text-green-800
```

`id="navbar-links"` තියෙන div එකේ වගේම Link එකේ `className` වටේ backticks යොදලා ඔයා මේක නිවැරදි කළා. ඇතුළේ class නම් වටේ double quotes තියෙනවා.

## ඔයාගේ code එකේ ප්‍රතිඵල

ඔයා active link එකට තෝරාගත්තේ `text-green-300`. ඒකෙන් ලා කොළ පාට ලැබෙනවා. උදාහරණයේ වගේ යටින් ඉරකුත් අවශ්‍ය නම් ඒ string එක `"text-green-300 underline"` කරන්න පුළුවන්.

Edge එකේ 900px දී Home → About → Back යන විට හරි link එකට විතරක් කොළ පාට සහ `aria-current="page"` ලැබුණා. 390px දී link එකක් click කළාම menu එක වැසුණා. නැවත ඇරියම දැන් ඉන්න පිටුවේ link එක කොළ පාටින් පෙනුණා.

## පියවර 1 අවසාන ප්‍රශ්න — 3/3

1. **B** — About පිටුවේදී `usePathname()` ලබාදෙන්නේ `"/about"`.
2. **B** — `"/about" === "/"` අගය `false`. ඒ නිසා About පිටුවේදී Home link එකට කොළ පාට ලැබෙන්නේ නැහැ.
3. **C** — Backticks අතර ලියන template literal එකක `${...}` ඇතුළේ expression එකේ ප්‍රතිඵලය string එකට එකතු වෙනවා.
