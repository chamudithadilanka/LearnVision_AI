# Lesson 05 · වෙනම React component එකක් හදමු

## පියවර 1 — Navbar එක පෙන්වමු

Page එකක ඉහළින් වෙනත් පිටුවලට යන්න links තියෙන කොටසට navigation bar හෙවත් Navbar කියනවා. එකම Navbar එක පිටු කිහිපයක පෙන්වන්න අපි ඒක වෙනම file එකක ලියලා පොදු layout එකට එකතු කරමු. පසුව එහි නම වෙනස් කරන්න ඕන වුණොත් එක තැනක් වෙනස් කළාම ඇති.

ඔයා දැනටමත් `app/page.tsx` එකේ `Home` කියන React component එක ලියලා තියෙනවා. ඒ විදිහටම `Navbar` කියන function එක ලියමු. React component එකක නම ලොකු අකුරකින් පටන් ගන්නවා.

```text
forntend/
├── components/
│   └── layout/
│       └── Navbar.tsx    ← අලුත් component එක
└── app/
    ├── layout.tsx        ← Navbar එක මෙතැන භාවිත කරමු
    └── page.tsx          ← දැනට තියෙන Hero Section එක
```

## 1. Navbar එක ලියන්න

VS Code Explorer එකේ `forntend` මත right-click කර **New File** තෝරන්න. නමට `components/layout/Navbar.tsx` ලියන්න. `components` සහ `app` එකම මට්ටමේ තියෙන්න ඕන.

```tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav aria-label="Main" className="flex items-center bg-indigo-950 px-6 py-4 text-white">
      <span className="font-bold">LearnVision AI</span>
      <Link href="/">Home</Link>
    </nav>
  );
}
```

- `import Link` මඟින් Next.js එකේ පිටු අතර ගමන් කරන්න භාවිත කරන component එක ගන්නවා.
- `export default` නිසා වෙන file එකකින් මේ file එකේ ප්‍රධාන component එක import කරන්න පුළුවන්.
- `return` මඟින් Navbar එකේ JSX ලබාදෙනවා.
- `<nav>` මඟින් මේ කොටස navigation සඳහා බව දක්වනවා. `aria-label="Main"` screen reader එකට මේ navigation කොටසට නමක් දෙනවා.
- `flex` නම සහ link එක පේළියට තබනවා. `items-center` ඒවා උස අතට මැදට ගන්නවා.
- `<span>` ඇතුළේ නම තියෙනවා. `<Link href="/">` එකේ `/` කියන්නේ Home page එකේ ලිපිනය. ඔයා දැනටමත් Home page එකේ නම් link එක click කළාම පෙනුම වෙනස් නොවෙන්න පුළුවන්.

## 2. පොදු layout එකට සම්බන්ධ කරන්න

`app/layout.tsx` එකේ අනෙක් imports ළඟ මේ පේළිය එකතු කරන්න.

```tsx
import Navbar from "@/components/layout/Navbar";
```

මේ project එකේ `tsconfig.json` එකෙන් `@/` කියන කෙටි පාර `forntend/` වෙත යොමු කරලා තියෙනවා. Import එකෙන් component එක මේ file එකේ භාවිත කරන්න පුළුවන් වෙනවා. Screen එකේ පෙන්වන්න `<Navbar />` ලියන්නත් ඕන.

දැනට තියෙන `<body>... </body>` කොටස විතරක් මෙහෙම වෙනස් කරන්න.

```tsx
<body className="min-h-full flex flex-col">
  <Navbar />
  {children}
</body>
```

`{children}` කියන්නේ මේ layout එක තුළ Next.js පෙන්වන පිටුව. `/` වෙත ගියාම ඒ තැනට `Home` component එක ලැබෙනවා. ඒක මැකුවොත් Hero Section එක පේන්නේ නැහැ.

## 3. ඔයාගේ අභ්‍යාසය

