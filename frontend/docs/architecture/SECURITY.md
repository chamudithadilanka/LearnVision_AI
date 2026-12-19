# ආරක්ෂාව සහ අවදානම්

දැනට පරීක්ෂා කළේ local Next.js starter එක පමණයි. මේ ලැයිස්තුව ඉදිරියේදී ක්‍රියාත්මක කර පරීක්ෂා කරන්න ඕන සැලැස්මක්.

| අවදානම | සැලසුම් කරන පාලනය සහ පරීක්ෂණය |
| --- | --- |
| API key එක browser එකට හෝ Git වෙත යාම | Secrets server එකේ තබා client bundle, logs සහ commit එක පරීක්ෂා කරන්න |
| වෙනත් user කෙනෙකුගේ document එකක් කියවීම | API, retrieval සහ download හැම තැනම ownership බලන්න. Users දෙදෙනෙකුගෙන් test කරන්න |
| වැරදි හෝ අධික බරක් දෙන PDF | Signature, size, pages සහ processing time සීමා කරන්න. Invalid සහ හිස් files ප්‍රතික්ෂේප කරනවාද බලන්න |
| PDF එක ඇතුළේ හොරාට දාපු instructions | PDF text දත්ත ලෙස පමණක් ගන්න. Tool calls හෝ external actions ඇති නොවන බව test කරන්න |
| අනාරක්ෂිත AI output | Schema සහ asset permissions පරීක්ෂා කරන්න. AI ලියන code run කරන්න එපා |
| Private video link එක පිටතට යාම | Private storage සහ කෙටි කාලීන signed URLs යොදා කල් ඉකුත් වූ links පරීක්ෂා කරන්න |
