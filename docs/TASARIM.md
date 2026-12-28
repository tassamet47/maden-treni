# Kazı Treni: Tasarım Dokümanı

Kaynak şablon: `Oyun Fikirleri/Yeni Versiyonlar/Dokumanlastirma_v2.txt`. Tablolar `js/veri.js` dosyasından üretilir (`node tools/dokuman.mjs`), elle değiştirme.

## 1. Özet
Testereli vagonlardan oluşan treni rayın çevresinde sür, blokları biç, yükü istasyonda sat, vagonları birleştir. Bir kenar tamamen temizlenince ray genişler. Tür: 3D kazı ve birleştirme. Platform: tarayıcı (telefon, bilgisayar), çevrimdışı çalışır. Tamamı ücretsiz: reklam, satın alma, üyelik yok.

## 2. Döngüler
- Çekirdek (20-45 sn): sür, kes, topla, istasyonda dur, geliştir.
- Bölge (7-10 dk): rayı haritanın kenarına kadar genişlet, köstebeği yen.
- Uzun: yıldız, yetenek, müze, garaj, Ray Pası, Sonsuz Damar.

## 3. Karakterler
| ID | Ad |
|---|---|
| CHR-001 | Makinist Nene |
| CHR-002 | Çırak Civan |
| CHR-003 | İstasyon Şefi Rıfkı |
| CHR-004 | Kazma Köstebek |
| CHR-005 | Şeyh Köstebek |
| CHR-006 | Kartopu Köstebek |
| CHR-007 | Korkuluk Köstebek |
| CHR-008 | Mantar Köstebek |
| CHR-009 | Şeker Köstebek |
| CHR-010 | Dalgıç Köstebek |
| CHR-011 | Lav Köstebek |
| CHR-012 | Kristal Köstebek |
| CHR-013 | Kral Köstebek |

## 4. Kurallar
- Vagon gücü: 3^(seviye-1). İki eş vagon birleşince güç 1 → 3 olur.
- Kesim: güç × alınan yol × 1,15; testere 2 blok uzağa yetişir. Dururken kesmez.
- Blok sertliği (katman 1-5): 2, 6, 16, 40, 92 × (1 + bölge × 0,22). Değeri: 4, 11, 32, 95, 290 × (1 + bölge × 0,3).
- Kasa: 30 × (1 + 0,42 × (seviye-1)). Hız: 2,6 × (1 + 0,16 × (seviye-1)) blok/sn.
- Fiyat: ekle 30×1,2ⁿ, birleştir 110×2,5^(seviye-1)×1,045ⁿ, hız 130×1,62ⁿ, kasa 80×1,5ⁿ.
- Kombo: 1,6 sn içinde kırılan her blok +%0,2 değer (en çok +%50).
- Köstebek: %66 canda raya taş atar, %33 canda daha sık. Yakındaki boşlukları yeniden doldurur.

### Eşyalar
| ID | Ad | Etki |
|---|---|---|
| ITEM-001 | Dinamit | Trenin yanındaki blokları patlatır. |
| ITEM-002 | Turbo | 10 saniye iki kat hız. |
| ITEM-003 | Mıknatıs | 20 saniye bütün parçaları çeker. |
| ITEM-004 | Çift Altın | 20 saniye satışlar iki kat. |
| ITEM-005 | Kurye | 20 saniye yük kendiliğinden satılır. |
| ITEM-006 | Dev Testere | 15 saniye üç kat kesim. |

