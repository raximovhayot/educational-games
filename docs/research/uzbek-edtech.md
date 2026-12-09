# What to build for learners in Uzbekistan

Research notes from December 2026, used to pick the subjects, topics and
mechanics of the games in this app. All games are original; nothing is copied
from another product.

## What we found

**1. Maths is a national priority, and the gap is large.**
In PISA 2022, Uzbekistan's first PISA, 15-year-olds averaged 364 in maths
(OECD about 472), 336 in reading and 355 in science. Only about 19% could turn
a simple real situation into maths (OECD: 69%), and only 14% could find the
main idea of a text (OECD: 74%). The president called the results a sign that
reform is urgently needed. Since 2020 maths has had its own presidential
programme (specialised maths schools, olympiads, a national maths certificate),
and maths is one of the three mandatory subjects in both the school-leaving
exams and the university entrance test.
Sources: [kursiv.media on PISA 2022](https://uz.kursiv.media/2023-12-07/skolko-ballov-nabral-uzbekistan-v-pisa-2022/),
[kun.uz: President on PISA](https://kun.uz/en/news/2024/02/06/2022-pisa-resuls-show-urgent-need-for-educational-reforms-in-uzbekistan-president-mirziyoyev),
[kun.uz: 2020 maths resolution](https://kun.uz/en/news/2020/05/08/uzbekistan-to-improve-quality-of-education-in-mathematics-international-mathematics-prizewinners-to-be-paid-50-thousand),
[gov.uz: 2026/27 admission test](https://gov.uz/en/edu/news/view/142572).

**2. Things are moving, and gamified practice works there.**
In PISA 2025, science rose to 438 (48th of 91), up about 83 points.
A UNICEF pilot in 17 Tashkent schools put a gamified maths platform in one
weekly Grade 5 lesson for 12 weeks; those students improved maths skills by
16.9% and arithmetic fluency by 10.2% more than the comparison group.
Sources: [gov.uz: PISA 2025 results](https://gov.uz/en/edu/news/view/216458),
[UNICEF: Transforming maths learning in Uzbekistan](https://www.unicef.org/innovation/reports/transforming-maths-learning-uzbekistan).

**3. The curriculum is being rewritten around applying knowledge.**
The new national curriculum (with UNICEF and Cambridge) moves from memorisation
to applying knowledge, problem-solving and critical thinking, with new
textbooks due by 2027.
Sources: [kun.uz: Cambridge and UNICEF reform](https://kun.uz/en/news/2026/02/27/uzbekistan-partners-with-cambridge-and-unicef-for-total-school-curriculum-reform),
[UNICEF Uzbekistan: curriculum reform](https://www.unicef.org/uzbekistan/en/press-releases/curriculum-reform-stepped-uzbekistan-unique-national-uzbekistan-curriculum-aims).

**4. Mental arithmetic is a hugely popular after-school activity.**
Tashkent has many dedicated mental-arithmetic (abacus) centres and franchises,
and kindergartens advertise it as a feature; business directories list it as
its own category.
Sources: [yellowpages.uz: mental arithmetic in Tashkent](https://www.yellowpages.uz/en/rubric/mental-arithmetic/tashkent),
[afisha.uz](https://www.afisha.uz/ru/children/2017/02/17/aloha).

**5. Children's online education is the fastest-growing edtech segment.**
In 2024 it grew about 11x to roughly 28% of the Uzbek edtech market; IT
courses, Russian and English, and maths platforms grew fastest.
Source: [spot.uz: edtech rise](https://www.spot.uz/ru/2025/07/01/edtech-rise/).

**6. Uzbek language and the two alphabets matter.**
Since 2025 every school leaver must pass a state-language exam, and the native
language is a mandatory entrance-test subject. Uzbek has been moving from
Cyrillic to Latin since 1993 and both scripts are still everywhere; a 2026 bill
(passed by the lower house, pending in the Senate) would change the Latin
alphabet again (sh → ş, ch → ç, oʻ → ö, gʻ → ğ).
Sources: [kun.uz: Uzbek exam mandatory](https://kun.uz/en/news/2025/02/27/uzbek-language-exam-becomes-mandatory-for-all-school-graduates),
[Times of Central Asia: alphabet reform](https://timesca.com/uzbekistan-alphabet-reform-latin-cyrillic/).

**7. Heritage is a natural hook.**
Al-Khwarizmi, whose book gave us the word "algebra" and whose name gave us
"algorithm", was from Khorezm in today's Uzbekistan.

## What we built from it

| Game | Why | Mechanic |
| --- | --- | --- |
| **Mental arithmetic** (Mental arifmetika) | Finding 4, and arithmetic fluency from finding 2 | A bead frame you operate by tapping beads: place value, friends of 5 and 10, then flash sums done in your head |
| **Fractions on the number line** (Kasrlar sonlar oʻqida) | Grade 5–6 core topic; finding 1's "turn a situation into maths" gap | Drag a marker on a number line, choose how many parts to cut each whole into; ends with a real-life walk-to-school problem |
| **Balance the scale**, now in Uzbek | Algebra, a mandatory exam topic | The existing lesson, translated, plus a closing step on al-Khwarizmi (finding 7) |
| **Alifbo: Cyrillic to Latin** | Finding 6 | Build each Cyrillic word in Latin from letter tiles; teaches sh, ch, oʻ, gʻ, q/k, x/h, yo/yu/ya, ye, and the stop mark |

The whole app is now in **Uzbek (Latin script) by default, with English** as a
one-tap switch.

## Ideas for next

- A reading game for the "main idea" gap (finding 1): short Uzbek texts where you drag the sentence that sums it up.
- A History of Uzbekistan timeline game (mandatory exam subject): drag events onto a timeline.
- Times tables and long multiplication on the bead frame (more mental arithmetic levels).
- If the alphabet bill becomes law, an Alifbo level for the new letters.
- Russian and Karakalpak interface languages.
