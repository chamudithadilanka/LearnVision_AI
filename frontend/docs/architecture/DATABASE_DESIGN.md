# Database සැලැස්ම

තවම database එකක්, schema එකක් හෝ migration එකක් හදලා නැහැ. අද තියෙන starter page එකට ඒවා අවශ්‍ය නැහැ.

යෝජිත සම්බන්ධතා ඉතා සරලව මෙහෙමයි.

- එක user කෙනෙකුට documents කිහිපයක් තියෙන්න පුළුවන්.
- එක document එකකට pages කිහිපයක් තියෙනවා. Text කොටස්වල මුල් පිටු අංක රඳවාගන්නවා.
- Document එකකින් lessons හදන්න පුළුවන්. Lesson එකෙන් storyboard එකත් එහි scenes සහ video එකත් සොයාගන්න පුළුවන් වෙන්න ඕන.

PostgreSQL වෙනස්කම් සඳහා NestJS පැත්තේ Prisma migrations එකම මූලාශ්‍රය ලෙස යෝජනා කරනවා. Vector search එකේදීත් අයිතිය පරීක්ෂා කළ document එකට සීමා කරන්න ඕන. Tables සහ indexes හදන අවස්ථාවේදී ඒවායේ නීති සහ tests එකතු කරමු.
