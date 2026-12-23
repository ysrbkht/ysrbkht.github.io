# Quran Apps website

Static site for GitHub Pages (no build step).

```
index.html
assets/css/style.css     design
assets/js/app.js         texts (T) and download links (LINKS)
assets/img/…             screenshots and app icons
assets/fonts/…           Vazirmatn + Noto Kufi Arabic (woff2)
```

## ویرایش لینک‌ها
همهٔ لینک‌ها در بالای `assets/js/app.js`، در شیء `LINKS` هستند (`azkarIos`، `azkarAndroid`، `quranWindows`، …). لینکی که خالی بماند، در صفحه به‌صورت غیرفعال دیده می‌شود.

## ویرایش متن‌ها
متن‌ها در همان فایل، در شیء `T`، هرکدام سه‌ستونی‌اند: `[فارسی، عربی، انگلیسی]`. متن‌های صفحه‌های حقوقی در شیء `D` پایین همان فایل‌اند.

## پس از هر تغییر
شمارهٔ `?v=` انتهای لینک `style.css` و `app.js` را در همهٔ صفحه‌ها یکی زیاد کنید (مثلاً `?v=8`)، وگرنه مرورگر نسخهٔ قدیمی را از حافظه می‌خواند.

## انتشار
1. همهٔ فایل‌ها را در ریشهٔ مخزن گیت‌هاب بگذارید.
2. Settings > Pages > Deploy from a branch > main / (root).
3. دامنه: در همان صفحه در Custom domain بنویسید. گیت‌هاب خودش فایل `CNAME` را می‌سازد. رکوردهای DNS را از راهنمای رسمی GitHub Pages بگیرید.
