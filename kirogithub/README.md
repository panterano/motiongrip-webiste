# MotionGrip - Yeni Nesil Oyun Deneyimi

"Bileğinin Hakkıyla Kazan"

## Proje Hakkında

MotionGrip, oyun kontrolünü yeniden tanımlayan yenilikçi bir bileklik cihazıdır. MPU6050 sensörlü hareket kontrolü, EMG tabanlı buton sistemi ve akıllı saat entegrasyonu ile oyunculara benzersiz bir deneyim sunar.

## Özellikler

### 🎮 Hareket Kontrolü
- MPU6050 6-axis gyro + accelerometer
- Bileğin hareketi ile gaz, fren, sağ-sol kontrolü
- WASD tuşlarına alternatif, daha sezgisel kontrol

### 💪 EMG Buton Sistemi
- 4 kanallı kas sinyali algılama
- Ateş etme, zıplama gibi aksiyonlar için fiziksel buton gerektirmez
- Düşün ve yap teknolojisi

### ❤️ Sağlık Entegrasyonu
- Nabız takibi
- Stres seviyesi ölçümü
- Kas aktivitesi analizi
- Performans optimizasyonu

### ⌚ Akıllı Saat Bağlantısı
- Telsiz fonksiyonu
- Sesli komut desteği
- Apple Watch & Samsung Galaxy Watch uyumlu

### 🔧 Geliştirici Dostu
- SDK ile oyun entegrasyonu
- Unity & Unreal Engine desteği
- Açık API
- Counter-Strike pilot proje

## Teknik Özellikler

- **Sensör:** MPU6050 6-Axis Gyro + Accelerometer
- **EMG:** 4 Kanal Kas Sinyali Algılama
- **Bağlantı:** Bluetooth 5.2 + USB-C
- **Batarya:** 12 saat oyun süresi
- **Gecikme:** <5ms
- **Ağırlık:** 85g
- **Malzeme:** Medikal silikon, hipoalerjenik

## Kurulum

1. Web sitesini yerel olarak çalıştırmak için:
```bash
# Dosyaları indirin
git clone [repository-url]

# Tarayıcıda açın
index.html dosyasını çift tıklayın
```

2. Canlı sunucuda çalıştırmak için:
```bash
# Python ile basit HTTP sunucusu
python -m http.server 8000

# Veya Node.js ile
npx http-server
```

## Dosya Yapısı

```
motiongrip/
├── index.html          # Ana sayfa
├── styles.css          # Stil dosyası
├── script.js           # JavaScript fonksiyonları
└── README.md          # Dokümantasyon
```

## Özelleştirme

### Renk Teması
`styles.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
    --primary: #00ff88;      /* Ana renk */
    --secondary: #0066ff;    /* İkincil renk */
    --dark: #0a0e27;         /* Koyu arka plan */
    --darker: #050814;       /* Daha koyu arka plan */
}
```

### Kampanya Süreleri
`script.js` dosyasında geri sayım süresini ayarlayın:

```javascript
endDate.setHours(endDate.getHours() + 23);
endDate.setMinutes(endDate.getMinutes() + 45);
```

### İçerik Güncelleme
`index.html` dosyasındaki metin içeriklerini doğrudan düzenleyebilirsiniz.

## Özellikler

- ✅ Responsive tasarım (mobil uyumlu)
- ✅ Smooth scroll navigasyon
- ✅ Animasyonlu bileşenler
- ✅ Geri sayım sayacı
- ✅ Form validasyonu
- ✅ Parallax efektler
- ✅ 3D cihaz mockup
- ✅ SEO optimize

## Tarayıcı Desteği

- Chrome (önerilen)
- Firefox
- Safari
- Edge
- Opera

## Performans

- Lighthouse Score: 95+
- First Contentful Paint: <1s
- Time to Interactive: <2s
- Optimized images & assets

## Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## İletişim

- **E-posta:** info@motiongrip.com.tr
- **Telefon:** +90 (212) 555-0123
- **Discord:** discord.gg/motiongrip
- **Twitter:** @motiongrip
- **Instagram:** @motiongrip

## Yol Haritası

### Q1 2025
- ✅ Web sitesi lansmanı
- ✅ Ön sipariş sistemi
- 🔄 İlk 500 cihaz üretimi

### Q2 2025
- 📅 Counter-Strike entegrasyonu
- 📅 SDK beta sürümü
- 📅 E-spor takım işbirlikleri

### Q3 2025
- 📅 Diğer oyunlara genişleme
- 📅 Mobil uygulama lansmanı
- 📅 Uluslararası satış

### Q4 2025
- 📅 MotionGrip Pro 2.0
- 📅 VR entegrasyonu
- 📅 AI destekli performans analizi

## Teşekkürler

MotionGrip'i tercih ettiğiniz için teşekkür ederiz! 🎮⚡

---

**"Bileğinin Hakkıyla Kazan"** - MotionGrip 2025
