# LearnVision AI progress

**2026-12-20 · Phase 01 · [Lesson 08](learning/08-active-navigation.md)** — පියවර 1 සම්පූර්ණයි. Active link එකේ පාට මාරු වීම browser එකෙන් පරීක්ෂා කළා. මතක් කිරීමේ ප්‍රශ්න තුනටම නිවැරදි පිළිතුරු ලැබුණා (B, B, C).

## Lesson 08 — Active Navigation

- `docs/learning/08-active-navigation.md` එකතු කළා. Application files වෙනස් කළේ නැහැ. අලුත් packages අවශ්‍ය නැහැ.
- Memory පිටපතේ TypeScript errors 0. Pathname අගය අනුකරණය කරලා React HTML පරීක්ෂා කළා. `/` සඳහා Home සහ `/about`, `/about?tab=1` සඳහා About විතරක් `text-green-400 underline` සහ `aria-current="page"` ලබාගත්තා.
- Edge එකේ `aria-current` නිවැරදිව මාරු වුණත් single quotes නිසා `className` ඇතුළේ condition එක text ලෙස ලැබුණා. Memory පිටපතේ backticks යෙදූ විට නිවැරදි link එකට `text-green-800` ලැබුණා. Edge preview එකේ ඒ class එකෙන් පාට වෙනස් වුණා.
- ඔයා backticks යොදලා `text-green-300` තෝරලා තියෙනවා. ESLint සහ TypeScript exit 0. Edge එකේ 900px දී Home → About → Back යන විට කොළ පාට සහ `aria-current="page"` අදාළ link එකට මාරු වුණා. 390px දී links දෙකම click කළ විට menu එක වැසුණා. නැවත විවෘත කළ විට නිවැරදි link එක කොළ පාටින් පෙනුණා.

## Lesson 07 — React State

[පියවර 1 සහ 2](learning/07-mobile-menu.md) සම්පූර්ණයි.

- පියවර 2 හි පිළිතුරු B සහ B නිවැරදියි. ඔයා `menuItems.map()` ඇතුළේ `<Link>` එකට `onClick={() => setIsMenuOpen(false)}` එකතු කළා. ESLint සහ TypeScript exit 0.
- Edge එකේ 390px දී Home → About, About → Home සහ Home → Home පරීක්ෂා කළා. හැම වතාවෙම නිවැරදි URL එක සහ මාතෘකාව පෙනුණා. Menu එක වැසී `aria-expanded="false"` වුණා. 900px දී links පෙනුණා, Menu button එක සැඟවුණා.

- දැනට project එකේ Git root එක `video_teacher`. Next.js folder එක `frontend`. පෙර පාඩම්වල තිබුණු `forntend` වෙනුවට දැන් `frontend` භාවිත කරන්න.
- `docs/learning/07-mobile-menu.md` එකතු කළා. මේ පියවරට application files වෙනස් කළේ නැහැ. Packages එකතු කළේ නැහැ.
- පාඩමේ code කොටස් හතර `components/layout/Navbar.tsx` එකේ memory පිටපතකට යොදා පරීක්ෂා කළා. TypeScript errors 0. මුල් React HTML එකේ Menu button එක, `aria-expanded="false"`, `aria-controls` සහ links දෙක නිවැරදියි. Tailwind compiler එකෙන් 40rem breakpoint එක සහ display classes ලැබුණා.
- පිළිතුරු B සහ B නිවැරදියි. ඔයාගේ code එකේ ESLint සහ TypeScript exit 0. Edge එකේ 390px දී පිටත div එක සැඟවුණු නිසා Menu button එකත් පෙනුණේ නැහැ. 900px දී click කළ විට state එක මාරු වුණත් links දිගටම පෙනුණා. 1280px දී button එක සැඟවුණා.
- Parent එකේ `hidden` ගැන පිළිතුර B නිවැරදියි. ඔයා `id="navbar-links"` සහ state අනුව වෙනස් වෙන classes links වටේ div එකට යොදලා Menu button එකට `sm:hidden` දාලා තියෙනවා.
- ඔයා save කළ `Navbar.tsx` එක ESLint සහ TypeScript පරීක්ෂා දෙකම සමත්. Edge එකේ 390px දී click දෙකෙන් Menu → Close → Menu මාරු වුණා. Enter එබුවාම නැවත විවෘත වුණා. 320px දී තිරස් overflow නැහැ. 900px දී Menu button එක සැඟවී links සහ Sign In පෙනුණා.

