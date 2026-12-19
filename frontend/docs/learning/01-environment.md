# 1. Phase 01 · Lesson 01 — Next.js project එකක් run වෙන්නේ කොහොමද?

## 2. අද හදන දේ

දැනට තියෙන Next.js starter එක run කරන්න පුළුවන් පරිසරයක් තියෙනවද පරීක්ෂා කරමු. ඊට පස්සේ JavaScript එක පේළියකින් npm කියවන command එක හොයමු. මේ පාඩමට UI එක වෙනස් කරන්න අවශ්‍ය නැහැ.

## 3. මේක ඉගෙනගන්නේ ඇයි?

හිතන්න ඔයා Terminal එකේ `npm.cmd run dev` ලිව්වා කියලා. npm එකට ඔයා හදන website එක හොයාගන්න පුළුවන් වෙන්නේ නිවැරදි folder එකේ ඉඳන් command එක run කළොත්. මේ සම්බන්ධය දැනගත්තම error එකක් ආවොත් මුලින්ම බලන්න ඕන තැන ඔයා දන්නවා.

## 4. Tools හඳුනාගනිමු

| Tool | කරන වැඩේ |
| --- | --- |
| VS Code | Project එකේ files කියවන්න සහ code ලියන්න පුළුවන් editor එක |
| Terminal / PowerShell | VS Code තුළ commands ලියන තැන Terminal එකයි. ඒ commands තේරුම් අරගෙන ක්‍රියාත්මක කරන program එක මෙතැන PowerShell |
| Git | වෙනස්කම් සටහන් තබන tool එක. තෝරාගත් වෙනස්කම් එක වරක් සටහන් කරන එකට commit එකක් කියනවා |
| Node.js | Browser එකෙන් පිටත JavaScript run කරනවා |
| npm | Project එක භාවිත කරන packages සහ scripts කළමනාකරණය කරනවා |
| React | Screen එකේ කොටස් හදන library එකක්. එවැනි කොටසකට component එකක් කියනවා |
| Next.js | React භාවිතයෙන් website එකක් හදන්න උදව් කරන framework එකක්. URL එකට අදාළ page එක තෝරා දෙන්නත් එයට පුළුවන් |
| TypeScript | JavaScript ලියද්දී දත්ත වර්ග වැරදිලාද කියලා කලින්ම හඳුනාගන්න උදව් කරනවා |
| Tailwind CSS | HTML elements වලට class names දාලා පාට, ප්‍රමාණ සහ පරතර සකසන්න පුළුවන් |
| ESLint | Code එකේ පොදු වැරදි සහ නීති කඩවීම් සොයනවා |
| Python / pip / venv | පසුව PDF කියවන්න Python භාවිත කරමු. pip packages දානවා. venv එකෙන් project එකකට වෙනම Python පරිසරයක් හදනවා |
| Docker / Compose | පසුව database වගේ services වෙන වෙනම containers තුළ run කරන්න සහ ඒවා එකට පාලනය කරන්න පුළුවන් |
| psql / FFmpeg / FFprobe | පසුව PostgreSQL සමඟ වැඩ කරන්න, videos හදන්න සහ media files පරීක්ෂා කරන්න භාවිත කරන tools |

## 5. අද architecture එක

```text
PowerShell → npm.cmd run dev → package.json → next dev
Browser    → http://localhost:3000/ → Next.js → layout.tsx + page.tsx
```

පළමු පේළියෙන් server එක පටන් ගන්නවා. දෙවැනි පේළියෙන් browser එක page එක ඉල්ලනවා. `localhost` කියන්නේ ඔයාගේම computer එක. `3000` තමයි මෙහි server එක ඉල්ලීම් භාරගන්න port එක.

## 6. Files හොයාගනිමු

```text
D:\my_projects\video_teacher\
└── forntend\             ← Git repository එක සහ npm project එක
    ├── app\
    │   ├── layout.tsx    ← සියලු pages වටා ඇති පොදු සැකැස්ම
    │   ├── page.tsx      ← / ලිපිනයේ home page එක
    │   └── globals.css   ← පොදු styles
    ├── public\           ← images වගේ static files
    ├── package.json      ← scripts සහ අවශ්‍ය packages
    ├── package-lock.json ← npm තෝරාගත් නිශ්චිත versions
    ├── node_modules\     ← install කළ packages
    ├── .next\            ← Next.js ස්වයංක්‍රීයව හදන files
    └── docs\             ← පාඩම් සහ project සැලැස්ම
```

Folder එකේ සැබෑ නම `forntend`. එය ඒ විදිහටම ලියන්න. `node_modules` සහ `.next` ඇතුළේ files අතින් edit කරන්න එපා.

