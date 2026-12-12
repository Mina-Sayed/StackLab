# StackLab

**Learn production engineering in Arabic and English by fixing a fictional booking platform.**

[العربية](#العربية) · [Contributing](CONTRIBUTING.md) · [MIT license](LICENSE)

Join Orbit Stay for a shift. Trace a search response that arrived late, reproduce it with a failing test, write a JavaScript fix, and decide whether to promote a canary. Roll it back if errors spike, then write the incident review.

## Quick start

From the repository root, run the following command with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory public
```

Open [localhost:8080](http://localhost:8080). Select English in the header to switch from Arabic. No install, build, account or API key is required. Serve only the public directory on a dedicated origin. Use a modern browser with Web Workers enabled.

## Your first shift

1. Open **Studio → Frontend → Inspect logs**. Step through the two responses.
2. Open the editor and run the starter tests. Two fail because late responses overwrite the current destination.
3. Edit the function body, try your own JSON, and rerun the suite. The worked example is optional.
4. Review the change, inject a failed rollout, roll back, then promote a healthy canary and save your debrief.

| Team | Engineering decision |
| --- | --- |
| Frontend | Ignore stale search responses |
| Backend | Keep payment retries idempotent |
| Mobile | Preserve unacknowledged offline requests |
| Security | Enforce branch permissions on every read |
| Database | Route reads according to replica progress |
| DevOps | Block unsafe release promotion |
| QA | Detect overlapping stays with half-open intervals |

**Labs** contains six additional system design simulations. **Case studies** links to original engineering publications. Company references are educational and imply no affiliation. External publications retain their own terms.

## Tests

Run `node --test` with Node.js 22 or newer. The suite checks 33 reference cases, reproduces each starter bug, and validates the six lab defaults and target states. Browser interactions need separate manual checks.

## What runs where

The browser executes JavaScript exercises in a disposable worker inside a sandboxed frame. Use only trusted snippets and fictional inputs. The timeout cannot guarantee protection against resource exhaustion. No server runs learner code. CI, incidents, team messages, metrics and deployments are simulated. Browser storage retains code, scores and notes on this device. Clear site data to reset them.

## العربية

منصة لتعلّم هندسة البرمجيات بالتجربة. هتستلم تذكرة في شركة حجوزات تدريبية، تتبّع العطل، وتكتب إصلاح وتشغّل الاختبارات. بعدها هتراجع التعديل وتجرّب النشر التدريجي والتراجع وتكتب تقرير الحادث.

شغّل أمر Python الموجود فوق من مجلد المشروع وافتح [المنصة محليًا](http://localhost:8080). ابدأ من «الشركة» واختار فريق الواجهة. افتح سجل العطل وشغّل الكود الأول قبل ما تعدّله عشان تعرف إيه اللي فشل وليه.

الكود بيتنفّذ داخل المتصفح. النشر والمؤشرات ورسائل الفريق محاكاة. استخدم بيانات تجريبية فقط، وتجنّب تشغيل كود مجهول المصدر. تقدّمك وملحوظاتك محفوظين على نفس المتصفح.

للمشاركة راجع [دليل المساهمة](CONTRIBUTING.md). المشروع مفتوح المصدر برخصة [MIT](LICENSE).