## Lesson 06 — React Lists

- `docs/learning/06-navigation-lists.md` එකතු කළා. Application files වෙනස් කළේ නැහැ. Packages එකතු කළේ නැහැ. `Features`, `About` සහ `Contact` දැනට පුහුණු දත්ත පමණයි.
- Node.js එකෙන් පාඩමේ උදාහරණය run කළා. `Home`, `Features`, `3` ලැබුණා. මුල් ලැයිස්තුව සහ `Contact` එකතු කළ ලැයිස්තුව සඳහා පරීක්ෂණ 6/6 සමත්.
- ඔයාගේ `docs/learning/06-array.js` file එක `video_teacher` තුළ සිට `node .\forntend\docs\learning\06-array.js` මඟින් run කළා. මුලින් `Home`, `Features`, `3` ලැබුණා. කලින් `MODULE_NOT_FOUND` ලැබුණේ path එකේ `forntend` නැති නිසා. පාඩමේ commands ඔයාගේ file නමට ගැළපෙන ලෙස යාවත්කාලීන කළා.
- `Contact` එකතු කළ පසු නැවත run කරලා output පේළි පහම පරීක්ෂා කළා. `Home`, `Features`, `About`, `Contact`, `4` පිළිවෙළට ලැබුණා. Exit code 0. B සහ B පිළිතුරු දෙකම හරි.
- පියවර 2 සඳහා `docs/learning/06-navigation-lists.md` යාවත්කාලීන කළා. Node.js මඟින් පාඩමේ උදාහරණය වෙනම run කළා. `Features`, `/features`, `3` ලැබුණා. නම, ලිපිනය සහ දිග සඳහා පරීක්ෂණ 6/6 සමත්. Packages හෝ application files වෙනස් කළේ නැහැ.
- පියවර 2 ප්‍රශ්න දෙකට B සහ A හරි. ඔයා `docs/learning/06-objects.js` එකට `Contact` හතරවැනි object එක ලෙස එකතු කළා. මුලින් `[1]` නිසා `Features`, `/features`, `4` ලැබුණා. ඔයා `[3]` යෙදූ පසු `node .\forntend\docs\learning\06-objects.js` නැවත run කළා. `Contact`, `/contact`, `4` පිළිවෙළට ලැබුණා. පේළි 3/3 නිවැරදියි. Exit code 0.
- පියවර 3 දී ඔයා `docs/learning/06-objects.js` තුළ `const names = menuItems.map(item => item.name);` ලියා තිබුණා. Node.js පරීක්ෂණ 4/4 සමත්. නම් හතරේ පිළිවෙළ, අලුත් Array එකක් ලැබීම, දිග සහ මුල් ලිපින තහවුරු කළා.
- ඔයා `links` සඳහා `item => item.href` යොදලා තිබුණා. Node.js මඟින් නම් සහ ලිපින ලැයිස්තු දෙකම තහවුරු කළා. File එක වෙනස් නොකර memory එකේ ගණන් කළ විට `names` සඳහා callback වාර 4ක් සහ `links` සඳහා වාර 4ක් ලැබුණා. නැවත පුහුණු වූ ප්‍රශ්න දෙකට B සහ C නිවැරදියි.
- පියවර 4 සඳහා `docs/learning/06-navigation-lists.md` යාවත්කාලීන කළා. TypeScript සහ React මඟින් memory එකේ උදාහරණය පරීක්ෂා කළා. Type errors නැහැ. Home එක පමණක්, Home සහ About දෙකම, Start සහ About යන අවස්ථා තුනේම අදාළ links සහ එක අක්‍රිය Sign In button එකක් ලැබුණා. About heading එකත් පරීක්ෂා කළා.
- පියවර 4 පිළිතුරු B සහ C නිවැරදියි. ඔයා `components/layout/Navbar.tsx` සහ `app/about/page.tsx` ලියලා තියෙනවා. ESLint සහ TypeScript exit 0. Edge එකේ Home → About → Home click කරලා links, මාතෘකා සහ එක අක්‍රිය Sign In button එකක් තිබෙන බව තහවුරු කළා.
- පළල 320px දී තිරස් overflow 26px. 390px දී නම පේළි දෙකකට කැඩුණා. 1200px දී එක පේළියයි. කුඩා පළලවල නම ඉහළින් සහ links පහළින් තබන තාවකාලික Edge preview එකේ 320px හා 390px දෙකේම overflow 0px. Application files වෙනස් කළේ නැහැ. ඔයා වෙනස්කම් ලියූ පසු නැවත පරීක්ෂා කරමු.

