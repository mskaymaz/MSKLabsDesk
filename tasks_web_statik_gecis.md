# MSKLabsWeb — Statik HTML Geçişi ve AdSense Uyumluluk Takip Listesi (`tasks_web_statik_gecis.md`)

> **Oluşturulma:** 05.12.2026 - 12:08 | **Güncelleme:** 08.12.2026 - 16:33
> **Amaç:** `MSKLabsWeb` mevcut çok dilli yapısını (`TR+EN+AR+JS`) `js` dalına yedekleyip, `main` dalında yalnızca Türkçe (`TR`), metni doğrudan HTML içine yerleşmiş, tek `/blog` çatılı, temiz ve AdSense uyumlu statik web mimarisine geçmek.
> **Durum Sütunları:** `İ` = İncelendi · `D` = Düzenlendi · `O` = Yerelde Onaylandı

---

## Faz 0 — Dal Yedekleme & Altyapı Hazırlığı
- [x] `MSKLabsWeb` mevcut çalışır durumu yerel `js` dalına (`git branch js`) yedeklendi (`origin/js` push kullanıcı onayıyla).
- [x] `vite.config.ts` / `src/index.ts` çok dilli (`build_i18n_seo.ts`, `/en/`, `/ar/`, `blog.js`) bağımlılıklarının `main` dalından temizlenmesi.
- [x] Ortak statik `<header>`, `<nav>`, `<footer>` ve sahte reklam (`ad-placeholder`) temizliği standardının belirlenmesi.

---

## Faz 1 — Kök Sayfalar (25 Dosya)

| # | Dosya | Açıklama / Karar | İ | D | O |
|---|---|---|---|---|---|
| 1 | `index.html` | Ana Sayfa (saf TR, doğrudan HTML) | [x] | [x] | [x] |
| 2 | `apps.html` | Uygulamalar Dizini (yalnızca aktif uygulamalar) | [x] | [x] | [x] |
| 3 | `vitrin.html` | Vitrin (`apps.html` ile tekilleştirme / `301`?) | [x] | [x] | [x] |
| 4 | `download.html` | Silindi (eski yönlendirme) | [x] | [x] | [x] |
| 5 | `about.html` | Hakkımızda | [x] | [x] | [x] |
| 6 | `bizkimiz.html` | Biz Kimiz | [x] | [x] | [x] |
| 7 | `contact.html` | İletişim (`iletisim@msklabs.org`) | [x] | [x] | [x] |
| 8 | `destek.html` | Destek Masası (form/API korunarak) | [x] | [x] | [x] |
| 9 | `faq.html` | Sıkça Sorulan Sorular | [x] | [x] | [x] |
| 10 | `privacy.html` | Gizlilik Politikası | [x] | [x] | [x] |
| 11 | `terms.html` | Kullanım Şartları | [x] | [x] | [x] |
| 12 | `kvkk.html` | KVKK Aydınlatma Metni | [x] | [x] | [x] |
| 13 | `cookies.html` | Çerez Politikası | [x] | [x] | [x] |
| 14 | `changelog.html` | Silindi (bağlantısız eski sayfa) | [x] | [x] | [x] |
| 15 | `roadmap.html` | Silindi (bağlantısız eski sayfa) | [x] | [x] | [x] |
| 16 | `status.html` | Sistem Durumu | [x] | [x] | [x] |
| 17 | `promo.html` | Silindi (bağlantısız eski sayfa) | [x] | [x] | [x] |
| 18 | `404.html` | Özel 404 (`noindex, follow`) | [x] | [x] | [x] |
| 19 | `maintenance.html` | Bakım Modu (`noindex, nofollow`) | [x] | [x] | [x] |
| 20 | `app.html` | Panel önizleme için korundu (sitemap dışı) | [x] | [x] | [x] |
| 21 | `dl.html` | Silindi (eski yönlendirme) | [x] | [x] | [x] |
| 22 | `ist.html` | Silindi (eski yardımcı) | [x] | [x] | [x] |
| 23 | `pages.html` | Silindi (eski yardımcı) | [x] | [x] | [x] |
| 24 | `review-route.html` | Silindi (eski yardımcı) | [x] | [x] | [x] |
| 25 | `who-we-are.html` | Silindi (`/bizkimiz` `301`) | [x] | [x] | [x] |

---

## Faz 2 — Uygulama Sayfaları (`apps/*.html` — 11 Dosya)

