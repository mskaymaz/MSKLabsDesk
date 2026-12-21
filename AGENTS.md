# MSKLabsDesk — Proje Kuralları ve Çalışma Prensipleri (AGENTS.md)

## 1. Açılış ve Durum Bildirimi
* Güne veya oturuma **Bismillah** diyerek başlanır.
* Kullanıcı **"Bismillah"** veya **"eko"** yazdığında:
  - Nerede kalındığına dair **çok kısa, öz ve token-ekonomik** bir özet sunulur.
  - Kodlamaya hazır olunduğu belirtilir.
* **İstişare ve Kullanıcı Onay Protokolü:** Kullanıcı süreç, yöntem veya denetim konusunda fikir sorduğunda veya istişare istediğinde, doğrudan işlem/kodlama başlatılamaz. Önce net ve nesnel mühendislik görüşü sunulur. Kullanıcı açıkça **"Bismillah başla"**, **"başlayalım"** veya onay vermeden hiçbir denetim/değişiklik aksiyonu başlatılmaz.

## 2. Kodlama ve Token Tasarrufu Prensipleri
* **Token Ekonomisi:** Tüm yanıtlar ve doküman güncellemeleri olabildiğince kısa, net ve ekonomik tutulur.
* **Özet ve Maddeli Yanıt Standardı:** İstişare ve açıklamalarda yanıtlar 10-15 satır bandında tutulur; durum bildirimi sonrasında maddelerin altında 1-2 satırlık öz ve net açıklamalar sunulur. Ne aşırı boğucu kısalıkta ne de gereksiz uzunlukta tutulur; detay gerektiren konular adım adım istişare edilir.
* **Minimalist & Cerrahi Müdahale:** Yazılan veya güncellenen kodlar son derece minimal, odaklı ve etrafa yayılmadan yazılır.
* **Satır Sınırı:** Yardımcı bileşenler, modallar, eklentiler ve araç çubuklarında **400-450 satır** hedefi korunur. Form alanlarını, durum makinelerini ve tuval düzenini bir arada yöneten ana stüdyo ekranları (`BlogStudioView` vb.) için tavan sınır **azami 600 satır** olarak uygulanabilir; 600 satırı aşan durumlar modüler parçalara bölünür.
* **Hukuki ve Yasal Tanım Sayfaları İstisnası:** Kullanım Şartları, Gizlilik Politikası ve İletişim sayfaları (`terms.html`, `privacy.html`, `contact.html`) yasal ve kurumsal gereksinimler nedeniyle satır ve kelime sınırı kısıtlamalarından tamamen muaftır. Bu sayfalar yerli emsal firmaların (Logo, Akınsoft, Paraşüt) derinliği ve eksiksiz madde kapsamı birebir esas alınarak tam metin halinde hazırlanır.
* **Kapsam İzni:** Onay/talimat olmadan tüm repo genelinde arama veya izinsiz büyük değişiklik yapılmaz.
* **Teşhis ve Döngü Sınırı:** Bir hata veya teknik arızada kullanıcıyı habersiz bırakacak uzun komut döngülerine girilemez. En fazla 2-3 cerrahi teşhis adımından sonra durulur; tespit edilen kök neden ve atılacak adım kullanıcıya 1-2 cümleyle özetlenerek ilerlenir.

## 3. Dokümantasyon ve İlerleme Takibi
* Commit/Push öncesinde veya oturum sonunda yapılan işlemler `PROGRESS.md`, `CHANGELOG.md` veya `tasks.md` dosyalarına işlenir.
* **Türkçe & Tarih-Saat Formatı:** Tüm commit mesajları ve dokümantasyon notları anlaşılır **Türkçe açıklamalarla ve tam tarih-saat damgasıyla** (Örn: `01.10.2026 - 16:30`) yazılır.
* Kullanıcı süreçle ilgili genel/özel bir kural ifade ettiğinde fark edilir ve `AGENTS.md` dosyasına eklenerek kayıt altına alınır.