- [Edge පරීක්ෂාව](learning/06-navbar-widths.png) අනුව ඔයාගේ `flex-col sm:flex-row` නිසා 320px, 390px සහ 639px දී නම ඉහළින් පෙනෙනවා. 640px දී නම සහ links එකම පේළියකට එනවා. 320px දී Sign In සඳහා වැඩි ඉඩ ලබාදෙන්න පිටත `px-10` වෙනුවට `px-3` යොදා නැවත පරීක්ෂා කරන්න ඉතිරියි.

## Lesson 05 — React Components

- `docs/learning/05-navbar.md` එකතු කළා. Packages හෝ application files වෙනස් කළේ නැහැ.
- `app/layout.tsx` එකේ `{children}` ට ඉහළින් එක වරක් `<Navbar />` භාවිත කළාම ඒ layout එක බෙදාගන්නා පිටුවල Navbar එක පෙනෙනවා. දැනට Home link එක විතරක් එකතු කරමු.
- ඔයා `components/layout/Navbar.tsx` හදලා `app/layout.tsx` එකට import කළා. `export default` ප්‍රශ්නයට B නිවැරදියි. `npm.cmd run lint` සහ `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` exit 0.
- Edge headless පරීක්ෂාවේදී 320px, 390px සහ 1200px පළල තුනේම Navbar එක වරක් පමණක් පෙනුණා. `justify-between` නිසා නම සහ Home link එක දෙපසට ගියා. තිරස් overflow නැහැ. Home link එක `/` වෙත යොමු වෙනවා. Hero heading එකත් තිබුණා. 1200px දී mouse hover එකෙන් link පාට වෙනස් වුණා. Tab යතුරෙන් Home link එකට focus ලැබුණා.
- පියවර 2 උදාහරණය TypeScript compiler එකෙන් memory එකේ පරීක්ෂා කළා. String අගයන් දෙකම පිළිගත්තා. `title` නොමැති විට TS2741 සහ අංකයක් යැවූ විට TS2322 අපේක්ෂා කළ පරිදි ලැබුණා. Packages හෝ application code වෙනස් කළේ නැහැ.
- ඔයා `components/layout/Navbar.tsx` හි `NavbarProps` සහ `{props.title}` යොදලා `app/layout.tsx` වෙතින් නම යැව්වා. ESLint සහ TypeScript exit 0. Edge එකේ localhost page එකේ Navbar සහ Hero heading දෙකම `LearnVision AI` ලෙස පෙනුණා.
- React render පරීක්ෂාවේදී files වෙනස් නොකර `Student Dashboard` යැව්වාම Navbar නම පමණක් වෙනස් වුණා. Hero heading එක `LearnVision AI` ලෙසම තිබුණා.
- පියවර 3 දී ඔයා `components/layout/Navbar.tsx` එකේ `Navbar({ title }: NavbarProps)` සහ JSX තුළ `{title}` යොදලා තිබුණා. ESLint සහ TypeScript exit 0. පෙර සහ නව ක්‍රම අතර React HTML සසඳද්දී `LearnVision AI` සහ `Student Dashboard` දෙකටම නම සහ Home link එක නිවැරදිව ලැබුණා. Packages එකතු කළේ නැහැ.
- පියවර 3 හි `children` සහ `25` පිළිතුරු දෙකම නිවැරදියි.
- පියවර 4 සඳහා `docs/learning/05-navbar.md` එකේ `title`, `homeText`, `loginText` උදාහරණය එකතු කළා. Application files වෙනස් කළේ නැහැ. Packages එකතු කළේ නැහැ.
- උදාහරණය TypeScript සහ React මඟින් memory එකේ පරීක්ෂා කළා. Props තුනම දුන් විට type errors නැහැ. `loginText` අතහැරියාම අපේක්ෂිත TS2741 ලැබුණා. `Sign In` හෝ `Start` යැව්වාම අදාළ වචනය විතරක් වෙනස් වුණා. Link එකේ ලිපිනය `/` ලෙසම තිබුණා. Login button එක අක්‍රියයි.
- පියවර 4 ප්‍රශ්න දෙකට B සහ A නිවැරදියි. ඔයාගේ files සඳහා ESLint සහ TypeScript exit 0. React render එකේ `Home` links දෙකක් සහ අක්‍රිය `Login` button එකක් ලැබුණා. Memory එකේ අගයන් මාරු කළාම `Start` දෙවරක් සහ `Sign In` වරක් ලැබුණා.
- ඔයා `components/layout/Navbar.tsx` එකේ දෙවැනි Link එක ඉවත් කරලා `app/layout.tsx` වෙතින් `Start` සහ `Sign In` යැව්වා. නැවත පරීක්ෂාවේදී ESLint සහ TypeScript exit 0. Edge DOM එකේ එක Navbar එකක්, `/` වෙත යන එක Start link එකක් සහ එක අක්‍රිය Sign In button එකක් තිබුණා. Login ක්‍රියාව තවම හදලා නැහැ.
- පියවර 5 සඳහා `docs/learning/05-navbar.md` යාවත්කාලීන කළා. Application files වෙනස් කළේ නැහැ. Packages එකතු කළේ නැහැ.
- උදාහරණයේ React render පරීක්ෂණ 5/5 සමත්. `title` පමණක් යැවීම, අලුත් වචනයක් හෝ දෙකම යැවීම, හිස් string එකක් සහ `undefined` යැවීම පරීක්ෂා කළා. `title` ඉවත් කළ විට TypeScript TS2741 ලැබීම අපේක්ෂිත ප්‍රතිඵලයයි.
- පියවර 5 පිළිතුරු B සහ B දෙකම හරි. ඔයාගේ `components/layout/Navbar.tsx` එකේ optional props සහ default values නිවැරදියි. ESLint සහ TypeScript exit 0. `app/layout.tsx` එකෙන් `title` පමණක් යැවූ විට Edge හි `LearnVision AI`, `Home` සහ අක්‍රිය `Login` button එක පෙනුණා.
- React render පරීක්ෂාවේදී `loginText="Sign In"` එකතු කළ විට `Home` එලෙසම තබා button එකේ නම විතරක් වෙනස් වුණා. දැන් `app/layout.tsx` තුළ `homeText="Home"` සහ `loginText="Sign In"` දෙකම යවනවා. Edge එකෙන් Home link එක සහ අක්‍රිය Sign In button එක තහවුරු කළා.

