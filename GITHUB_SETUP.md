# دليل رفع المشروع على GitHub

## الخطوات:

### 1. إنشاء مستودع جديد على GitHub
- اذهب إلى https://github.com
- اضغط على `+` → `New repository`
- اسم المستودع: `vehicle-watchlist-manager`
- اختر Public أو Private
- لا تقم بتهيئة README أو .gitignore

### 2. في Terminal، انتقل لمجلد المشروع:
```bash
cd my-react-app
```

### 3. تهيئة Git (إذا لم يكن موجود):
```bash
git init
```

### 4. إضافة جميع الملفات:
```bash
git add .
```

### 5. عمل Commit أولي:
```bash
git commit -m "Initial commit: Vehicle Watchlist Management Tool"
```

### 6. إضافة Remote (استبدل USERNAME باسمك على GitHub):
```bash
git remote add origin https://github.com/USERNAME/vehicle-watchlist-manager.git
```

### 7. رفع المشروع:
```bash
git branch -M main
git push -u origin main
```

### 8. إذا طُلب منك إدخال بيانات:
- Username: اسم المستخدم على GitHub
- Password: استخدم Personal Access Token (ليس كلمة المرور العادية)

---

## كيفية إنشاء Personal Access Token:

1. اذهب إلى: https://github.com/settings/tokens
2. اضغط "Generate new token" → "Generate new token (classic)"
3. امنحه اسم (مثل: "vehicle-watchlist-project")
4. اختر الصلاحيات: `repo` (كامل الصلاحيات)
5. اضغط "Generate token"
6. انسخ الرمز واحفظه (لن تراه مرة أخرى)
7. استخدم هذا الرمز كـ Password عند Push

---

## في المستقبل - لتحديث المشروع:

```bash
# بعد التعديلات
git add .
git commit -m "وصف التعديلات"
git push
```

---

## ملاحظات مهمة:

✅ `.gitignore` موجود بالفعل وسيتجاهل:
- `node_modules/`
- `.env` (ملفات البيئة)
- `dist/` (ملفات البناء)

❌ تأكد من عدم رفع:
- أي ملفات تحتوي على معلومات حساسة
- ملفات `.env` إذا كانت تحتوي على API keys