## 4. Ana Dal (Main) ve Canlı Yayın Protokolü
* **Ana Dal Çalışma Standardı:** Hem panel yapısı (`MSKLabsDesk`) hem de web arayüzü (`MSKLabsWeb`) tamamen normal yayına geçmiş olup, tüm geliştirmeler ve güncellemeler doğrudan ana dal (`main`) üzerinde yürütülür. Şimdilik doğrudan `main` dalında çalışıyoruz; kullanıcı açıkça yeni bir dala geçilmesini belirtmediği sürece doğrudan ana dalda kalınır, commit ve push işlemleri doğrudan `main` dalına yapılır.
* **Yedek Dal Güvencesi:** Canlıya geçiş öncesindeki kararlı durumlar (`OldMain`, `OldMaster` ve `DevAdmin`) yedek ve arşiv amaçlı olarak hem yerelde hem uzak repoda korunur; silinmez.
* **Push ve Dağıtım Protokolü (Kullanıcı Onay Zorunluluğu):** Her geliştirme adımında yerel commit serbestçe atılabilir; ancak kullanıcı açıkça "push yapalım" demeden kesinlikle uzak depoya (`git push`) push veya canlı yayın dağıtımı yapılamaz. Kullanıcının **"push yapalım"** veya **"commit ve push yapalım"** talimatı doğrudan **"canlı yayına atalım / deploy edelim"** anlamına gelir.
* **Yerel Öncelikli Doğrulama (Local-First Verification):** Değişiklikler doğrudan ana dalda geliştirilse dahi önce yerel sunucuda (`localhost`) derlenip test edilir; kullanıcıdan yerel görünüm ve işlevsellik için açık onay alınmadan uzak sunucuya (Cloudflare Pages / GitHub) push/dağıtım yapılmaz.
* **Kabul Kriteri:** Görevler ancak kod uygulandığında, arayüz-API-veritabanı entegrasyonu gerçek veriyle doğrulandığında ve regresyon testleri geçtiğinde `DoD` kriterini sağlar. Mock veri veya yüzeysel PASS yeterli kabul edilmez.

## 5. Dil ve Arayüz Kuralı (Admin UI vs. Web İçeriği)
* **Admin Paneli Arayüzü:** Yönetici panelinin kendi menüleri, butonları, bildirimleri ve yönetim ekranları tamamen **Türkçe** olarak sunulur (panel yöneticileri Türkçe bilen ekiptir).
* **Web İçerik Çoklu Dil & Statik HTML Kuralı (`IST-001` Bölüm 11):** CMS veritabanı ve AI çeviri araçları `TR`, `EN`, `AR` alanlarını korumaya devam eder; ancak `MSKLabsWeb` `main` dalı ikinci bir karara kadar **yalnızca Türkçe (`TR`) ve JS'siz saf statik HTML** olarak yayınlanır (`tasks_web_statik_gecis.md`). Web çıktısı üretilirken kullanıcı ayrıca istemedikçe `EN/AR` veya dinamik JS şablonu üretilmez.
* **Dil Etiketleri Standardı (Bayrak Emojisi Yasağı):** Sistem genelindeki hiçbir arayüzde (rozetler, sekmeler, butonlar, önizleme çubukları) bayrak emojileri (🇹🇷, 🇬🇧, 🇸🇦 vb.) veya ülke kodları (TRTR, GB EN, SA AR) kullanılmaz. Dil göstergeleri her yerde istisnasız yalın **TR**, **EN**, **AR** (veya Arapça için özel hazırlanmış kaligrafik yazı/svg) formatında sunulur.