### Yetenekler
| ID | Kol | Ad | Etki | Basamak |
|---|---|---|---|---|
| SKILL-001 | Makine | Yağlı Dingil | Tren hızı +%6 | 5 |
| SKILL-002 | Makine | Hızlı Fren | Kalkış ve duruş +%25 | 3 |
| SKILL-003 | Makine | Bilenmiş Testere | Kesim gücü +%10 | 8 |
| SKILL-004 | Makine | Uzun Kol | Testere bir blok uzağa yetişir | 1 |
| SKILL-005 | Makine | Hazır Vagon | Bölgeye +1 vagonla başla | 3 |
| SKILL-006 | Ticaret | Geniş Kasa | Kapasite +%12 | 5 |
| SKILL-007 | Ticaret | İyi Pazarlık | Satış değeri +%8 | 8 |
| SKILL-008 | Ticaret | Usta İndirimi | Geliştirmeler %4 ucuz | 5 |
| SKILL-009 | Ticaret | Akıcı Boşaltma | Durmadan geçerken de satar | 1 |
| SKILL-010 | Ticaret | Gece Vardiyası | Sen yokken kazanç +%25 | 4 |
| SKILL-011 | Şans | Keskin Göz | Elmas bloğu ihtimali +%15 | 5 |
| SKILL-012 | Şans | Kısmet | Sürprizler %10 daha sık | 3 |
| SKILL-013 | Şans | Uzun Fitil | Eşya süresi +%15 | 4 |
| SKILL-014 | Şans | Barutçu | Patlama alanı büyür | 2 |
| SKILL-015 | Şans | Çift Kilit | Sandıktan %10 ihtimalle çift ödül | 3 |

### Modlar
| ID | Ad | Kural | ★ / ★★ / ★★★ |
|---|---|---|---|
| MODE-001 | Zamana Karşı | 2 dakikada en çok altını kazan. | 2500 / 7000 / 16000 |
| MODE-002 | Tek Testere | Tek vagon var, para onu büyütür. | 70 / 130 / 200 |
| MODE-003 | Elmas Avı | 2 dakikada en çok elmas bloğunu bul. | 8 / 16 / 26 |
| MODE-004 | Karanlık Maden | Yalnız fener ışığı var. Haritayı temizle. | 420 / 300 / 210 |
| MODE-005 | Barut Deposu | Her yer varil dolu. 90 saniyede en çok blok. | 140 / 240 / 340 |
| MODE-006 | İki Yönlü Ray | Yön düğmesiyle ileri geri git. | 90 / 170 / 260 |
| MODE-007 | Buzlu Ray | Fren tutmuyor, istasyonu kaçırma. | 1800 / 5000 / 11000 |
| MODE-008 | Kasırga | Tren iki kat hızlı, kasa yarım. | 4000 / 15000 / 35000 |
| MODE-009 | Dev Damar | Bloklar çok sert ama çok değerli. | 3500 / 10000 / 26000 |
| MODE-010 | On Sefer | Yalnız 10 kez boşaltabilirsin. | 10000 / 28000 / 60000 |
| MODE-011 | Hazır Tren | Dükkân kapalı, 8 vagonla temizle. | 360 / 285 / 220 |
| MODE-012 | Patron Akını | Üç köstebeği art arda yen. | 330 / 220 / 150 |
| MODE-013 | Fosil Kazısı | Radar yaklaştıkça hızlanır. 5 fosili bul. | 360 / 250 / 170 |
| MODE-014 | Günün Madeni | Her gün yeni bir harita. En hızlı temizlik. | 420 / 300 / 220 |
| MODE-015 | Dipsiz Kuyu | Her kat temizlenince +60 saniye. Kaçıncı kata inersin? | 2 / 4 / 6 |
| MODE-016 | Sakin Ray | Tren kendi gider, yük kendi satılır. Süre yok. | 100 / 250 / 420 |

### Görev havuzu
Günlük: 250 blok kır; 500 blok kır; 5000 altın kazan; 20000 altın kazan; 12 kez boşalt; 4 kez birleştir; 8 vagon ekle; Rayı 10 kez genişlet; 15 tur at; 2 eşya kullan; 1 mod oyna; 6 elmas topla; 1 hazine bul; 2 sürpriz yaşa.
Haftalık: 3000 blok kır; 250000 altın kazan; 2 köstebek yen; 6 mod oyna; 40 elmas topla; 30 kez birleştir; Rayı 60 kez genişlet; 6 hazine bul; 80 kez boşalt; 12 eşya kullan.