| # | Dosya | Açıklama / Durum | İ | D | O |
|---|---|---|---|---|---|
| 1 | `apps/haydinamaza.html` | Haydi Namaza | [x] | [x] | [x] |
| 2 | `apps/rekatsay.html` | RekatSay | [x] | [x] | [x] |
| 3 | `apps/date-counter.html` | Silindi (`date_counter` `301`) | [x] | [x] | [x] |
| 4 | `apps/date_counter.html` | Date Counter (Ana Sayfa) | [x] | [x] | [x] |
| 5 | `apps/enyakin.html` | EnYakın | [x] | [x] | [x] |
| 6 | `apps/notes.html` | Silindi (planlama kartı, `/apps.html#upcoming`) | [x] | [x] | [x] |
| 7 | `apps/deskpilot.html` | DeskPilot | [x] | [x] | [x] |
| 8 | `apps/docuedit.html` | Silindi (planlama kartı, `/apps.html#upcoming`) | [x] | [x] | [x] |
| 9 | `apps/gcpiluyari.html` | GCPilUyarı | [x] | [x] | [x] |
| 10 | `apps/pdflayout.html` | Silindi (planlama kartı, `/apps.html#upcoming`) | [x] | [x] | [x] |
| 11 | `apps/emekli.html` | Silindi (`date_counter` `301`) | [x] | [x] | [x] |

---

## Faz 3 — Tek Blog Çatısı (`/blog`) ve 14 Yazı (`blogs/blog/*.md` → `blog/<slug>.html`)

### Mevcut Blog Rotaları (4 Dosya)
| # | Dosya | Açıklama / Karar | İ | D | O |
|---|---|---|---|---|---|
| 1 | `blog/blog.html` | Tek çatı Blog Dizin Sayfası (`/blog` / `index.html`) | [x] | [x] | [x] |
| 2 | `blog/bizce.html` | Silindi (`/blog` `301`) | [x] | [x] | [x] |
| 3 | `blog/anilts.html` | Silindi (`/blog` `301`) | [x] | [x] | [x] |
| 4 | `blog/guncel.html` | Silindi (`/blog` `301`) | [x] | [x] | [x] |

### Bireysel Blog Yazıları (14 Yazı — `AGENTS.md` Madde 10 & 11 Uyumlu)
| # | Kaynak (`blogs/blog/`) | Hedef Statik HTML | İ | D | O |
|---|---|---|---|---|---|
| 1 | `001-blog-nedir.md` | `blog/blog-nedir.html` | [x] | [x] | [x] |
| 2 | `002-neden-ucretsiz.md` | `blog/neden-ucretsiz.html` | [x] | [x] | [x] |
| 3 | `003-macin-ertelenme-dudugu-calar.md` | `blog/macin-ertelenme-dudugu-calar.html` | [x] | [x] | [x] |
| 4 | `004-meb-projesi-01-giris.md` | `blog/meb-projesi-01-giris.html` (Seri) | [x] | [x] | [x] |
| 5 | `005-meb-projesi-02-kademeli-egitim.md` | `blog/meb-projesi-02-kademeli-egitim.html` (Seri) | [x] | [x] | [x] |
| 6 | `006-meb-projesi-03-sinav-ve-kota.md` | `blog/meb-projesi-03-sinav-ve-kota.html` (Seri) | [x] | [x] | [x] |
| 7 | `007-meb-projesi-04-sinav-merkezleri.md` | `blog/meb-projesi-04-sinav-merkezleri.html` (Seri) | [x] | [x] | [x] |
| 8 | `008-meb-projesi-05-universite-gecis.md` | `blog/meb-projesi-05-universite-gecis.html` (Seri) | [x] | [x] | [x] |
| 9 | `009-meb-projesi-06-ogretmen-ve-denetleme.md` | `blog/meb-projesi-06-ogretmen-ve-denetleme.html` (Seri) | [x] | [x] | [x] |
| 10 | `010-hulusi-bey.md` | `blog/hulusi-bey.html` | [x] | [x] | [x] |
| 11 | `011-meslekci-mehmet-amca.md` | `blog/meslekci-mehmet-amca.html` | [x] | [x] | [x] |
| 12 | `012-tavuk-cevirme.md` | `blog/tavuk-cevirme.html` | [x] | [x] | [x] |
| 13 | `013-lavaboda-abdest-israf-haramdir.md` | `blog/lavaboda-abdest-israf-haramdir.html` | [x] | [x] | [x] |
| 14 | `014-doc-fati-dans-dersinde.md` | `blog/doc-fati-dans-dersinde.html` | [x] | [x] | [x] |

---

## Faz 4 — Son Doğrulama, `sitemap.xml` ve Canlı Yayın
- [x] Worker (`src/index.ts`) `301` yönlendirmeleri ve statik `/blog/<slug>` çözümlemesi.
- [x] Tek kaynaklı `sitemap.xml` ve `robots.txt` doğrulaması.
- [x] Ham HTML (`Ctrl+U`) testi, AdSense (`ads.txt` + `adsbygoogle.js`) ve yerel tam onay.
- [x] Kullanıcı onayı ile `origin/js` + `origin/main` push ve canlı yayın.
