# Contributing to StackLab

Start with the [local setup](README.md#quick-start). Fork the repository, create a branch for one change and open a pull request describing what the learner will see.

- For a ticket, update public/tickets.js and matching discovery and trace entries in public/journey.js. Keep event counts aligned.
- For a system design exercise, see public/data.js and public/art.js. Keep stated goals consistent with the model.
- Provide Arabic and English text separated by a vertical bar. Include a primary source and label fictional numbers.
- Add a regression case, run `node --test`, and check both languages on a narrow screen. For runner edits, also test a syntax error, a timeout and a successful run.
- Use fictional data. Keep credentials and private logs out of issues, tests and screenshots.

## المساهمة بالعربي

اعمل نسخة Fork وفرع للتعديل. اكتب وصف للتجربة اللي هتتغير للمتعلّم. لو هتضيف تذكرة ضيف سجل الأحداث والشرح باللغتين، واختبار يكشف العطل قبل الإصلاح. وضّح الأرقام الافتراضية واربط بالمصدر الأصلي. شغّل الاختبارات وراجع اتجاه النص على الموبايل قبل فتح طلب دمج. متضيفش بيانات عملاء أو مفاتيح خاصة.
