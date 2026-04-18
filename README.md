# NextUp - Ruh Haline Göre Dinamik Öneri Platformu

**Canlı Demo Linki:** [Proje Sayfasına Git - Canlı Versiyon](#) *(GitHub Pages linkinizi buraya ekleyebilirsiniz)*

---

## Proje Hakkında

**NextUp**, o anki ruh halinize veya seçtiğiniz kategoriye (Film, Kitap vb.) göre size en uygun içerikleri sunan, modern ve akıcı bir web uygulamasıdır. 

Projede son moda web trendlerinden ilham alınarak **"Cam Tasarım (Glassmorphism)"** mimarisi uygulanmış ve arayüz tamamen koyu tema (Dark Mode) hissiyatı, neon ışıklandırmalar ve akıcı animasyonlarla bezenmiştir.

## Teknik ve Mimari Özellikler

1. **Modüler Vanilla JS (SPA) Mimarisi** Proje, hiçbir dış Framework (React, Vue vb.) kullanılmadan, tamamen modern ES6 modülleri (`import/export`) ve State yönetimi ile Single Page Application (Tek Sayfa Uygulaması) mantığında çalışmaktadır. Sayfalar arası geçişlerde sayfa yenilenmez.
2. **Akıllı Veri Algoritması**  İçerisinde statik veri tablosundan bilgileri ayrıştıran, "Rastgele Getir" seçeneğinde birden fazla kategoriyi birleştirerek algoritmayı dinamik olarak karıştıran bir altyapı bulunmaktadır.
3. **Özel İçerik Modalı (Dynamic Modal)**  Hazır kütüphane kullanılmadan, detaylı içerik gösterimi için kendi içerisinde yönetilen, platform ve yazar bilgilerinin dinamik render edildiği estetik Modal (Popup) sistemi geliştirilmiştir.
4. **Premium Animasyon ve UI Mimarisi** Arka planda optimize edilmiş süzülen renk küreleri, derinlik katan ince gölgeler (glow shadows), 3D kart hover tepkimeleri ve sayfa içi pürüzsüz geçişleriyle kullanıcı deneyimi (UX) en üst düzeye çıkarılmıştır.

---

## Kullanılan Teknolojiler

*   **Frontend:** `HTML5` & `Vanilla JavaScript` (ES6+ Modüler Yapı ve Sınıf Mimarisi)
*   **Tasarım Dili:** Özel `Vanilla CSS` (Glassmorphism, Neon Gradient, Pulse Hover Animasyonları)
*   **Bağımlılık (Paket) Yönetimi:** Doğrudan tarayıcı ES modülleri kullanıldığı için bağımlılık gerektirmez.
*   **Tipografi ve İkonlar:** `Google Fonts` (Outfit) ve `Font Awesome`
*   **Sunucu (Önerilen Host):** `GitHub Pages` (Sunucusuz Sürekli Dağıtım)

---

## Projeyi Bilgisayarınızda Çalıştırmak (Kurulum)

Eğer projeyi kendi kod editörünüzde incelemek veya üstüne geliştirme yapmak isterseniz:

```bash
# 1. Projeyi bilgisayarınıza klonlayın
git clone https://github.com/kullanici_adiniz/nextup-projesi.git

# 2. Projenin bulunduğu klasöre geçiş yapın
cd nextup-projesi

# 3. Çalıştırma Talimatları
# Bu bir saf (Vanilla) web projesi olduğu için 'npm install' veya özel bir derleyiciye ihtiyaç yoktur!
```

*Not: Projeyi en hatasız ve modüler haliyle deneyimlemek için VS Code üzerinden "Live Server" eklentisini kullanabilirsiniz. Projede bulunan `frontend/public/index.html` dosyasına sağ tıklayıp **"Open with Live Server"** diyerek anında yerel sunucunuzda çalıştırabilirsiniz.*

---

**Geliştirici & Tasarımcı:** İrem 
**Sürüm:** V1.0 Premium Build