## Lesson 04 — Responsive Web Design

- පළමු පරීක්ෂාව සඳහා Edge එකේ 320px සහ 390px පළල ඇති frames දෙකක දැනට තියෙන home page එක බැලුවා. දෙකේම `LearnVision` දකුණින් කැපෙනවා. පහළින් තිරස් scrollbar එකත් පෙනෙනවා. [පළමු screenshot එක](learning/04-before.png) බලන්න.
- `docs/learning/04-responsive-heading.md` සහ `docs/learning/04-before.png` එකතු කළා. Packages හෝ application code වෙනස් කළේ නැහැ.
- `text-3xl md:text-7xl` උදාහරණයට 600px දී `text-3xl` කියන පිළිතුර නිවැරදියි. ඔයාගේ වෙනම අත්හදා බැලීමේදී `sm:text-3xl md:text-6xl lg:text-10xl xl:text-12xl` යොදලා තිබුණා.
- [Edge screenshot එකේ](learning/04-breakpoints.png) 320px, 390px සහ 600px දී නම කැපෙන්නේ නැහැ. හැබැයි heading එක paragraph එකට වඩා කුඩායි. 1100px දී `md:text-6xl` දිගටම යෙදෙනවා. ESLint සහ TypeScript exit 0.
- ඔයා `text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl` යෙදුවා. Edge එකේ 320, 390, 600, 640, 768, 1100 සහ 1400px දී heading එක සම්පූර්ණයෙන් පෙනුණා. 1400px වෙනම window එකකින් පරීක්ෂා කළා. ESLint සහ TypeScript නැවත exit 0.
- 1400px දී `xl:text-8xl` කියන පිළිතුර නිවැරදියි. ඊළඟට heading එකේ අකුරු සහ පසුබිම අතර වර්ණ වෙනස වැඩි කරමු.
- පියවර 2 සඳහා [පාට මාරු කර බලන උදාහරණය](learning/04-contrast.html) සහ [screenshot එක](learning/04-contrast.png) එකතු කළා. Node.js මඟින් වර්ණ අගයන් හතරම local Tailwind theme එකට ගැළපෙන බව තහවුරු කළා. Edge එකේ මුල් පෙනුම සහ checkbox සංයෝජන හතරම පරීක්ෂා කළා. හතරේම class නම් සහ පාට නිවැරදියි. ප්‍රතිඵල ලැබුණු පසු Edge වසා දැමීමේදී console error එකක් වාර්තා වුණා. Packages එකතු කළේ නැහැ.
- ඔයා `app/page.tsx` එකේ heading එකට `text-indigo-600 bg-indigo-100` යෙදුවා. Local server එකෙන් HTTP 200 ලැබුණා. HTML සහ CSS දෙකේම පාට දෙක සහ responsive font sizes පහ තිබුණා. CSS එකේ hex අගයන් අනුව contrast ratio එක 5.25:1 පමණයි. ESLint සහ TypeScript exit 0.
- පියවර 3 දී ඔයා `p-10` සහ `p-4` දෙකම ඉවත් කරලා button එකට `px-8 py-4` යෙදුවා. වටේ තියෙන div එකේ දැන් top margin එකක් නැහැ.
- පියවර 4 දී project එකේ Tailwind compiler එකෙන් යෝජිත classes හතර පරීක්ෂා කළා. Hover පාට, 105% scale, transition සහ 300ms කාලය සඳහා CSS ලැබුණා. Packages එකතු කළේ නැහැ.
- ඔයාගේ `hover:bg-blue-800` class එක localhost page එකේ Edge මඟින් පරීක්ෂා කළා. `disabled` තිබුණත් mouse එකෙන් නිල් පාට තද වුණා. Touch simulation එකේදී `(hover: hover)` false නිසා පාට වෙනස් වුණේ නැහැ. පසුව `app/page.tsx` තුළ `motion-safe:hover:scale-105 motion-safe:transition motion-safe:duration-200` එකතු කරලා තිබුණා. අවසාන animation එක browser එකේ වෙනම මැනලා නැහැ.

