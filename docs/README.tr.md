# DRAIN · Antrenman günlüğü

[English](../README.md)

DRAIN’i, antrenman arkadaşım ve ben geçen haftanın ağırlığını ve makine ayarını WhatsApp mesajlarında aramak zorunda kaldığımız için geliştirdim.

| Göğüs | Bacak | Biceps |
|:---:|:---:|:---:|
| ![Plakalı göğüs presi](chest-press.gif) | ![Bacak presi](leg-press.gif) | ![Eğimli pedde Z bar curl](preacher-curl.gif) |

## İlk antrenman

1. Profilini oluştur ve üç hazır programdan birini seç. Yağ oranını boş bırakabilirsin.
2. **Programı düzenle** ile o günün hareketlerini değiştir. Kütüphanede 15 bölgede 111 hareket var. **Açıklama** bölümünde animasyonu ve makine ayarlarını inceleyebilirsin.
3. **Antrenmana başla** ile süreyi başlat. Ağırlığı kaydet. İstersen koltuk ayarını ve her setin tekrarlarını da gir.
4. Dinlenme günleri dahil istediğin gün kardiyo ekleyebilirsin. Koşu bandında hız, eğim ve süreyi kaydet.
5. **Geçmiş** bölümünde bir güne dokunarak kayıtlarını aç. **Profil** bölümünden haftalık özeti ve ölçümlerini takip et.

## Kurulum ve veri taşıma

Proje klasöründe Python 3 ile `python -m http.server 8080 --bind 127.0.0.1` çalıştır ve [uygulamayı aç](http://localhost:8080/). Windows’ta Python başlatıcısı kuruluysa `python` yerine `py` kullanabilirsin. iPhone’da HTTPS üzerinden yayınlanan adresi Safari’de açıp **Paylaş → Ana Ekrana Ekle** seçeneğine dokun. Çevrimdışı kullanım için ilk yüklemenin tamamlanmasını bekle.

Her site adresinin kendi kayıt alanı vardır. Adres veya telefon değiştirmeden önce eski uygulamada **Profil → Kayıtları indir** ile yedek al. Yeni adreste **Dosyadan al** ile içe aktar. Fotoğrafları ve ölçümleri de içerebilen yedeği gizli tut.

Kalori özeti vücut ağırlığı, süre ve aktiviteye dayalı bir tahmindir. Koşu bandında hız ve eğim, ağırlık antrenmanında hareket grupları ve kayıtlı set sayıları hesaba katılır.

## Geliştirme

[Hareket kataloğundaki](../src/catalog.js) mevcut kimlikler kayıtlı antrenmanlarla eşleşir. Yeni hareketleri sona ekle. Önbelleğe alınmış dosyaları değiştirdiğinde [sw.js](../sw.js) içindeki CACHE sürümünü yenile. Testler için Node.js 20 veya üzeriyle `node --test tests/drain.test.cjs` çalıştır.
