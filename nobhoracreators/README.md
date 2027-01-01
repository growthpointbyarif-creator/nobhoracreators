# NOBHORA CREATORS — সম্ভাবনার নতুন ভোর (Cloudflare Pages Ready)

## সব পেজ ও ফাইল লিস্ট (Verified Relative Links)
- `index.html` — Home
- `about.html` — About & Founder (Md. Arif)
- `projects.html` — 6 Regional BD Blueprints
- `services.html` — 6 Core Services + 30+ Sub-Services
- `pricing.html` — Pricing & FAQ
- `blog.html` — Blog & Guides
- `contact.html` — Scope Estimator → WhatsApp
- `404.html` — Branded Error Page
- `data/site-config.js` — **সব তথ্য/লেখা/ইমেইল (`hellonobhoracreators@gmail.com`) এখান থেকে পরিবর্তন করুন**
- `assets/site.css` — Shared Design System
- `assets/site.js` — Shared Header, Footer, Favicon, Drawer, EN/বাংলা Switcher

## Cloudflare Pages-এ আপলোডের আগে ৫টি ছবি `assets\` ফোল্ডারে রাখুন
PowerShell খুলে নিচের ১টা কমান্ড পেস্ট করে Enter চাপুন (সব ৫টি ছবি স্বয়ংক্রিয়ভাবে সঠিক নামে `assets\` ফোল্ডারে কপি হয়ে যাবে):

```powershell
$dst="C:\Users\user\.gemini\antigravity\scratch\nobhoracreators\assets"; $src="C:\Users\user\.gemini\antigravity\brain\a1d4c7b9-0645-48cd-9176-dc3617b5d601\.user_uploaded"; New-Item -ItemType Directory -Force -Path $dst | Out-Null; Copy-Item "$src\media_1798645506008_5500ddd1.jpg" "$dst\logo-original.jpg" -Force; Copy-Item "$src\media_1798645480849_42853a30.jpg" "$dst\founder-arif.jpg" -Force; Copy-Item "$src\media_1798692691299_1444c35d.jpg" "$dst\icon-facebook.jpg" -Force; Copy-Item "$src\media_1798692691308_325988e5.webp" "$dst\icon-linkedin.webp" -Force; Copy-Item "$src\media_1798692691305_6f6e3c9f.jpg" "$dst\icon-youtube.jpg" -Force; Get-ChildItem $dst | Select-Object Name, Length
```

## Cloudflare Pages-এ ফ্রি আপলোড
1. https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Upload assets**
2. Project name: `nobhoracreators`
3. পুরো `nobhoracreators` ফোল্ডারটি ড্র্যাগ-অ্যান্ড-ড্রপ করে **Deploy site** ক্লিক করুন
4. এরপর **Custom domains** ট্যাবে `nobhoracreators.com` এবং `www.nobhoracreators.com` অ্যাড করুন (ফ্রি SSL অটোমেটিক অন হবে)।
