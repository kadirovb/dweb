# Particle Universe — Premium 3D

React + Vite + Three.js asosidagi interaktiv 3D zarrachalar tajribasi.

## Ishga tushirish

1. ZIP faylni oching.
2. `particle-universe-pro` papkasini VS Code orqali oching.
3. Terminalda:

```bash
npm install
npm run dev
```

4. Terminalda ko‘rsatilgan lokal manzilni brauzerda oching.

## Production build

```bash
npm run build
npm run preview
```

## Imkoniyatlar

- 9 ta 3D particle shakl: archa, yurak, kapalak, atirgul, oy, yulduz, sovg‘a, olmos va sayyora.
- 8 000 ta boshlang‘ich zarracha; 5 000 dan 20 000 tagacha boshqarish.
- Shakllar orasida zarrachalarning silliq morf animatsiyasi.
- 7 ta rang preset va maxsus rang tanlash.
- Sichqoncha/barmoq bilan aylantirish va scroll/pinch orqali zoom.
- Pauza/davom ettirish, tasodifiy shakl, view reset va fullscreen.
- Responsive boshqaruv paneli.

## Texnik izoh

Zarrachalar bitta `BufferGeometry` ichida saqlanadi va `useFrame` orqali yangilanadi. Alohida DOM elementi har bir zarracha uchun yaratilmaydi. Shu sababli 5K–20K oralig‘idagi sonlar uchun samaraliroq yondashuv ishlatilgan.

Google Fonts yuklanishi uchun internet kerak. 3D sahna esa lokal npm paketlar orqali ishlaydi.