### Başarımlar
| ID | Ad | Basamaklar |
|---|---|---|
| ACH-001 | Oduncu | 500 blok kır → 5000 blok kır → 50000 blok kır |
| ACH-002 | Kasa Dolu | 10000 altın kazan → 1000000 altın kazan → 100000000 altın kazan |
| ACH-003 | Kaynakçı | 10 kez birleştir → 100 kez birleştir → 1000 kez birleştir |
| ACH-004 | Başmühendis | 3. seviye vagon yap → 5. seviye vagon yap → 8. seviye vagon yap |
| ACH-005 | Köstebek Dostu | 1 köstebek yen → 10 köstebek yen → 40 köstebek yen |
| ACH-006 | Kuyumcu | 25 elmas topla → 250 elmas topla → 2000 elmas topla |
| ACH-007 | Definci | 3 hazine bul → 25 hazine bul → 100 hazine bul |
| ACH-008 | Barutçu | 5 dinamit patlat → 50 dinamit patlat → 300 dinamit patlat |
| ACH-009 | Ray Döşeyen | Rayı 50 kez genişlet → Rayı 500 kez genişlet → Rayı 3000 kez genişlet |
| ACH-010 | Meraklı | 3 mod oyna → 25 mod oyna → 100 mod oyna |
| ACH-011 | Durdurulamaz | 40 kombo yap → 100 kombo yap → 250 kombo yap |
| ACH-012 | Kâşif | 1 bölge bitir → 5 bölge bitir → 10 bölge bitir |
| ACH-013 | Makinist | 50 tur at → 500 tur at → 3000 tur at |
| ACH-014 | Kısmetli | 5 sürpriz yaşa → 50 sürpriz yaşa → 200 sürpriz yaşa |
| ACH-015 | Anahtarcı | 5 sandık aç → 40 sandık aç → 150 sandık aç |
| ACH-016 | Vardiya Arkadaşı | 3 gün gel → 14 gün gel → 60 gün gel |
| ACH-017 | Yıldız Avcısı | 6 yıldız topla → 18 yıldız topla → 30 yıldız topla |
| ACH-018 | Müze Müdürü | 5 müze parçası bul → 15 müze parçası bul → 30 müze parçası bul |
| ACH-019 | Gizli Bölme | 1 sır bul → 3 sır bul → 5 sır bul |

### Sürprizler
Altın damar, meteor, altın köstebek, arkadan rüzgâr, gezgin tüccar, bilenmiş testere. 75-120 saniyede bir. Ayrıca 5 gizli sır.

## 5. Bölgeler
| ID | Bölge | Boyut | Katmanlar | Köstebek | ★★ süre |
|---|---|---|---|---|---|
| LVL-001 | Çayır | 24×24 | Çalı, Sarı Çalı, Pembe Çalı, Taş, Mor Kristal | Kazma Köstebek | 500 sn |
| LVL-002 | Çöl | 26×26 | Kum, Kaktüs, Kum Taşı, Bakır, Yakut | Şeyh Köstebek | 500 sn |
| LVL-003 | Kuzey | 28×28 | Kar, Karlı Çam, Buz, Demir, Safir | Kartopu Köstebek | 510 sn |
| LVL-004 | Güz Vadisi | 28×28 | Kızıl Çalı, Bal Kabağı, Kestane, Kömür, Topaz | Korkuluk Köstebek | 560 sn |
| LVL-005 | Mantar Ormanı | 30×30 | Yosun, Mantar, Mavi Mantar, Köklü Taş, Zümrüt | Mantar Köstebek | 560 sn |
| LVL-006 | Şeker Diyarı | 30×30 | Pamuk Şeker, Jelibon, Lolipop, Çikolata, Nane Şekeri | Şeker Köstebek | 590 sn |
| LVL-007 | Mercan Dibi | 32×32 | Yosun Topu, Mercan, Sünger, Batık Taş, İnci Kristali | Dalgıç Köstebek | 570 sn |
| LVL-008 | Yanardağ | 34×34 | Kül, Yanık Çam, Bazalt, Kor, Ateş Opali | Lav Köstebek | 590 sn |
| LVL-009 | Kristal Mağara | 36×36 | Mağara Taşı, Turkuaz, Gümüş, Altın Cevheri, Elmas Kristal | Kristal Köstebek | 640 sn |
| LVL-010 | Ay Üssü | 38×38 | Ay Tozu, Krater Taşı, Titanyum, Uzay Mantarı, Yıldız Taşı | Kral Köstebek | 620 sn |

11. bölgeden sonra Sonsuz Damar: katmanlar tohumla karışır, sonu yoktur.

