XP BUTT — Supabase Starter (ابتدائی ورژن)

اس ZIP میں کیا ہے؟
1) index.html — ویب صفحہ
2) style.css — ڈیزائن
3) script.js — Supabase کنکشن، Signup، Login، Logout
4) یہ ہدایات

Supabase کنکشن:
- آپ کا Project URL اور Publishable Key پہلے ہی script.js میں شامل ہیں۔
- Publishable key فرنٹ اینڈ میں رکھی جا سکتی ہے۔
- کبھی بھی service_role یا secret key فرنٹ اینڈ یا کسی پبلک GitHub repository میں نہ ڈالیں۔

Supabase میں ضروری سیٹنگ:
1. Supabase Dashboard کھولیں۔
2. Authentication > Providers > Email میں Email provider فعال رکھیں۔
3. صفر خرچ کے ابتدائی ٹیسٹ کے لیے Authentication > URL Configuration میں اپنی test website کا URL شامل کریں۔
4. اگر Signup کے بعد تصدیقی ای میل آ رہی ہے تو پہلے اس ای میل کو confirm کریں۔ اگر آپ email confirmation بند کرتے ہیں تو صارف فوراً لاگ اِن ہو سکے گا، مگر ای میل verify نہیں ہوگی۔
5. Authentication > URL Configuration میں Site URL اور Redirect URLs درست رکھیں۔

چلانے کا طریقہ:
- تینوں فائلیں ایک ہی فولڈر میں رہنی چاہئیں۔
- index.html کھول کر ٹیسٹ کیا جا سکتا ہے، مگر اصل deployment کے لیے اسے HTTPS hosting (مثلاً GitHub Pages) پر اپ لوڈ کریں۔
- اگر براہ راست فائل کھولنے پر مسئلہ آئے تو اسے GitHub Pages یا کسی static HTTPS host پر چلائیں۔

اہم:
- اس مرحلے میں صرف Signup/Login/Logout اور metadata سے welcome message موجود ہے۔
- موبائل نمبر صرف محفوظ ہوتا ہے؛ SMS OTP verification موجود نہیں۔
- ابھی Wallet، Coins، Tournament، Admin Panel یا ادائیگی کا نظام شامل نہیں۔
- اگلے مرحلے میں Database tables، Row Level Security (RLS)، محفوظ coin transactions اور Admin permissions بنانی ہوں گی۔
- Admin یا service_role key کبھی browser code میں شامل نہ کریں۔