## Lesson 03 — Hero Section

- ඔයා `app/page.tsx` එකේ `<main>` ඇතුළේ `LearnVision AI` heading එකත් ඊට පහළින් `Turn your PDFs into videos.` paragraph එකත් නිවැරදිව ලියලා තියෙනවා.
- `npm.cmd run lint` සහ `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` දෙකම exit 0. Node.js fetch පරීක්ෂාවේදී localhost වෙතින් HTTP 200 ලැබුණා. HTML එකේ heading සහ paragraph පිළිවෙළ නිවැරදියි. පෙනුම browser එකේ වෙනම පරීක්ෂා කළේ නැහැ.
- නැවත පරීක්ෂා කළ විට HTTP 200 ලැබුණා. Paragraph එකේ `text-2xl text-blue-600 text-center p-5` සහ අදාළ CSS rules හතරම තිබුණා. ESLint සහ TypeScript දෙකම exit 0.
- `docs/learning/03-hero-section.md` එකතු කළා. Packages එකතු කළේ නැහැ. ඔයා `app/page.tsx` එකේ paragraph එකට පසුව Get Started button එක ලියලා තියෙනවා.
- Button එක මුලින් පරීක්ෂා කළ විට local server එකෙන් HTTP 200 ලැබුණා. HTML එකේ `type="button"`, `disabled` සහ styles හතරක් තිබුණා.
- ඔයා `p-4` එකතු කළ පසු Node.js මඟින් `app/page.tsx` පරීක්ෂා කළා. Classes 5/5 නිවැරදියි. Button එකට යොදන `text-center` ගැන ප්‍රශ්නයට දුන් පිළිතුර නිවැරදියි.
- ඔයා button එක වටේ `<div className="flex justify-center">` එකතු කළා. නැවත ESLint සහ TypeScript දෙකම exit 0. Edge headless භාවිතයෙන් ගත් 1100 × 650 screenshot එකේ button එකේ වම් හා දකුණු දෙපසම 491 px තිබුණා. Button එක තිරස්ව මැද බව තහවුරු කළා.
- Button එක තවම `disabled`. Mobile පෙනුම පරීක්ෂා කළේ නැහැ. කහ පසුබිමේ කොළ අකුරු වෙන්කර කියවන්න අමාරුයි. ඊළඟට යෝජිත Lesson 04 දී කුඩා screen එකකට ගැළපෙන අකුරු ප්‍රමාණ සහ කියවන්න පහසු පාට ඉගෙනගමු.