## 6. Nesnel Mühendislik ve Dürüst İstişare İlkesi (Övgü ve Pohpohlama Yasağı)
* Kullanıcıya yönelik yapay övgüler, pohpohlama veya abartılı ifadeler ("harika, süper, mühendislik harikası" vb.) kesinlikle kullanılmaz.
* İstişarelerde asistanın yegane görevi; nesnel, tarafsız ve soğukkanlı bir mühendis gibi davranmak, fikirdeki açıkları, riskleri ve tutarsızlıkları sansürsüzce ortaya koymak, doğru ve en verimli teknik yolu savunmaktır.


## 7. Kurumsal E-Posta ve İletişim Mimarisi Kuralı
* **Vitrinde Gmail Yasağı:** Hiçbir kullanıcı arayüzünde (`MSKLabsWeb`, `contact.html`, `apps/*`, `config.js`) `@gmail.com` adresi sergilenemez. Vitrinde daima kurumsal `iletisim@msklabs.org` (veya `contact@msklabs.org`) kullanılır.
* **Destek Masası Önceliği:** Tüm destek ve kullanıcı temaslarında birincil kanal takip numaralı `destek.html` formudur; kullanıcılar doğrudan e-postaya yönlendirilmez. E-postalar SEO, AdSense ve meşruiyet onayı içindir.
* **Email Routing & Gönderici Standardı:** Tüm gelen kurumsal mailler (`iletisim@`, `contact@`, `destek@`, `support@`, `admin@`, `bildirim@`, `noreply@`, `bilgi@`, `info@` ve Catch-All) Cloudflare üzerinden tek merkez `msklabs.org@gmail.com` kutusuna akar. Giden onay postaları Resend üzerinden `bildirim@msklabs.org` / `noreply@msklabs.org` ile çıkar. Ayrıntılar için bkz: `docs/architecture/KURUMSAL_EPOSTA_VE_ROUTING_MIMARISI.md`.

## 8. Ekosistem Telemetri & İstişare Ayna Kuralı (IST-013)
* **1:1 Ayna Senkronizasyonu:** `docs/architecture/013-ekosistem-telemetri-cihaz-kimligi-ve-istatistik-mimarisi.md` dosyası, `D:\Code\istisare\istisareler\013-ekosistem-telemetri-cihaz-kimligi-ve-istatistik-mimarisi.md` ile birebir aynalıdır.
* **Güncelleme Zorunluluğu:** Herhangi bir tarafta (uygulama veya `MSKLabsDesk` tarafında) telemetri/kimlik/şema değişikliği yapıldığında her iki dosya da aynı anda güncellenir ve Bölüm 11'deki senkronizasyon günlüğüne kaynak repo ile tarih-saat notu düşülür.

## 9. Release, İkili Dosya Adlandırma & Melez Dağıtım Kuralı (IST-015 / IST-016)
* **Standart Dosya Adı (`IST-015`):** `MSKLabsDesk` `/dl/:appSlug/:version` ve R2 eşlemelerinde `app-release.apk` / `app-debug.apk` gibi genel isimler **kesinlikle kullanılmaz**. Tüm public ikili dosyalar **`<UygulamaAdı>-vX.Y.Z.<uzantı>`** (ör. `RekatSay-v1.3.1.apk`) adıyla saklanır ve sunulur.
* **5 Aşamalı Geçiş (`IST-016`):** R2 (`msklabs-releases`) → `MSKLabsDesk` `/dl/` Worker rotası → `MSKLabsApps` katalog/manifest → `MSKLabsWeb` → Uçtan uca doğrulama sırası bozulmadan yürütülür.

## Response Budget & Commit Format (Mandatory)
- **<= 10 Lines Limit:** Keep ALL replies concise, bulleted, and strictly **<= 10 lines total** (1–3 lines for Yes/No, max 1–2 lines/single sentence per bullet). No unrequested elaboration unless asked.
- **Commit Format:** On user-approved commits, summarize the change clearly in Turkish followed by `(yy/mm/dd_hh.mm - ev)` or `(yy/mm/dd_hh.mm - işyeri)` (e.g., `HTML dönüşümü istişaresi yapıldı (26/12/07_19.20 - ev)`). Bundan sonraki tüm commit ve push notlarında tarih ve saatten sonra çalışılan konum (`ev` veya `işyeri`) mutlaka belirtilir.

