# LifeCore 💜

> "Sen kendine iyi baktıkça dijital dünyandaki canlı da gelişiyor."

Kendine bakım takibi ve sanal karakter sistemi olan cozy wellness uygulaması.

## Kurulum

```bash
npm install
npx expo start
```

## Özellikler

- **Karakter Sistemi**: 8 farklı karakter, her biri 5 evrim aşaması (Yumurta → Yetişkin)
- **Meditasyon & Müzik**: Rehberli seanslar, lo-fi müzik, doğa sesleri
- **Ruh Hali Takibi**: Günlük mood kaydı, AI destekli içgörüler
- **Kilitli Günlük**: Biyometrik korumalı özel notlar
- **Günlük Görevler**: XP, mama ve coin ödüllü görev sistemi
- **Streak Sistemi**: Cezalandırmayan, teşvik eden seri takibi
- **Uyku Takibi**: Uyku kalitesi analizi
- **Nefes Egzersizleri**: 4-7-8, Kutu nefesi teknikleri
- **Yüz Yogası**: Adım adım yüz egzersizleri
- **Kalori Takibi**: Öğün bazlı kalori hesabı
- **Bakım Blogu**: Kişisel bakım ipuçları
- **Regl Takvimi**: Dönem takibi ve tahmin
- **Premium**: Konforlu, zorunlu olmayan premium özellikler

## Proje Yapısı

```
src/
├── types/          # TypeScript tip tanımlamaları
├── constants/      # Renkler, karakterler, görevler, meditasyonlar
├── store/          # Zustand state yönetimi (6 store)
├── utils/          # XP hesabı, evrim motoru, mood analizi, tarih
├── hooks/          # Karakter evrim, günlük sıfırlama, bildirim
├── navigation/     # React Navigation yapısı
├── components/     # Paylaşılan, karakter, gamification bileşenleri
└── screens/        # 17 ekran (auth, home, character, meditation...)
```

## Karakterler

| Karakter | Tema | XP ile Evrim |
|----------|------|-------------|
| Mekancid | Teknoloji | 5 aşama |
| Pirako   | Korsan    | 5 aşama |
| Ninjako  | Ninja     | 5 aşama |
| Detektifis | Dedektif | 5 aşama |
| Witchy   | Cadı      | 5 aşama |
| Astropuff | Uzay     | 5 aşama |
| Dinoclaw | Dinozor   | 5 aşama |
| Cyberbun | Siber     | 5 aşama |
