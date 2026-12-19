# Lesson 06 · React Lists

## පියවර 1 — JavaScript Arrays

Navbar එකට links එකතු කරද්දී එකම JSX එක පිටපත් කළොත් කලින් වගේ link එකක් දෙවරක් ලියවෙන්න පුළුවන්. මුලින්ම අපි නම් පිළිවෙළට ලැයිස්තුවක තබමු. JavaScript වල මෙවැනි ලැයිස්තුවකට **Array** එකක් කියනවා.

අද `docs/learning/06-array.js` → Node.js → Terminal හරහා ප්‍රතිඵලය බලමු. පසුව නම සහ ලිපිනය එක object එකක තබලා `map()` හරහා `components/layout/Navbar.tsx` එකේ links පෙන්වමු. දැන් තියෙන්නේ Home page එක විතරයි. අනෙක් නම් දැනට පුහුණුවට ගන්න දත්තයි.

## ඔයාම ලියන්න

VS Code Explorer එකේ `forntend/docs/learning/06-array.js` විවෘත කරන්න. මේ file එකේ මුල් උදාහරණය මෙහෙමයි.

```js
const menuItems = ["Home", "Features", "About"];

console.log(menuItems[0]);
console.log(menuItems[1]);
console.log(menuItems.length);
```

- `menuItems` කියන්නේ මේ ලැයිස්තුවට දෙන නම. `const` නිසා ඒ නමට වෙනත් අගයක් නැවත assign කරන්න බැහැ.
- `[ ]` ඇතුළේ තියෙන අකුරු පෙළවල් තුන කොමාවලින් වෙන් කරනවා.
- පිහිටීම හඳුන්වන අංකයට **index** කියනවා. `menuItems[0]` පළමු අගයයි. `menuItems[1]` දෙවැනි අගයයි.
- `menuItems.length` මේ ලැයිස්තුවේ අගයන් ගණනයි. `console.log()` ඒකට දෙන අගය Terminal එකේ පෙන්වනවා.

## Run කරමු

Ctrl+S ඔබන්න. Development server එක වැඩ නම් ඒක නතර නොකර **Terminal → New Terminal** තෝරන්න. `.\` කියන්නේ Terminal එක දැන් තියෙන folder එක. PowerShell prompt එකේ `>` ලකුණට කලින් පෙනෙන folder එක අනුව පහත commands දෙකෙන් එකක් තෝරන්න.

`D:\my_projects\video_teacher` තුළ නම් Node.js එකට `forntend` ඇතුළේ තියෙන file එකේ path එක දෙන්න.

```powershell
node .\forntend\docs\learning\06-array.js
```

`D:\my_projects\video_teacher\forntend` තුළ නම් `docs` සිට path එක දෙන්න.

```powershell
node .\docs\learning\06-array.js
```

Terminal එකේ ලැබෙන්න ඕන ප්‍රතිඵලය මෙහෙමයි.

```text
Home
Features
3
```

මේ code එක වෙනම run වෙන නිසා website එක වෙනස් වෙන්නේ නැහැ. පාඩමේ උදාහරණය Node.js මඟින් පරීක්ෂා කළ විට ඉහත පේළි තුනම ලැබුණා. මුල් සහ දිගු කළ ලැයිස්තුවල index සහ length පරීක්ෂණ හයම සමත් වුණා.

## ගැටලු විසඳමු

- `Cannot find module` ලැබුණොත් `Get-Location` මඟින් Terminal එක දැන් තියෙන folder එක බලන්න. Error එකේ path එක සහ VS Code එකේ file path එක සසඳන්න. නම `06-array.js` නිසා `array` අගට `s` එකක් එකතු කරන්න එපා.
- අගයන් තුනක් තියෙද්දී හතරවැනි අගය ඉල්ලුවොත් `undefined` ලැබෙනවා. Index එක 0 සිට ගණන් කරලා බලන්න.
- `SyntaxError` ලැබුණොත් නම් වටේ quotes සහ නම් අතර කොමා තියෙනවද බලන්න.

## ඔයාගේ අභ්‍යාසය

1. මුල් ලැයිස්තුව run කරලා බලන්න. ඊළඟට `"Contact"` අවසානයට එකතු කරන්න.
2. පළමු `console.log` පේළියේ index එක වෙනස් කරලා `Contact` පෙන්වන්න. Ctrl+S ඔබලා නැවත එම `node` command එක run කරන්න.
3. `Contact` හි index එක මොකක්ද? දැන් `menuItems.length` අගය කීයද? ඒ අගයන් දෙක වෙනස් ඇයි?

## අභ්‍යාසයේ ප්‍රතිඵලය

ඔයාගේ `06-array.js` එකෙන් `Home`, `Features`, `About`, `Contact` සහ `4` පිළිවෙළට ලැබුණා. Index එක 0 සිට පටන් ගන්න නිසා හතරවැනි අගය `menuItems[3]`. මේ වගේ හිස් නැති ලැයිස්තුවක අවසාන index එක `menuItems.length - 1`. ඒ නිසා `menuItems[menuItems.length - 1]` ලිව්වත් මේ ලැයිස්තුවේ `Contact` ලැබෙනවා. [Progress සටහන](../PROGRESS.md) යාවත්කාලීන කළා.

## පියවර 2 — Array of Objects

Navbar එකේ Home link එක දිහා බලන්න. පෙනෙන නම `Home`. එය click කළාම යන ලිපිනය `/`. එකම link එකට අදාළ අගයන් දෙකක් නිසා ඒවා එකම object එකක තබමු.

| Index | `name` — පෙන්වන වචනය | `href` — යන ලිපිනය |
| --- | --- | --- |
| 0 | Home | `/` |
| 1 | Features | `/features` |
| 2 | About | `/about` |

දැනට Home page එක විතරයි හදලා තියෙන්නේ. අනෙක් ලිපින පුහුණු දත්තයි. මේ පියවරේදී `06-objects.js` → Node.js → Terminal හරහා දත්ත කියවමු. පසුව `Navbar.tsx` තුළ `map()` ඉගෙනගන්න විට මේ රටාව භාවිත කරමු.

### ඔයාම ලියන්න

VS Code එකේ `forntend/docs/learning` තුළ `06-objects.js` නමින් අලුත් file එකක් හදන්න. පෙර අභ්‍යාසය `06-array.js` තුළ එලෙසම තබන්න.

```js
const menuItems = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "About", href: "/about" }
];