ඉදිරියේදී එකම Git repository එකක applications කිහිපයක් තබන ක්‍රමයට යන්න පුළුවන්. ඒකට monorepo එකක් කියනවා. එහි යෝජිත `apps/web` website එකටත්, `apps/api` server එකටත්, `apps/ai-service` PDF සහ AI වැඩවලටත්, `apps/video-renderer` MP4 හදන්නත් වෙන් වෙනවා. මේ folders තවම හදලා නැහැ.

## 7. Commands තේරුම් ගනිමු

VS Code එකේ **Terminal → New Terminal** තෝරන්න. පහත commands එකින් එක ලියන්න. Command එකක් ලියා Enter ඔබන්න.

මුලින් `Set-Location` වලින් නිවැරදි folder එකට යන්න. `Get-Location` වලින් දැන් ඉන්න තැන බලන්න. `Get-ChildItem -Force` වලින් hidden files ඇතුළුව ඒ folder එකේ තියෙන දේ බලන්න.

```powershell
Set-Location 'D:\my_projects\video_teacher\forntend'
Get-Location
Get-ChildItem -Force
```

`git status` වලින් branch එක සහ තවම commit කරලා නැති වෙනස්කම් බලන්න. `git log -1` වලින් අවසන් commit එක බලන්න. `git ls-files` වලින් lockfile එක Git මඟින් සටහන් කරගෙන තියෙනවද බලන්න.

```powershell
git status --short --branch
git log -1 --oneline
git ls-files -- package-lock.json
```

`--version` වලින් tool එකේ version එක ලැබෙනවා. `npm.cmd ls --depth=0` වලින් project එක කෙළින්ම භාවිත කරන packages බලන්න. `py -0p` වලින් Python installations බලන්න. `py -3.12` වලින් ඒ අතරින් 3.12 තෝරනවා. `-m` යොදන්නේ Python module එකක් run කරන්න. `venv --help` උදව් විස්තර පමණක් පෙන්වනවා.

```powershell
code --version
git --version
node --version
npm.cmd --version
npm.cmd ls --depth=0
py -0p
py -3.12 --version
py -3.12 -m pip --version
py -3.12 -m venv --help
docker --version
docker compose version
```

දැනටමත් `.git`, `package.json`, lockfile එක සහ installed packages තියෙනවා. ඒ නිසා අලුත් project එකක් හෝ Git repository එකක් මෙතැන හදන්න අවශ්‍ය නැහැ.

## 8. පළමු JavaScript පරීක්ෂණය

මුලින් `package.json` file එක VS Code එකෙන් විවෘත කරලා `scripts` යටතේ `dev` හොයන්න. පහත command එකෙන් ලැබෙන උත්තරය කලින් හිතලා බලන්න.

`node -p` මඟින් quotes ඇතුළේ JavaScript expression එක run කරලා උත්තරය Terminal එකේ පෙන්වනවා.

```powershell
node -p "require('./package.json').scripts.dev"
```

## 9. Code එක කොටස්වලට බෙදමු

1. `./` කියන්නේ දැන් ඉන්න folder එක.
2. `require('./package.json')` මඟින් file එක කියවලා JavaScript එකෙන් භාවිත කළ හැකි object එකක් ලබාගන්නවා. Object එකක නම් සහ ඒවාට අදාළ අගයන් තියෙනවා.
3. `.scripts` මඟින් ඒ object එකෙන් scripts කොටස තෝරනවා.
4. `.dev` මඟින් එහි dev නමට අදාළ අගය ගන්නවා.

දැන් `app/page.tsx` විවෘත කරලා `export default function Home()` හොයන්න. `function Home()` කියන්නේ Home නමින් function එකක් නිර්වචනය කරනවා කියන එක. `export default` නිසා Next.js එකට මේ file එකේ ප්‍රධාන component එක හඳුනාගන්න පුළුවන්. `return` පසුව තියෙන්නේ screen එකේ පෙන්වන කොටස. ඒ තුළ `<h1>` කියන්නේ ප්‍රධාන මාතෘකාව. දැනට code එක කියවීම පමණක් කරන්න.

## 10. Run කරමු