### Müze
| Bölge | Taş | Fosil | Eser |
|---|---|---|---|
| Çayır | Çayır Taşı | Yaprak Fosili | Paslı Düdük |
| Çöl | Çöl Gülü | Akrep Fosili | Bakır Sürahi |
| Kuzey | Buz Gözü | Mamut Dişi | Eski Kızak Çanı |
| Güz Vadisi | Bal Taşı | Kozalak Fosili | Çiftçi Feneri |
| Mantar Ormanı | Yosun Taşı | Salyangoz Fosili | Cüce Kazması |
| Şeker Diyarı | Şeker Taşı | Kurabiye Fosili | Çikolata Saat |
| Mercan Dibi | Siyah İnci | Ammonit | Batık Pusula |
| Yanardağ | Lav Camı | Ejder Pençesi | Demirci Çekici |
| Kristal Mağara | Ayna Taşı | Yarasa Fosili | Kristal Anahtar |
| Ay Üssü | Meteor Parçası | Uzaylı Ayak İzi | İlk Bayrak |

## 6. Ekonomi
Altın (bölge içi, her bölgede sıfırlanır), elmas (kalıcı, yalnız oynayarak), yetenek puanı (yıldız, sandık, başarım).

### Sandık olasılıkları (oyunda da açıkça yazar, en geç 10 sandıkta müze parçası)
| Sandık | İçerik |
|---|---|
| Tahta Sandık | %45 1 eşya; %35 5 elmas; %15 3 eşya; %5 müze parçası |
| Demir Sandık | %40 3 eşya; %35 15 elmas; %15 1 yetenek puanı; %10 müze parçası |
| Altın Sandık | %35 40 elmas; %30 8 eşya; %20 2 yetenek puanı; %15 müze parçası |

Çark: %24 1 eşya; %22 5 elmas; %18 120 sn gelir; %14 3 eşya; %10 15 elmas; %6 demir sandık; %4 1 yetenek puanı; %2 altin sandık. Günlük giriş: 1 eşya → 10 elmas → tahta sandık → 3 eşya → 20 elmas → 1 yetenek puanı → altin sandık.

## 7. Şablondaki maddelerin karşılığı
| Şablon | Oyunda |
|---|---|
| Battle Pass | Ray Pası: 30 basamak, iki yol, süresiz; ikinci yol oyunda kazanılan 60 elmasla açılır |
| Kozmetik | Garaj: 10 lokomotif, 6 duman, 5 düdük |
| Sandık, çark, giriş ödülü | Hediyeler ekranı |
| Enerji / can | Bilerek engel yapılmadı: oynamayı durduran sayaç yok. Yerine Gece Vardiyası: sen yokken kazanç (en çok 8 saat) |
| Etkinlik takvimi | Elmas Haftası, Barut Haftası, Pazar Haftası, Rüzgâr Haftası, Define Haftası, Usta Haftası; her hafta sırayla |
| Sürpriz teklif | Gezgin tüccar, yalnız oyun altınıyla |
| Analitik | Yalnız cihazda duran istatistik ekranı, dışarı veri gitmez |
| Bulut kaydı | Kopyalanabilir kayıt kodu |
| Erişilebilirlik | Dokun-bırak, azaltılmış hareket, yüksek karşıtlık, büyük yazı, sol el düzeni |
| Yerelleştirme | Türkçe, İngilizce |
| Seslendirme | Yok (şablonun tercihi); bütün ses ve müzik kodla üretilir |
| Çok oyunculu, lonca, PvP, sosyal liderlik | Kapsam dışı: tek oyunculu. Yerine kişisel rekorlar |
| Reklam, gerçek para, abonelik, sponsorluk, DLC | Kapsam dışı: her şey ücretsiz |
| Telefon bildirimi | Yok: sunucu ister. Yerine menüde kırmızı nokta |

## 8. Teknik
`veri.js` veri, `kural.js` çizimsiz kurallar ve bot, `meta.js` kalıcı ilerleme, `sahne.js` + `model.js` three.js çizimi, `oyun.js` ekranlar, `ses.js` ses. Test: `tools/denge.mjs` (denge), `tools/uc.mjs` (gerçek dokunma, klavye, modlar), `tools/ekr.mjs` ve `tools/bol.mjs` (görüntü).
