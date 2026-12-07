# MSKLabsWeb — Statik HTML Geçişi ve AdSense Uyumluluk Planı (`tasks_web_statik_gecis.md`)

> **Oluşturulma:** 05.12.2026 - 12:08  
> **Amaç:** `MSKLabsWeb` mevcut çalışır yapısını (TR + EN + AR + JS) bütünüyle `js` dalına yedekleyip, `main` dalında yalnızca Türkçe (`TR`), metni doğrudan HTML içine yerleşmiş (runtime JS içerik yüklemesiz), tek `/blog` çatılı, temiz ve AdSense uyumlu statik web mimarisine geçmek.

---

## Faz 0 — Dal (Branch) Yedekleme ve Hazırlık
- [ ] `MSKLabsWeb` içindeki mevcut tüm çalışır yapıyı (TR, EN, AR ve JS dosyaları eksiksiz) **`js`** dalına (`git branch js`) birebir almak ve uzak depoya (`origin/js`) yedeklemek.
- [ ] `main` dalında geçiş öncesi aktif kullanılan görselleri, CSS/tasarım varlıklarını, Worker (`src/`), D1/API uç noktalarını (destek formu, yorumlar, telemetri, `/dl/`) ve yönlendirmeleri tespit edip korumaya almak.
- [ ] `main` dalındaki karmaşık çok dilli (`build_i18n_seo.ts`, `/en/`, `/ar/`, `blog.js` ile dinamik içerik basımı) kalıntıları temizleyerek `wrangler.toml` (`./dist`) ve Worker (`src/index.ts`) ile uyumlu saf TR statik HTML üretim düzenine geçmek.

---