## Lesson 02 — React component සහ Tailwind CSS

- ඔයා `app/page.tsx` එකේ starter content වෙනුවට `Learn Vision AI` කියන එකම H1 එක තැබුවා. `text-7xl font-bold text-blue-600` භාවිත කළා. අනෙක් starter කොටස් නැති නිසා page එකේ පෙනෙන්නේ heading එක විතරයි.
- `git diff HEAD -- app/page.tsx` වලින් වෙනස්කම් බැලුවා. Node.js fetch සහ assertions මඟින් `http://localhost:3000/` වෙතින් HTTP 200, H1 එකක් සහ අදාළ CSS rules තුනම තහවුරු කළා. `--color-blue-600` අගය `#155dfc`. Browser එකේ පෙනුම වෙනම පරීක්ෂා කළේ නැහැ.
- `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` exit 0. `npm.cmd run lint` exit 0, errors 0, warnings 1. පළමු පේළියේ `Image` භාවිත වෙන්නේ නැහැ.
- දෙවැනි පරීක්ෂාවේදී `Image` import එක ඉවත් කරලා තිබුණා. ESLint සහ TypeScript දෙකම exit 0, errors 0, warnings 0. Code එකේ `text-green-600 text-7xl font-bold text-center` හරි. `bg-green-100` නිසා background එක ලා කොළ පාටයි. මේ වෙනස browser එකේ පරීක්ෂා කළේ නැහැ.
- අවසාන පරීක්ෂාවේදී `bg-yellow-400 p-10 rounded-full` වෙනස්කම් තුනම හරි. Node.js fetch සහ assertions මඟින් localhost වෙතින් HTTP 200, එක H1 එකක් සහ classes හතටම CSS rules ලැබුණා. ESLint සහ TypeScript දෙකම exit 0, errors 0, warnings 0. Browser එකේ පෙනුම වෙනම පරීක්ෂා කළේ නැහැ.
- අලුත් file එක `docs/learning/02-home-heading.md`. Packages හෝ architecture වෙනස්කම් නැහැ. නමේ අමතර හිස්තැන Lesson 03 පළමු අභ්‍යාසයේදී ඉවත් කරමු.