console.log(menuItems[1].name);
console.log(menuItems[1].href);
console.log(menuItems.length);
```

- පිටත `[ ]` සලකුණු Array එක පෙන්වනවා. ඇතුළේ එක් එක් `{ }` යුගලයෙන් එක object එකක් හදනවා.
- `name` සහ `href` කියන්නේ ඒ object එකේ properties දෙකක්. `name: "Features"` ලිව්වාම `name` එකේ අගය `"Features"`.
- `menuItems[1]` දෙවැනි object එක ලබාදෙනවා. ඊට පස්සේ `.name` හෝ `.href` මඟින් ඕන අගය ගන්නවා.
- `menuItems.length` ගණන් කරන්නේ Array එකේ objects ගණනයි.

### Run කරමු

Ctrl+S ඔබන්න. Terminal එකේ දැන් ඉන්න folder එක අනුව පහත commands දෙකෙන් එකක් භාවිත කරන්න. දෙකම Node.js එකෙන් ඔයාගේ අලුත් file එක run කරනවා.

**`D:\my_projects\video_teacher` තුළ නම්**

```powershell
node .\forntend\docs\learning\06-objects.js
```

**`D:\my_projects\video_teacher\forntend` තුළ නම්**

```powershell
node .\docs\learning\06-objects.js
```

### ප්‍රතිඵලය

```text
Features
/features
3
```

පාඩමේ උදාහරණය Node.js එකෙන් වෙනම run කළාම මේ පේළි තුන ලැබුණා. මුල් ලැයිස්තුවට සහ Contact එකතු කළ ලැයිස්තුවට අදාළ පරීක්ෂණ හයම සමත් වුණා.

### Error එකක් ආවොත්

- `undefined` ලැබුණොත් `.name` වෙනුවට `.Name` වගේ වෙනස් නමක් ලියලාද බලන්න. JavaScript වල ඒ දෙක වෙනස්.
- `Cannot read properties of undefined` ලැබුණොත් මුලින් `console.log(menuItems[1])` වගේ අදාළ index එකේ object එක විතරක් පෙන්වලා බලන්න. වැරදි index එකකින් object එකක් ලැබෙන්නේ නැහැ.
- `SyntaxError` ලැබුණොත් යාබද objects දෙක අතර කොමාව තියෙනවද බලන්න.

### අභ්‍යාසය

1. `About` ට පසුව නම `Contact` සහ ලිපිනය `/contact` වුණු හතරවැනි object එක එකතු කරන්න.
2. මුල් `console.log` පේළි දෙකේ index වෙනස් කරලා අලුත් නම සහ ලිපිනය පෙන්වන්න. `.length` පේළියත් තබාගන්න.
3. Save කරලා නැවත run කරන්න. `menuItems[2].href` මොකක්ද? Contact එකතු කළ පසුව `menuItems.length` කීයද?

### පියවර 2 ප්‍රතිඵලය

ඔයාගේ file එක නැවත run කළාම `Contact`, `/contact`, `4` ලැබුණා. `menuItems[3]` හතරවැනි object එක තෝරනවා. එහි `.name` කියවද්දී නමත් `.href` කියවද්දී ලිපිනයත් ලැබෙනවා. Index එක මාරු කළත් `menuItems.length` අගය 4යි. ඒකෙන් ගණන් කරන්නේ මුළු ලැයිස්තුවේම තියෙන items ගණනයි.

## පියවර 3 — JavaScript `map()`

කලින් `menuItems[3].name` ලිව්වාම ලැබුණේ Contact විතරයි. දැන් නම් සියල්ලම එකම ලැයිස්තුවකට ගමු. අලුත් menu item එකක් එකතු කළත් ඒකේ index එක වෙනම ලියන්න ඕන නැහැ.

ඔයාගේ `docs/learning/06-objects.js` එකේ මේ පේළි දෙක දැනටමත් තියෙනවා.

```js
const names = menuItems.map(item => item.name);
console.log(names);
```

- `menuItems` තමයි මුල් objects හතර තියෙන Array එක.
- `item => item.name` කියන්නේ **arrow function** එකක්. `item` කියන්නේ ඒ වාරයේ ලැබෙන object එක. `=>` දකුණු පැත්තේ තියෙන `item.name` අගය මේ කෙටි ලිවීමේදී ඉබේම return වෙනවා.
- `map()` එකට දෙන මේ function එකට **callback** කියනවා. `map()` එකෙන් එය මෙහි වාර හතරක් කැඳවලා එක් එක් වාරයේ ලැබෙන අගය අලුත් Array එකකට දානවා.
- `names` කියන්නේ අලුත් Array එක. `console.log(names)` එය Terminal එකේ පෙන්වනවා.

| වාරය | `item` | `item.name` |
| --- | --- | --- |
| 1 | `{ name: "Home", href: "/" }` | `"Home"` |
| 2 | `{ name: "Features", href: "/features" }` | `"Features"` |
| 3 | `{ name: "About", href: "/about" }` | `"About"` |
| 4 | `{ name: "Contact", href: "/contact" }` | `"Contact"` |

### Run කරලා බලන්න

Ctrl+S ඔබන්න. Terminal එක `video_teacher` තුළ නම් Node.js මඟින් file එක run කරන්න `node .\forntend\docs\learning\06-objects.js` භාවිත කරන්න. `forntend` ඇතුළේ නම් `node .\docs\learning\06-objects.js` භාවිත කරන්න.

ඔයාගේ file එක run කළාම ලැබුණු පළමු පේළි තුන කලින් අභ්‍යාසයේ `console.log` පේළිවලින්. අන්තිම පේළිය තමයි `names`.

```text
Contact
/contact
4
[ 'Home', 'Features', 'About', 'Contact' ]
```

පරීක්ෂණ හතරම සමත්. නම් නිවැරදි පිළිවෙළට ලැබුණා. `names` වෙනම Array එකක්. දෙකේම දිග සමානයි. මුල් objects හතරේ ලිපිනත් එලෙසම තිබුණා.

### වැරදුණොත්

`item => { item.name }` ලිව්වොත් `undefined` ලැබෙනවා. Function එකේ වැඩ කරන කොටස `{ }` ඇතුළේ ලියන විට `item => { return item.name; }` ලෙස `return` එකත් ලියන්න.

### ඔයාගේ අභ්‍යාසය

දැනට තියෙන `names` පේළි තියාගෙන ඊට පහළින් `links` කියලා අලුත් Array එකක් හදන්න. මේ වතාවේ `map()` භාවිතයෙන් ලිපින හතර ගන්න. `console.log(links)` මඟින් ප්‍රතිඵලය බලන්න.

1. දෙවැනි වාරයේදී `item` එකේ `href` අගය මොකක්ද?
2. `names[2]` සහ `menuItems[2].name` එකම අගයද? ඒ ඇයි?

මේ පියවරේදී වෙනස් වෙන්නේ Terminal output එකයි. React JSX තුළ `map()` යොදන පියවර තවම ආරම්භ කළේ නැහැ.

### පියවර 3 ප්‍රතිඵලය

ඔයා ලියපු `const links = menuItems.map(item => item.href);` පේළියේ `map()` එක වරක් කැඳවනවා. එය `item => item.href` callback එක Home, Features, About සහ Contact සඳහා එක වර බැගින් කැඳවනවා. ඒ නිසා එක `map()` ඇමතුමකින් callback වාර 4ක් සහ අලුත් Array එකක් ලැබෙනවා.

ඔයාගේ file එකේ `names` සහ `links` සඳහා වෙනම `map()` ඇමතුම් දෙකක් තියෙනවා. ගණන් කරලා බලද්දී callback වාර 4 + 4 = 8ක් ලැබුණා.

## පියවර 4 — React JSX තුළ map()

කලින් `menuItems.map(item => item.name)` එකෙන් ලැබුණේ නම් ලැයිස්තුවක්. දැන් callback එකෙන් එක් එක් නමට අදාළ `<Link>` එකක් ලබාදෙමු. එතකොට අලුත් පිටුවක් හදන විට Navbar එකේ වෙනස් කරන්න ඕන link දත්ත විතරයි.

```text
app/layout.tsx → Navbar → menuItems → map() → Link
                                              ├── /       → app/page.tsx
                                              └── /about  → app/about/page.tsx