## Faz 1 — Ortak Arayüz, Temizlik ve Teknik SEO Standartları
- [ ] Ortak sayfa iskeleti (`<head>`, semantik `<header>/<nav>`, `<main>`, `<footer>`), açık/koyu tema desteği ve mevcut görsel tasarım dilini JS içerik bağımlılığı olmadan kurmak.
- [ ] Tüm HTML dosyalarındaki sahte reklam yer tutucularını (`ad-placeholder`, `Masaüstü Sol/Sağ Reklam`, `120x300`, `120x600`, `728x90` vb.) tamamen silmek.
- [ ] `"Geliştirme Devam Ediyor"`, `"Development In Progress"`, `"Request EN Version from Lab"` ibarelerini ve yarım kalmış sayfaları yayından/menüden çıkarmak.
- [ ] Tüm sayfalara yalnızca kendi temiz, uzantısız Türkçe URL'sini gösteren `<link rel="canonical" href="https://msklabs.org/..." />` etiketini eklemek (`?lang=` parametresi olmadan).
- [ ] Cloudflare Worker ([src/index.ts](file:///D:/Code/mskaymaz/MSKLabsWeb/src/index.ts)) üzerinde `/blog/<slug>` isteklerinin tek SPA kabuğuna değil doğrudan ilgili fiziksel statik HTML dosyasına (`/blog/<slug>.html`) gitmesini sağlamak.
- [ ] `dev.msklabs.org` (`X-Robots-Tag: noindex, nofollow` + `/robots.txt` `Disallow: /`) ve `panel.msklabs.org` (`noindex` + `robots.txt`) korumasını canlı doğrulamak.

---

## Faz 2 — Ana Sayfa, Kurumsal ve Genel Sayfalar (Her Sayfa Tek Tek Statik HTML)

### Ana ve Vitrin Sayfaları
- [ ] `index.html` — Ana Sayfa (yalnızca TR, doğrudan yerleşik HTML içerik)
- [ ] `apps.html` — Uygulamalar Dizini (yalnızca yayına hazır aktif uygulamalar)
- [ ] `vitrin.html` — Vitrin Sayfası (veya `apps.html` ile birleşecekse `301` yönlendirme kararı)
- [ ] `download.html` — İndirme Merkezi (`/dl.html` ile tekilleştirme)

### Kurumsal ve Yasal Sayfalar (Tam Metin, JS'siz Statik HTML)
- [ ] `about.html` — Hakkımızda
- [ ] `bizkimiz.html` — Biz Kimiz (`/who-we-are` ile çakışma temizliği)
- [ ] `contact.html` — İletişim (`iletisim@msklabs.org` kurumsal e-posta standardı ile)
- [ ] `destek.html` — Destek Masası (API/Worker form entegrasyonu korunarak)
- [ ] `faq.html` — Sıkça Sorulan Sorular (SSS)
- [ ] `privacy.html` — Gizlilik Politikası
- [ ] `terms.html` — Kullanım Şartları
- [ ] `kvkk.html` — KVKK Aydınlatma Metni
- [ ] `cookies.html` — Çerez Politikası

### Yardımcı ve Sistem Sayfaları
- [ ] `changelog.html` — Sürüm Notları
- [ ] `roadmap.html` — Yol Haritası
- [ ] `status.html` — Sistem Durumu
- [ ] `promo.html` — Tanıtım Sayfası (gerekliyse statik TR, değilse temizleme/yönlendirme)
- [ ] `404.html` — Özel 404 Sayfası (`noindex, follow`)
- [ ] `maintenance.html` — Bakım Modu Şablonu (`noindex, nofollow`)
- [ ] Eski yardımcı/yönlendirme dosyalarının (`app.html`, `dl.html`, `ist.html`, `pages.html`, `review-route.html`, `who-we-are.html`) temizlenmesi veya `301` ile yönlendirilmesi

---

## Faz 3 — Uygulama Sayfaları (`apps/*.html` — Her Biri Tek Tek)
> **Not:** Yayında kalacak aktif uygulamalar kısa indirme kartı yerine amaç, local-first mimari, adım adım kullanım kılavuzu, `<details>` SSS ve sürüm notları içeren doyurucu statik HTML + `SoftwareApplication`/`FAQPage` JSON-LD ile hazırlanır. Henüz hazır olmayanlar menü ve `sitemap.xml` dışı bırakılır.

- [ ] `apps/haydinamaza.html` — Haydi Namaza
- [ ] `apps/rekatsay.html` — RekatSay (yayın durumu netleştirilip aktifse kılavuzlu tam sayfa, taslaksa yayından/menüden çekme)
- [ ] `apps/date_counter.html` — DateCounter (`apps/date-counter.html` ile tekilleştirme / `301`)
- [ ] `apps/enyakin.html` — EnYakın
- [ ] `apps/notes.html` — Notes
- [ ] `apps/deskpilot.html` — DeskPilot
- [ ] `apps/docuedit.html` — DocuEdit
- [ ] `apps/gcpiluyari.html` — GCPilUyarı
- [ ] `apps/pdflayout.html` — PDF Layout
- [ ] `apps/emekli.html` — Emekli (aktif/taslak durumuna göre tam sayfa veya `301`/kaldırma)

---

## Faz 4 — Tek Blog Çatısı (`/blog`) ve 16 Blog Yazısı (Her Yazı Tek Tek Statik HTML)
> **Kurallar:**
> 1. `Bizce`, `Anıltılar`, `Güncel` ayrı kategori sayfaları (`/blog/bizce`, `/blog/anilts`, `/blog/guncel`) tek **`/blog`** dizini altında toplanır; eski kategori URL'leri `301` ile `/blog` adresine yönlendirilir.
> 2. `AGENTS.md` Madde 10 gereği `blogs` kaynak metinleri kelimesi kelimesine **birebir** aktarılır (ekleme/kısaltma/değiştirme yapılmaz).
> 3. `AGENTS.md` Madde 11 gereği tüm yazıların altında `#postPrevNextBox`, seri yazılarda ayrıca üstünde `#postSeriesBox` yer alır (tüm linkler gerçek `<a href="/blog/...">`).
> 4. Yorum/beğeni gibi dinamik etkileşimler varsa sayfa içeriğini bozmadan ilerleyici (progressive) olarak bağlanır; makale gövdesi tamamen statik HTML olarak gelir ve her yazıda semantik `<time>` yayın tarihi ile `Article` JSON-LD şeması bulunur.

### Blog Dizin ve Eski Kategori Yönlendirmeleri
- [ ] `/blog/index.html` (`blog.html`) — Tek çatı Blog Dizin Sayfası (16 yazının tamamını gerçek `<a href="/blog/<slug>">` kartlarıyla statik listeler)
- [ ] Eski kategori rotaları (`blog/bizce.html`, `blog/anilts.html`, `blog/guncel.html`) için `/blog` adresine `301` yönlendirmesi

### Bireysel Blog Yazıları (`blog/<slug>.html` — 16 Yazı)
- [ ] **#1** `blog/bizce-nedir.html` — *BİZCE Nedir? — Sessiz Kalabalığın Sesi ve Başka Bir Pencere*
- [ ] **#2** `blog/aniltilar-nedir.html` — *ANILTILAR Nedir? — Yaşanmışlıklardan İbret, Tecrübelerden Hikmet*
- [ ] **#3** `blog/guncel-nedir.html` — *GÜNCEL Nedir? — Görünenin Ötesine Bakmak*
- [ ] **#4** `blog/neden-ucretsiz.html` — *Neden Ücretsiz? — Neden Kullanıcıyı Önceleyen Bir Yazılım Anlayışı?*
- [ ] **#5** `blog/macin-ertelenme-dudugu-calar.html` — *Maçın Ertelenme Düdüğü Çalar, Herkes Kaldığı Yerden Devam Eder*
- [ ] **#6** `blog/meb-projesi-2012-giris.html` — *Sınavsız Geçiş Projesi Bölüm 1 — Giriş: Neden Yazıldı, Neden Duyulmadı?* (Seri)
- [ ] **#7** `blog/meb-projesi-2012-kademeli-egitim.html` — *Sınavsız Geçiş Projesi Bölüm 2 — Kademeli Eğitim ve Ders Grupları* (Seri)
- [ ] **#8** `blog/meb-projesi-2012-sinav-ve-kota.html` — *Sınavsız Geçiş Projesi Bölüm 3 — Öğrenci Sınavı, Dinamik Puanlama ve Kota Sistemi* (Seri)
- [ ] **#9** `blog/meb-projesi-2012-sinav-merkezleri.html` — *Sınavsız Geçiş Projesi Bölüm 4 — Bağımsız Sınav Merkezleri* (Seri)
- [ ] **#10** `blog/meb-projesi-2012-universite-gecis.html` — *Sınavsız Geçiş Projesi Bölüm 5 — Üniversiteye Geçiş, Puanlama ve 4 Aşamalı Averaj Sistemi* (Seri)
- [ ] **#11** `blog/meb-projesi-2012-ogretmen-ve-denetleme.html` — *Sınavsız Geçiş Projesi Bölüm 6 — Öğretmenin Öğretimi, Uzmanlık Basamakları ve Denetleme* (Seri)
- [ ] **#12** `blog/hulusi-bey-amca.html` — *Hulusi Bey Amca*
- [ ] **#13** `blog/meslekci-mehmet-amca.html` — *Meslekçi Mehmet Amca*
- [ ] **#14** `blog/tavuk-cevirme.html` — *Tavuk Çevirme*
- [ ] **#15** `blog/lavaboda-abdest-israf-haramdir.html` — *Lavaboda Abdest, İsraf Haramdır*
- [ ] **#16** `blog/doc-fati-dans-dersinde.html` — *Miss Doç. Fati Dans Dersinde*

---

## Faz 5 — Yönlendirmeler, Doğrulama ve Canlı Yayın
- [ ] Eski `.html`, `?lang=`, `/en/*`, `/ar/*`, `/blog/bizce*`, `/blog/anilts*`, `/blog/guncel*` URL'leri için Worker/`_redirects` `301`/`302` kurallarını tanımlamak.
- [ ] Tek kaynaklı, yalnızca yayına hazır temiz Türkçe URL'leri içeren `sitemap.xml` ve `robots.txt` yapısını doğrulamak (Worker'daki çift `sitemap.xml` çakışmasını gidermek).
- [ ] **Ham HTML (`Ctrl+U`) Testi:** Tüm sayfalarda JS kapalıyken bile başlık, metin, görsel ve linklerin eksiksiz göründüğünü doğrulamak.
- [ ] **Temizlik & AdSense Doğrulaması:** Üretilen tüm sayfalarda sıfır `ad-placeholder`, sıfır `"Geliştirme Devam Ediyor"`, sıfır yabancı dil karışması, geçerli `canonical` + JSON-LD (`Article` / `SoftwareApplication` / `FAQPage`), `ads.txt` (`pub-2352990136419931`) ve `adsbygoogle.js` bütünlüğünü doğrulamak.
- [ ] Yerel sunucuda (`localhost`) tam kontrol ve kullanıcı onayı sonrası `main` dalını canlıya (`msklabs.org`) deploy etmek.
- [ ] Google Search Console'a yeni `sitemap.xml` göndermek, eski `?lang=` / `/en/` / `/ar/` / `dev.msklabs.org` URL'leri için kaldırma talebi oluşturmak ve yeniden tarama sonrası AdSense başvurusunu göndermek.