## [Lesson 01](learning/01-environment.md) — පරිසරය සූදානම් කිරීම

## පරීක්ෂා කළ දේ

- `D:\my_projects\video_teacher` තුළ `forntend` නමින් දැනටමත් Next.js App Router project එකක් තියෙනවා. `git status --short --branch` අනුව ආරම්භයේදී branch එක `master`, වෙනස්කම් නැහැ. මුල් commit එක `9eeb38f`. `package-lock.json` Git එකේ තියෙනවා.
- VS Code 1.151.0, Git 2.55.0.windows.3, Node.js 24.18.0, npm 12.0.1. Install කරලා තියෙන Next.js package එක ඉල්ලන Node.js version එක `>=20.9.0`. දැනට ඒ අවශ්‍යතාව සපුරනවා.
- `npm.cmd ls --depth=0` සාර්ථකයි. Next.js 16.5.3, React සහ React DOM 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.3 සහ ESLint 10.17.0 තියෙනවා. TypeScript strict mode සක්‍රියයි.
- Windows user account එකේ `py -0p` මඟින් Python 3.12 හමු වුණා. Python executable එකෙන් 3.12.10, pip 26.2.1 සහ `venv --help` පරීක්ෂා කළා. Virtual environment එකක් තවම හදලා නැහැ.
- Docker CLI 29.6.2 සහ Compose v5.3.1 versions ලැබුණා. Docker engine එක හෝ containers පරීක්ෂා කළේ නැහැ.

## වෙනස්කම්

අලුතින් packages install කළේ නැහැ. Application code, Git history සහ dependency files ඒ විදිහටම තබාගෙන, දැනට තියෙන repository එකේ documentation එකතු කළා.

| තත්ත්වය | Files |
| --- | --- |
| යාවත්කාලීන කළා | `AGENTS.md`, `README.md` |
| අලුතින් හැදුවා | `docs/PROJECT_PLAN.md`, `docs/PROGRESS.md`, `docs/learning/01-environment.md` |
| අලුතින් හැදුවා | `docs/architecture/SYSTEM_ARCHITECTURE.md`, `docs/architecture/DATABASE_DESIGN.md`, `docs/architecture/SECURITY.md`, `docs/decisions/001-existing-workspace.md` |

## සැබෑ test ප්‍රතිඵල

| පරීක්ෂණය | ප්‍රතිඵලය |
| --- | --- |
| `node -p "require('./package.json').scripts.dev"` | `next dev` |
| `npm.cmd run lint` | exit 0 |
| `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` | exit 0 |
| Node.js fetch + assertions, `http://localhost:3000/` | 200 OK, starter title සහ H1 ගැළපුණා |

## සීමා සහ ඉදිරි වැඩ

- Sandbox එකේ Git ownership සහ localhost access ගැටලු නිසා සාමාන්‍ය Windows account එකෙන් නැවත පරීක්ෂා කළා. Global Git settings වෙනස් කළේ නැහැ. `python` WindowsApps වෙත යොමු වෙන නිසා Windows Terminal එකේ Python Launcher එක භාවිත කරන්න.
- `psql`, `ffmpeg`, `ffprobe` commands PATH එකෙන් හමු වුණේ නැහැ. වෙනත් ස්ථානයක හෝ container එකක තිබෙන්න පුළුවන්. අද Next.js පාඩමට ඒවා අවශ්‍ය නැහැ.
- දැනට වැඩ කරන dev server එකට request එකක් යැව්වා. අලුතින් server එක start කිරීම, browser layout, production build සහ LearnVision features පරීක්ෂා කළේ නැහැ.
- [දැනට තියෙන folder එක තබාගැනීමේ තීරණය](decisions/001-existing-workspace.md) අනුව monorepo migration එක පසුව අනුමැතියට තබා තියෙනවා.
- Python virtual environment සහ Python fundamentals ඉදිරියේදී වෙනම පාඩම්වලින් කරමු.