```

මේ සැලැස්මේ About page එක ඔයා පහත අභ්‍යාසයේදී හදනවා. `docs/learning/06-objects.js` එක Node.js පුහුණුවට තියාගන්න. ඒකෙන් app එකට data import කරන්න අවශ්‍ය නැහැ.

### 1. Home link එක Array එකෙන් ගනිමු

`components/layout/Navbar.tsx` එකේ `Navbar` function එක ඇතුළේ `return (` එකට කලින් මේ Array එක ලියන්න.

```tsx
const menuItems = [
  { name: homeText, href: "/" },
];
```

`homeText` කියන්නේ කලින් පාඩමේ prop එක. ඒක function එක ඇතුළේ ලැබෙන නිසා Array එකත් එතැනම තබනවා. `"homeText"` කියලා quotes දැම්මොත් ඒ වචනයම පේනවා.

### 2. එකම JSX කොටසෙන් links පෙන්වමු

දැනට තියෙන `<Link href="/">` සිට එහි `</Link>` දක්වා කොටස විතරක් පහත code එකෙන් ප්‍රතිස්ථාපනය කරන්න. කලින් තිබුණු import එක, title එක සහ Sign In button එක තියාගන්න.

```tsx
{menuItems.map((item) => (
  <Link key={item.href} href={item.href} className="hover:text-indigo-300">
    {item.name}
  </Link>
))}
```

- පිටත `{ }` ඇතුළේ JSX එකට JavaScript expression එකක් ලියනවා.
- `item` කියන්නේ දැනට කියවන object එක. `=> (` පසුව තියෙන JSX එක callback එකෙන් return වෙනවා.
- `key` එකෙන් React එකට එකම ලැයිස්තුවේ එක් එක් element එක හඳුනාගන්න පුළුවන්. මෙතැන ලිපින එකිනෙකට වෙනස් හා ස්ථාවර නිසා `item.href` යොදාගන්නවා.
- `href` කියන්නේ link එකෙන් යන ලිපිනය. `key` එක සහ `href` එකට එකම අගය දුන්නත් ඒවා කරන වැඩ දෙක වෙනස්.
- `{item.name}` කියන්නේ පෙන්වන වචනය. Sign In button එක `map()` එකෙන් පිටත තියෙන නිසා එය එක වරක් විතරක් පෙනෙනවා.

Ctrl+S ඔබන්න. Server එක නතර කරලා නම් `forntend` folder එකේ `npm.cmd run dev` මඟින් පටන් ගන්න. [Home page එකේ](http://localhost:3000/) තවම Home link එක එක වරක් විතරක් පේන එක හරි. Array එකේ දැනට තියෙන්නේ එක object එකයි.

### 3. අභ්‍යාසය — About link එක එකතු කරමු

VS Code එකේ `forntend/app` මත right-click කර **New File** තෝරලා `about/page.tsx` නම දෙන්න. මේ file එකෙන් `/about` route එක ලැබෙනවා. කලින් හදපු root layout එකෙන් Navbar එක මේ පිටුවටත් ලැබෙනවා.

```tsx
export default function AboutPage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">About LearnVision AI</h1>
      <p>Our goal is to turn PDF lessons into educational videos.</p>
    </main>
  );
}
```

දැන් [About page එක](http://localhost:3000/about) විවෘත කරලා බලන්න. ඊළඟට `Navbar.tsx` එකේ `menuItems` Array එකට දෙවැනි object එක ඔයාම ලියන්න. නම `About`, ලිපිනය `/about`. `map()` කොටස වෙනස් කරන්න එපා.

Save කළාම `LearnVision AI    Home    About    Sign In` පෙනෙන්න ඕන. About click කරලා අලුත් මාතෘකාව පෙනෙනවද බලන්න. Home click කරලා ආපසු යන්න. Login ක්‍රියාව තවම හදලා නැති නිසා Sign In අක්‍රියව තියෙනවා.

### ගැටලු ආවොත්

- Home දෙවරක් පෙනෙනවා නම් පරණ Link එකත් ඉතිරි වෙලාද බලන්න.
- එකම key එක දෙවරක් තියෙන බව React පෙන්වනවා නම් objects දෙකටම `href: "/"` දාලද බලන්න.
- 404 ලැබුණොත් file එක `forntend/app/about/page.tsx` තුළද සහ link එකේ `href` අගය `/about` ද බලන්න.
- කුඩා screen එකේ ඉඩ මදි නම් පිටත `<div>` එකේ `px-10` වෙනුවට `px-3 sm:px-10` යොදන්න. `<nav>` එකට `flex-wrap gap-3` එකතු කරලා බලන්න.

### හිතලා බලන්න

1. Array එකේ objects දෙකක් තියෙනකොට එක render එකකදී `map()` callback එක කී වතාවක් ක්‍රියාත්මක වෙනවද?
2. පරිශීලකයා යන ලිපිනය තීරණය කරන්නේ `key` ද `href` ද?

**උදාහරණයේ පරීක්ෂණ** — TypeScript errors නැහැ. React render පරීක්ෂාවේදී Home link එකට About එකතු කළාම දෙවැනි link එකක් ලැබුණා. `homeText` එක Start කළාම පළමු link එකේ නම විතරක් වෙනස් වුණා. Sign In button එක දිගටම එක වරක් පෙනුණා. ඔයාගේ files ලියූ පසු browser එකෙන් links පරීක්ෂා කරමු.

### ඔයාගේ Navbar එකේ පරීක්ෂණය

Edge එකේ Home → About → Home ගමන සමත්. පළල 320px දී page එකට අමතර තිරස් ඉඩ 26px අවශ්‍ය වුණා. නම සහ links එකම පේළියක තියන්න ඉඩ මදි නිසා කුඩා screen එකක නම උඩට ගනිමු.

`components/layout/Navbar.tsx` එකේ පහත opening tags තුනේ classes විතරක් වෙනස් කරන්න. අලුත් tags එකතු කරන්න එපා.

- පිටත `div` සඳහා `pt-5 px-3 sm:px-10 pb-10`
- `nav` සඳහා `flex flex-col sm:flex-row items-center justify-between gap-3 rounded-3xl sm:rounded-full bg-indigo-950 px-4 sm:px-6 py-4 text-white`
- Home, About සහ Sign In වටේ `div` සඳහා `flex gap-3 sm:gap-5 items-center`

`flex-col` නිසා මුලින් නමත් ඊට පහළින් links කණ්ඩායමත් පේනවා. සාමාන්‍ය settings යටතේ 640px සිට `sm:flex-row` නිසා නැවත එක පේළියක් ලැබෙනවා. තාවකාලික Edge preview එකේදී 320px සහ 390px දෙකේම තිරස් overflow 0px වුණා. Save කරලා මේ පළලවල් දෙකේම ආපහු බලන්න.

ඔයාගේ `key={items.name}` දැනට වැඩ කරනවා. නම prop එකකින් මාරු කළ හැකි නිසා, වෙනස් නොවන සහ මේ ලැයිස්තුව තුළ එකිනෙකට වෙනස් ලිපින භාවිත කරලා `key={items.href}` යෙදීම වඩා සුදුසුයි.

### 390px දී links එකම පේළියේ පෙනෙන්නේ ඇයි?

`<nav>` එකට කෙළින්ම අයිති කොටස් දෙක නම පෙන්වන `<span>` එක සහ links සහ button එක තියෙන `<div>` එකයි. 390px දී `flex-col` නිසා මේ කොටස් දෙක උඩින් සහ පහළින් පෙනෙනවා. ඇතුළේ `<div>` එක වෙනම flex container එකක්. ඒකේ දිශාව පෙරනිමියෙන් `row` නිසා Home, About සහ Sign In තිරස්ව පෙනෙනවා.

![Edge එකේ 320px, 390px, 639px සහ 640px දී Navbar එක](06-navbar-widths.png)

639px සහ 640px සසඳන්න. 640px දී `sm:flex-row` ක්‍රියාත්මක වෙනවා. 320px දී Sign In පේළි දෙකට කැඩෙන නිසා පිටත `<div>` එකේ `px-10` වෙනුවට `px-3` යොදා වෙනස බලන්න.