මුලින් files දෙකම Ctrl+S මඟින් save කරලා [home page එක](http://localhost:3000/) බලන්න. Server එක නතර වෙලා නම් `forntend` තුළ `npm.cmd run dev` මඟින් පටන් ගන්න. මුලදී නම සහ Home link එක එක ළඟ පෙනෙනවා.

දැන් `Navbar.tsx` එකේ `<nav>` එකේ `className` ඇතුළට `justify-between` එකතු කරන්න. මේ class එකෙන් පළමු සහ අවසන් child අතර ඉතිරි ඉඩ බෙදනවා. Save කළාම තද Indigo පසුබිමේ නම වම් පැත්තටත් Home link එක දකුණු පැත්තටත් යන්න ඕන. පහළින් පරණ Hero Section එක තියෙන්න ඕන. Tab ඔබලා Home link එකට keyboard focus ලැබෙනවද බලන්න.

## වැරදුණොත්

- `Module not found` නම් `components` folder එක `app` ඇතුළේද බලන්න. File නමේ `Navbar` සහ import එකේ `Navbar` ලොකු කුඩා අකුරු ඇතුළුව ගැළපෙන්න ඕන.
- Navbar එක නොපෙනේ නම් import එකට අමතරව `<Navbar />` ලිව්වද බලන්න.
- Navbar එක දෙපාරක් පෙනේ නම් `app/page.tsx` එකෙත් `<Navbar />` දාලද බලන්න. මේ පියවරේදී එක වරක් `app/layout.tsx` එකට දැම්මාම ඇති.

## හිතලා බලන්න

1. `import Navbar` පේළිය විතරක් ලිව්වොත් Navbar එක පෙනෙයිද?
2. `{children}` ඉවත් කළොත් Home page එකේ මොන කොටස අතුරුදහන් වෙයිද?

## අභ්‍යාසයේ ප්‍රතිඵල

ඔයාගේ code එකේ `export default` නිසා `Navbar` එක වෙනත් file එකකින් import කරන්න පුළුවන්. `app/layout.tsx` එකේ `<Navbar />` ලියපු තැන ඒක පෙනෙනවා. ඔයා එකතු කළ `hover:text-indigo-300` නිසා mouse එක Home link එක උඩට ගෙනාවම එහි පාට වෙනස් වෙනවා.

Edge එකේ 320px, 390px සහ 1200px පළල තුනේම Navbar එක වරක් පමණක් පෙනුණා. 1200px දී hover සහ Tab focus දෙකම පරීක්ෂා කළා. ESLint සහ TypeScript සමත් වුණා. [Progress සටහන](../PROGRESS.md) යාවත්කාලීන කළා.

## පියවර 2 — React Props

Navbar එකේ නම වෙනස් කරන්න ඕන වුණාම නම පෙන්වන component එක වෙනස් නොකර එය භාවිත කරන තැනින් නම යවමු. React component එකකට පිටතින් ලබාදෙන දත්තවලට **props** කියනවා. මෙතැන අපි යවන්නේ `title` නමින් එක prop එකක්.

```text
app/layout.tsx                     components/layout/Navbar.tsx
RootLayout (parent)                Navbar (child)
title="LearnVision AI"    →        props.title    →    <span>LearnVision AI</span>
```

### 1. නම ලබාගන්න

`components/layout/Navbar.tsx` එකේ `import Link` පේළිය තියාගන්න. දැනට තියෙන `export default function Navbar() {` පේළිය වෙනුවට පහත කොටස ලියන්න.

```tsx
type NavbarProps = {
  title: string;
};

export default function Navbar(props: NavbarProps) {
```

- `NavbarProps` කියන්නේ Navbar එකට ලැබිය යුතු දත්ත විස්තර කරන TypeScript type එක. `title: string` කියන්නේ `title` අනිවාර්යයි, එහි අගය අකුරු පෙළක් වෙන්න ඕන කියන එක.
- `props` කියන්නේ React එකෙන් function එකට ලබාදෙන object එක. මේ උදාහරණයේ ඒක `{ title: "LearnVision AI" }` වගේ. `props.title` වලින් නම කියවන්න පුළුවන්.
- පරණ `return` එක සහ එතැනින් පහළ code එක තියාගන්න. `<span>` පේළිය විතරක් මෙහෙම වෙනස් කරන්න.

```tsx
<span className="font-bold">{props.title}</span>
```

JSX ඇතුළේ `{ }` මඟින් JavaScript expression එකක අගය පෙන්වනවා. වරහන් අමතක වුණොත් screen එකේ `props.title` කියන අකුරුම පෙනෙනවා.

### 2. නම යවන්න

`app/layout.tsx` එකේ `<Navbar />` වෙනුවට මේ පේළිය ලියන්න. `{children}` සහ අනෙක් code එලෙසම තියාගන්න.

```tsx
<Navbar title="LearnVision AI" />
```

මෙතැන `title` කියන්නේ Navbar එකට යවන දත්තය. Browser tab එකේ නම පාලනය කරන `metadata.title` වෙනස් කරන්න අවශ්‍ය නැහැ.

### 3. වෙනස පරීක්ෂා කරමු

Files දෙකම save කරලා [home page එක](http://localhost:3000/) බලන්න. කලින් තිබුණු නමම යැවූ නිසා මුලින් පෙනුම වෙනස් වෙන්නේ නැහැ. Server එක නතර කරලා නම් `forntend` folder එකේ `npm.cmd run dev` භාවිත කරන්න.

**ඔයාගේ අභ්‍යාසය** — `app/layout.tsx` එකේ Navbar එකට යවන නම විතරක් `Student Dashboard` කරන්න. Navbar එකේ අලුත් නමත් Hero heading එකේ පරණ නමත් පේනවද බලන්න. අත්හදා බැලුවාට පස්සේ නම `LearnVision AI` ලෙස ආපසු තබන්න.

### TypeScript දෙන උදව්

පාඩමේ යෝජිත code එක memory එකේ TypeScript compiler එකෙන් පරීක්ෂා කළා. නම දෙකම string ලෙස දුන්නාම පිළිගත්තා. `title` නොයැව්වාම TS2741 ලැබුණා. ඒක හදාගන්න `<Navbar />` එකට `title` යවන්න. `title={42}` යැව්වාම TS2322 ලැබුණා. අංකයක් වෙනුවට quotes ඇතුළේ අකුරු පෙළක් ලියන්න. මේ පරීක්ෂාව ඔයා ලියන files browser එකේ පරීක්ෂා කිරීමෙන් වෙනස්.

1. `title` යවන්නේ මොන file එකෙන්ද?
2. Navbar එකේ නම මාරු කළත් Hero heading එකේ නම වෙනස් වෙන්නේ නැත්තේ ඇයි?

## පියවර 2 ප්‍රතිඵල

ඔයාගේ `Navbar` එක `props.title` කියවනවා. `Home` එකේ `<h1>` තවමත් එහිම ලියපු නම පෙන්වනවා. React render පරීක්ෂාවේදී `Student Dashboard` යැව්වාම Navbar එකේ නම විතරක් වෙනස් වුණේ ඒ නිසයි. Edge එකේ save කළ version එකේ නම් දෙකම `LearnVision AI` ලෙස පෙනුණා. ESLint සහ TypeScript සමත් වුණා.

## පියවර 3 — Props destructuring

අපි නම යවන තැන වෙනස් කරන්නේ නැහැ. `app/layout.tsx` එකේ `<Navbar title="LearnVision AI" />` ලිව්වාම React එකෙන් `components/layout/Navbar.tsx` හි function එකට ලැබෙන්නේ `title` අඩංගු object එකක්.

**Destructuring** කියන්නේ object එකකින් අවශ්‍ය අගයන් අරගෙන වෙන වෙනම variables වලට ලබාගන්න JavaScript ක්‍රමයක්. මේ කුඩා උදාහරණය බලන්න.

```js
const props = { title: "LearnVision AI" };
const { title } = props;
console.log(title);
```

දෙවැනි පේළියෙන් වෙන්නේ `const title = props.title;` ලිව්වාම වෙන දේමයි. Console එකේ ලැබෙන්නේ `LearnVision AI`. මේ පේළි තුන Navbar එකට එකතු කරන්න අවශ්‍ය නැහැ.

ඔයා ඒ වැඩේ function එකට දත්ත ලැබෙන තැනම කළා.

```tsx
export default function Navbar({ title }: NavbarProps) {
```

- `{ title }` මඟින් function එකට ලැබෙන object එකෙන් `title` අගය ගන්නවා.
- `: NavbarProps` මඟින් TypeScript එකට ලැබෙන object එකේ type එක කියනවා. කලින් වගේම නම string එකක් විය යුතුයි.
- `<span className="font-bold">{title}</span>` තුළ `{title}` කියන්නේ ඒ අගය JSX එකේ පෙන්වන්න කියන එකයි.

Function එකේ `{ title }` ලියලා JSX එකේ තවමත් `{props.title}` තිබුණොත් `Cannot find name 'props'` කියලා පණිවිඩයක් ලැබෙන්න පුළුවන්. මෙහි `props` නමින් variable එකක් නැති නිසා `{title}` යොදන්න.

### පරීක්ෂාව සහ අභ්‍යාසය

ESLint සහ TypeScript දෙකම සමත් වුණා. React මඟින් `LearnVision AI` සහ `Student Dashboard` වෙන වෙනම යැව්වාම පරණ සහ අලුත් ක්‍රම දෙකෙන්ම ඒ ඒ නමට එකම HTML ලැබුණා. Home link එකත් එලෙසම තිබුණා.

දැන් `app/layout.tsx` එකේ `RootLayout({ children }: LayoutProps<"/">)` හොයන්න. ඒකෙත් එකම JavaScript ක්‍රමය තියෙනවා. එතැන object එකෙන් ගන්න නම මොකක්ද? ඒ අගය JSX එකේ පෙන්වන තැනත් හොයන්න.

## පියවර 4 — Multiple Props

Navbar එකේ නම, Home link එකේ වචනය සහ Login button එකේ වචනය එකම තැනකින් තෝරමු. එතකොට `Home` වෙනුවට `Start` පෙන්වන්න Navbar එක ඇතුළේ code එක වෙනස් කරන්න අවශ්‍ය නැහැ.

```text
app/layout.tsx (Parent)     components/layout/Navbar.tsx (Child)
title      ──────────────→  <span>
homeText   ──────────────→  <Link href="/">
loginText  ──────────────→  <button disabled>
```

### 1. Props තුන ලබාගන්න

`components/layout/Navbar.tsx` එකේ දැනට තියෙන component එක මේ විදිහට සංස්කරණය කරන්න. එකම file එකේ තවත් `Navbar` function එකක් හදන්න අවශ්‍ය නැහැ.

```tsx
import Link from "next/link";

type NavbarProps = {
  title: string;
  homeText: string;
  loginText: string;
};

export default function Navbar({ title, homeText, loginText }: NavbarProps) {
  return (
    <div className="px-3 pt-5 pb-10 sm:px-10">
      <nav className="flex flex-wrap items-center justify-between gap-2 rounded-full bg-indigo-950 px-4 py-4 text-white sm:px-6">
        <span className="font-bold">{title}</span>

        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-indigo-300">
            {homeText}
          </Link>
          <button type="button" disabled className="text-indigo-200">
            {loginText}
          </button>
        </div>
      </nav>
    </div>
  );
}
```

- `NavbarProps` තුළ අනිවාර්ය string අගයන් තුනක් තියෙනවා. React එකෙන් ලැබෙන්නේ මේ අගයන් තුන තියෙන එක props object එකක්.
- `{ title, homeText, loginText }` මඟින් ඒ object එකෙන් අගයන් තුනම වෙන වෙනම ලබාගන්නවා. පසුගිය අභ්‍යාසයේ destructuring ක්‍රමයමයි.
- `{homeText}` කියන්නේ link එකේ පෙන්වන වචනය. `href="/"` කියන්නේ click කළාම යන ලිපිනය. වචනය මාරු කළත් ලිපිනය එහෙමමයි.
- `{loginText}` මඟින් button එකේ වචනය පෙන්වනවා. Login page එකක් තවම නැති නිසා `disabled` තියාගන්න.
- ඇතුළේ `div` එකෙන් Home සහ Login එක කණ්ඩායමක් විදිහට දකුණු පැත්තේ තබනවා. `gap-4` ඒ දෙක අතර ඉඩ තබනවා. පිටත `px-3 sm:px-10` නිසා කුඩා තිරවල පැති දෙකේ ඉඩ අඩු වෙනවා. ඉඩ මදි වුණොත් `flex-wrap` නිසා කණ්ඩායම පහළ පේළියට යන්න පුළුවන්.

### 2. Props තුන යවන්න

`app/layout.tsx` එකේ දැනට තියෙන `<Navbar title="LearnVision AI" />` කොටස විතරක් වෙනස් කරන්න. `{children}` තියාගන්න.

```tsx
<Navbar
  title="LearnVision AI"
  homeText="Home"
  loginText="Login"
/>
```

### 3. ප්‍රතිඵලය බලමු

Files දෙකම Ctrl+S මඟින් save කරලා [home page එක](http://localhost:3000/) බලන්න. Server එක නතර කරලා නම් `forntend` තුළ `npm.cmd run dev` මඟින් පටන් ගන්න. Navbar එකේ වම් පැත්තේ LearnVision AI සහ දකුණු පැත්තේ Home සහ Login පෙනෙන්න ඕන.

`Property 'loginText' is missing` වගේ error එකක් ආවොත්, `app/layout.tsx` එකේ props තුනම යවලා තියෙනවද බලන්න. `homeText` සහ `hometext` වෙනස් නම් දෙකක්. Files දෙකේම ලොකු කුඩා අකුරු ගැළපෙන්න ඕන.

### ඔයාගේ අභ්‍යාසය

`app/layout.tsx` එකේ විතරක් `loginText` අගය `Sign In` කරන්න. Button එකේ වචනය විතරක් මාරු වුණාද බලන්න.

1. `homeText` අගය `Start` කළොත් link එකේ ලිපිනයත් වෙනස් වෙයිද?
2. `loginText` අගය වෙනස් කළාම Login පහසුකම ක්‍රියාත්මක වෙයිද? ඒ ඇයි?

### එකම link එක දෙවරක් පෙනුණොත්

`Navbar.tsx` එකේ `<Link>` දෙකකම `{homeText}` ලිව්වොත් React එක ඒ දෙකම පෙන්වනවා. `homeText="Start"` කළාම දෙකම `Start` වෙනවා. TypeScript එකට ඒ දෙකම වලංගුයි. ඒ නිසා පියවර දෙකකින් පරීක්ෂා කරමු.

1. `Navbar.tsx` එකේ දෙවැනි `<Link>` එක පමණක් එහි `</Link>` දක්වා ඉවත් කරන්න. Save කළාම `Home` එක වරක් පෙනෙන්න ඕන.
2. `app/layout.tsx` එකේ `homeText="Start"` සහ `loginText="Sign In"` යොදන්න. Save කළාම `Start` සහ `Sign In` එක වරක් බැගින් පෙනෙන්න ඕන.

### පියවර 4 ප්‍රතිඵල

Edge එකේ පරීක්ෂා කළාම `Start` සහ `Sign In` එක වරක් බැගින් තිබුණා. `homeText` මාරු කළත් `href="/"` නිසා Start link එක තවම Home page එකට යනවා. `loginText` මාරු කළත් `disabled` නිසා Sign In button එක අක්‍රියයි. ඒ නිසා පෙන්වන වචනය සහ ක්‍රියා කරන ආකාරය වෙන වෙනම පරීක්ෂා කරන්න පුළුවන්.

## පියවර 5 — Optional Props සහ Default Values

Navbar එකට හැම වතාවෙම `Home` සහ `Login` කියලා යවන වැඩේ අඩු කරමු. ඒ වෙනුවට Navbar එකට මේ වචන දෙක කලින්ම දීලා තබමු. වෙනත් වචනයක් ඕන වෙලාවට පමණක් `app/layout.tsx` එකෙන් ඒක යවන්න පුළුවන්.

### 1. Navbar එකේ default values තබමු

`components/layout/Navbar.tsx` එකේ `import Link` පේළිය තියාගන්න. පරණ `type NavbarProps` පේළියේ සිට `return (` ට කලින් දක්වා තිබෙන කොටස මේ විදිහට වෙනස් කරන්න.

```tsx
type NavbarProps = {
  title: string;
  homeText?: string;
  loginText?: string;
};

export default function Navbar({
  title,
  homeText = "Home",
  loginText = "Login",
}: NavbarProps) {
```

- `title: string` නිසා නම අනිවාර්යයි.
- `homeText?: string` සහ `loginText?: string` නිසා මේ props දෙක නොයැව්වත් TypeScript එකෙන් error එකක් එන්නේ නැහැ. අගයක් යවනවා නම් string එකක් යවන්න.
- Destructuring කරන තැන `homeText = "Home"` යෙදුවාම `homeText` නොයැව්වොත් හෝ එහි අගය `undefined` වුණොත් `Home` ලැබෙනවා. `loginText` සඳහාත් මේ විදිහමයි.
- `return (` සිට පහළ code එක තියෙන විදිහටම තබන්න. `{homeText}` සහ `{loginText}` දැනටමත් ඒ අගයන් පෙන්වනවා.

Ctrl+S ඔබන්න. මෙතැනදී තවමත් `Start` සහ `Sign In` පෙනෙන්න ඕන. ඒ වචන දෙක තවම parent එකෙන් යවනවා.

### 2. නම විතරක් යවමු

`app/layout.tsx` එකේ පරණ `<Navbar ... />` කොටස පමණක් වෙනස් කරන්න. `{children}` තියාගන්න.

```tsx
<Navbar title="LearnVision AI" />
```

Ctrl+S ඔබලා [home page එක](http://localhost:3000/) බලන්න. Server එක නතර වෙලා නම් `forntend` තුළ `npm.cmd run dev` මඟින් එය පටන් ගන්න. Navbar එකේ `LearnVision AI`, `Home` සහ `Login` පෙනෙන්න ඕන. Login button එක තවම අක්‍රියයි.

### 3. ඔයාගේ අභ්‍යාසය

`title` එලෙසම තියාගෙන `loginText="Sign In"` විතරක් ආපහු එකතු කරන්න. Save කරන්න කලින් Home link එකේ සහ Login button එකේ පෙනෙන්නේ මොන වචනද කියලා හිතන්න. ඊළඟට browser එකේ බලන්න.

**වැරදුණොත්** `Property 'homeText' is missing` ලැබුණා නම් type එකේ `homeText` නමට පසුව `?` ලිව්වද බලන්න. Link එක හිස් නම් `homeText=""` ලියලා තියෙනවද බලන්න. හිස් string එකත් දීපු අගයක් නිසා default එක භාවිත වෙන්නේ නැහැ. Default එක ලබාගන්න ඒ prop එක සම්පූර්ණයෙන් ඉවත් කරන්න.

1. Prop එකක් නොයවා ඉන්න ඉඩ දෙන ලකුණ මොකක්ද?
2. `<Navbar />` විතරක් ලිව්වොත් තවමත් අඩු අනිවාර්ය prop එක මොකක්ද?

### පියවර 5 ප්‍රතිඵල

| යවන props | Link එක | Button එක | පරීක්ෂාව |
| --- | --- | --- | --- |
| `title` විතරයි | Home | Login | Edge සහ React |
| `title` සහ `loginText="Sign In"` | Home | Sign In | React |

එක prop එකකට අගයක් දුන්නත් අනෙක් optional prop එකේ default එක වෙනස් වෙන්නේ නැහැ.