මුලින් [http://localhost:3000](http://localhost:3000) බලන්න. Starter page එක පෙනෙනවා නම් දැනටමත් server එක වැඩ. Server එක නතර කරලා තියෙන වෙලාවක විතරක් පහත command එකෙන් npm එකට dev script එක ක්‍රියාත්මක කරන්න කියන්න.

```powershell
npm.cmd run dev
```

Terminal එක විවෘතව තබා එහි **Local** ලිපිනය browser එකෙන් බලන්න. ඔයාම පටන් ගත්ත server එක නතර කරන්න එම Terminal එකේ Ctrl+C ඔබන්න.

## 11. බලාපොරොත්තු වන ප්‍රතිඵල

JavaScript පරීක්ෂණයෙන් `next dev` පෙන්වනවා. ඒක command එකේ නම කියවීමක් විතරයි. Server එක වැඩ කරන විට browser tab එකේ **Create Next App** සහ page එකේ **To get started, edit the page.tsx file.** පෙනෙන්න ඕන.

## 12. Tests

එකම folder එකේ වෙනත් Terminal එකක් භාවිත කරන්න. පළමුව ESLint rules පරීක්ෂා කරමු. දෙවනුව TypeScript compiler එකෙන් types පරීක්ෂා කරමු. `--noEmit` නිසා JavaScript output ලියන්නේ නැහැ. `--incremental false` නිසා මේ run එකට TypeScript cache එකක් ලියන්නේ නැහැ. එක් එක් command එකට පස්සේ `$LASTEXITCODE` වලින් අවසන් program එක සාර්ථකව අවසන් වුණාද බලන්න.

```powershell
npm.cmd run lint
$LASTEXITCODE
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
$LASTEXITCODE
```

Server එක port 3000 මත වැඩ කරන විට පහත කුඩා automated test එකත් run කරන්න පුළුවන්. `node -e` JavaScript run කරනවා. `fetch` page එක ඉල්ලනවා. `assert.equal` status එකත් `assert.match` HTML එකේ title සහ heading එකත් පරීක්ෂා කරනවා. මේ test එක අදාළ වෙන්නේ අද තියෙන starter එකට විතරයි.

```powershell
node -e "const assert = require('node:assert/strict'); fetch('http://localhost:3000/', {signal: AbortSignal.timeout(30000), redirect: 'error'}).then(async response => {console.log(response.status, response.statusText); assert.equal(response.status, 200); const html = await response.text(); assert.match(html, /<title>Create Next App<\/title>/); assert.match(html, /<h1[^>]*>To get started, edit the[\s\S]*?page\.tsx[\s\S]*?<\/h1>/); console.log('Starter title and heading passed')})"
```

## 13. ලැබුණු ප්‍රතිඵල

- npm script එක කියවද්දී `next dev` ලැබුණා.
- ESLint සහ TypeScript දෙකටම exit code `0` ලැබුණා. එම checks දෙක pass වුණා.
- දැනට වැඩ කරන server එකෙන් `200 OK` සහ `Starter title and heading passed` ලැබුණා. Browser එකේ පෙනුම හෝ production build එක මෙයින් පරීක්ෂා වෙන්නේ නැහැ.

## 14. Error එකක් ආවොත්

| පණිවිඩය | මුලින් බලන්න |
| --- | --- |
| `ENOENT` හෝ `Cannot find module './package.json'` | `Get-Location` බලන්න. `video_teacher` තුළ නම් 7 වෙනි කොටසෙන් නිවැරදි folder එකට යන්න |
| `npm.ps1 cannot be loaded` | PowerShell settings වෙනස් නොකර `npm.cmd` භාවිත කරන්න |
| `Unable to acquire lock` | දැනට වැඩ කරන dev server එකේ Terminal එක බලන්න. Lock file එක මකන්න එපා |
| `ECONNREFUSED` | Server එක වැඩද සහ Local URL එකේ port එක හරිද බලන්න |
| `python` ලිව්වම Store එක විවෘත වෙනවා | Python Launcher එකෙන් `py -3.12 --version` භාවිත කරන්න |

## 15. ඔයාගේ අභ්‍යාසය

8 වෙනි කොටසේ command එකේ අවසාන `.dev` වෙනුවට `.lint` ලියන්න. Enter ඔබන්න කලින් ප්‍රතිඵලය ලියාගන්න. ඊට පස්සේ run කරලා හරිද බලන්න. මෙය කිසිම file එකක් වෙනස් කරන්නේ නැහැ.

## 16. පුහුණු ප්‍රශ්න

1. `video_teacher` වෙනුවට `forntend` ඇතුළට ගියේ ඇයි?
2. `node -p` මඟින් script එක කියවන එක සහ `npm.cmd run dev` අතර වෙනස මොකක්ද?
3. Home page එකේ ප්‍රධාන මාතෘකාව හොයන්නේ මොන file එකේද?

## 17. සටහන

Versions, tests සහ තවම කරලා නැති දේවල් [PROGRESS.md](../PROGRESS.md) තුළ තියෙනවා.

## 18. මෙතැනින් නවතිමු

අභ්‍යාසයෙන් ලැබුණු output එක සහ ඔයාගේ පිළිතුරු එවන්න. Lesson 02 ආරම්භ කරන්නේ ඔයා අනුමත කළ පසුවයි.
