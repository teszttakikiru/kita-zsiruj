# EmailJS Beállítási Útmutató

## 1. Regisztráció EmailJS-re
1. Menj a https://www.emailjs.com oldalra
2. Regisztrálj ingyenes fiókot
3. Erősítsd meg az email címed

## 2. Email Service beállítása
1. Dashboard → Email Services → Add New Service
2. Válaszd ki az email szolgáltatódat (pl. Gmail, Outlook)
3. Kövesd az utasításokat az email fiók összekapcsolásához
4. Másold ki a **Service ID**-t

## 3. Email Template létrehozása
1. Dashboard → Email Templates → Create New Template
2. Állítsd be a template-et:

**Subject:** Új érdeklődés - {{service_type}} {{package_type}}

**Content:**
```
Új érdeklődés érkezett a weboldalról!

Név: {{from_name}}
Email: {{from_email}}
Telefon: {{phone}}
Cég: {{company_name}}

Szolgáltatás: {{service_type}}
Csomag: {{package_type}}
Kiválasztott szolgáltatások: {{selected_services}}
Elérhetőség: {{contact_time}}

Üzenet:
{{message}}

Kalkulált árak:
Induló díj: {{total_setup_price}}
Havi díj: {{total_monthly_price}}

---
Automatikus üzenet a KiTa weboldalról
```

3. Másold ki a **Template ID**-t

## 4. Public Key megszerzése
1. Dashboard → Account → General
2. Másold ki a **Public Key**-t

## 5. Kód frissítése
A Contact.tsx fájlban cseréld ki ezeket:
- `YOUR_SERVICE_ID` → a Service ID
- `YOUR_TEMPLATE_ID` → a Template ID  
- `YOUR_PUBLIC_KEY` → a Public Key
- `info@kita.hu` → a saját email címed

## 6. Tesztelés
1. Töltsd ki az űrlapot
2. Küldd el
3. Ellenőrizd az email fiókod

## Ingyenes korlátok:
- 200 email/hónap
- Teljesen ingyenes
- Megbízható működés