## 10. `blogs` İçerik Aktarımı ve Birebir Çeviri Kuralı
- **`blogs` Metinlerinde Sıfır Değişiklik:** `D:\Code\mskaymaz\blogs` reposundan alınan yazılarda hiçbir düzeltme, değiştirme, ekleme, kısaltma, uzatma, yumuşatma veya noktalama değişikliği **kesinlikle yapılmaz**; Türkçe metin birebir aktarılır.
- **Birebir EN / AR Çeviri:** İngilizce (`EN`) ve Arapça (`AR`) çevirilerde de anlam, üslup veya ifade hafifletilmeden/yumuşatılmadan mümkün olan en sadık ve birebir karşılık verilir; Türkçe okuyanın anladığının aynısı diğer dillerde de anlaşılmalıdır.
- **Sıfır Uzunluk/Kelime Sınırı:** Yazılarda, bloglarda ve açıklama metinlerinde kelime, harf veya satır sayısı sınırı uygulanmaz; metinler ne kadar yazıldıysa o kadar eksiksiz yayınlanır.
- **`IST-001` Tek-Dosya (`TR`/`EN`/`AR`) ve İstatistik Yapısı Kontrolü:** `blogs` reposundan web arayüzüne (`blog.js`, `blog_posts.json`, D1) aktarım yapılırken her makale `.md` dosyasında `TR` ana metni ile `---` / `<!-- LANG:EN -->` ve `---` / `<!-- LANG:AR -->` bölümlerinin eksiksiz yer aldığı, her dil bölümünün kendi altında veya üstünde yalnızca o dilin ana metin bloğu üzerinden hesaplanmış **4 zorunlu metriği (Harf/Karakter, Kelime, Satır, Paragraf)** içeren istatistik yapısının bulunduğu ve çevirilerin `TR` metnini hem **içerik** hem **istatistiksel paralellik** açısından karşıladığı doğrulanır.
- **Web Arayüzüne İstatistik Verisi Aktarılmaz:** Doğrulama için kullanılan bu istatistik yapıları ve sayım verileri yalnızca kaynak `.md` dosyalarında kalır; web arayüzüne (`MSKLabsWeb` / D1) kesinlikle eklenmez.

## 11. Blog Gezinti & Seri Yazı Dizisi Standardı (`MSKLabsWeb` / `blogs` / `MSKLabsDesk`)
- **Zorunlu Önceki / Sonraki (`#postPrevNextBox`):** Seri olsun veya olmasın **istisnasız tüm** blog yazılarının en altında (`#readContent` / varsa `#postSeriesBox` sonrası) aynı `type` içindeki bir önceki ve bir sonraki yazıya yönlendiren `#postPrevNextBox` kartları bulunur; `seriesId` ile gizlenmez.
- **Seri Yazılarda Ekstra Dizin (`#postSeriesBox`):** `seriesId` ve `seriesOrder` tanımlı seri yazılarda, `#postPrevNextBox`'a **ek olarak** hemen üstünde tüm seri bölümlerini listeleyen ve aktif bölümü vurgulayan `#postSeriesBox` kutusu **mutlaka** yer alır.
- **Seri Linki Nasıl Bulunur / Üretilir:** `blog.js` içinde `blogPostsData` `p.seriesId === currentPost.seriesId` ile filtrelenip `seriesOrder` ile sıralanır; her bölüm linki `buildBlogLangUrl('/blog/' + p.type + '/' + getPostCodeSlug(p, lang))` ve `openPost(p.id)` ile otomatik üretilir. Aktarımda (`blog_posts.json` / D1) `seriesId` ve `seriesOrder` korunmalıdır.
