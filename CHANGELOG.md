# MSKLabsDesk — Değişiklik Günlüğü (CHANGELOG.md)
> **Amaç:** Git commit ve push öncesinde projede yapılan teknik değişikliklerin versiyon, tarih ve saat bazlı kaydedildiği dokümandır.

## [03.12.2026 - 14:51] - GA4 Kurumsal Yetki Devri, AdSense Bağlantısı & Panel `authuser` Yönlendirmesi
- **GA4 Yetki & AdSense Bağlantısı:** `536224806` (MSK Labs Web) mülkü ve `393654074` (MskLabs.org) hesabı için `msklabs.org@gmail.com` adresine **Yönetici** yetkisi tanımlandı; AdSense (`pub-2352990136419931`) ürün bağlantısı etkinleştirildi.
- **Panel Yönlendirmeleri (`WebAnalyticsCards.tsx`, `WebAnalyticsTab.tsx`):** `buildGaUrl` yardımcısı ile tüm dış GA4 konsol bağlantıları `?authuser=msklabs.org@gmail.com#/p536224806/...` adresine yönlendirildi.
- **Doğrulama:** `frontend` altında `npm run build` (`tsc -b && vite build`) 0 hata ile tamamlandı.

---

## [28.11.2026 - 15:43] - Node.js LTS Kurulumu & `CREDENTIALS.enc` Kasa Kilitleme
- **Ortam & Doğrulama:** `Node.js v26.13.1` (`OpenJS.NodeJS.LTS`) kuruldu; `MSKLabsWeb` JS dosyaları (`ads-loader.js`, `layout.js`, `config.js`) `node --check` ile 0 hata doğrulandı.
- **Kimlik Kasası (`CREDENTIALS.enc`):** `node scripts/vault.js lock` ile `CREDENTIALS.local.md` (AdSense `msklabs.org@gmail.com` / `pub-2352990136419931` / `9902544132`) AES-256-GCM kasasına (`3268` bayt) kilitlendi.

---

## [28.11.2026 - 15:30] - AdSense Kasa Notu (`CREDENTIALS.local.md`) & Başvuru Tamamlandı
- **Kimlik Kasası (`CREDENTIALS.local.md`):** `6. Google AdSense Hesap Bilgileri` (`msklabs.org@gmail.com`, `pub-2352990136419931`, `9902544132` ve kapatılan eski hesaplar) yerel kasaya eklendi. *(Not: Bu makinede güncel Node.js PATH'te bulunmadığı için `node scripts/vault.js lock` ile `CREDENTIALS.enc` güncellemesi Node.js kurulu ortamda yapılacaktır.)*
- **Başvuru Durumu:** `msklabs.org` inceleme talebi (`28.11.2026 - 14:46`) gönderildi ve ödeme profili isim/adres bilgileri girildi.

---

## [28.11.2026 - 14:48] - Kurumsal AdSense Hesabına Geçiş (`msklabs.org@gmail.com`)
- **Tekil AdSense Hesap Standardı:** Eski iki yinelenen/AdMob bağlantılı hesap (`pub-7458139167668436` ve `pub-8005300749197156`) tamamen iptal edilip kapatıldı; aktif kurumsal yayıncı kimliği **`pub-2352990136419931`** (Müşteri Kimliği: `9902544132`, Etkin Ürün: `İçerik`, E-posta: `msklabs.org@gmail.com`) olarak güncellendi.
- **Worker & Web Senkronu (`backend/wrangler.toml`, `MSKLabsWeb`):** `ADSENSE_PUBLISHER_ID` / `ADSENSE_CLIENT_ID` ve web arayüzündeki (`ads.txt`, `config.js`, `layout.js`, `index.html`) tüm kimlikler `pub-2352990136419931` ile güncellendi.

---

## [28.11.2026 - 14:18] - AdSense Hesap Konsolidasyonu ve Yayıncı Kimliği Güncellemesi
- **Tekil AdSense Hesap Standardı:** Yinelenen `pub-7458139167668436` (`mskaymaz05@gmail.com`) hesabı kapatıldı; aktif yayıncı kimliği **`pub-8005300749197156`** (Müşteri Kimliği: `5102466332`, `mustafasalihkaymaz@gmail.com`) olarak tekilleştirildi.
- **Worker Ortam Değişkenleri (`backend/wrangler.toml`):** `[vars]` altına `ADSENSE_PUBLISHER_ID = "pub-8005300749197156"` ve `ADSENSE_CLIENT_ID = "ca-pub-8005300749197156"` eklendi.
- **Web Arayüzü Uyumluluğu (`MSKLabsWeb`):** `ads.txt`, `public/ads.txt`, `config.js` ve `index.html` kimlikleri güncellendi; `ads-loader.js` boş yer tutucuları gizleyecek şekilde sertleştirildi; `layout.js` tüm içerik sayfalarına `adsbygoogle.js` enjekte edecek şekilde güncellendi; `apps.html` reklam/ücretsiz metin çelişkisi giderildi.

---

## [27.11.2026 - 16:23] - Topbar Sadeleştirme & Ekosistem Genel Tarama Notu
- **Yönetici Paneli (`Topbar.tsx`):** Üst çubuktaki salt bilgilendirme amaçlı kullanıcı avatar/isim etiketi kaldırıldı.
- **Ekosistem Denetim Notu:** `D_GcPiluyari`, `D_HaydiNamaza`, `M_HaydiNamaza`, `D_PDFLayout` ve `D_DeskPilot` repolarında repo ve uygulama eksikleri genel tarama yapıldı; tespit edildi (`27.11.2026 - 16:23`).

---

## [27.11.2026 - 12:39] - DateCounter v1.1.1 R2 Dağıtımı
- **İndirme Proxy (`downloadProxy.ts`):**
  - `KNOWN_R2_ASSETS.date_counter` kaydı `v1.1.1` (`DateCounter-v1.1.1.exe`) için güncellendi; `DateCounter-v1.1.1.exe` Cloudflare R2 (`msklabs-releases/date_counter/v1.1.1/`) üzerine yüklendi.

---

## [26.11.2026 - 17:09] - Talep Onay E-Postası Özet Paneli ve Mesaj Kutusu
- **Onay E-Postası Zenginleştirme (`emailTemplates.ts`, `support.ts`):**
  - `getTicketConfirmationEmail` şablonuna üst bilgi paneli (Talep Grubu, Uygulama, Sürüm, Ortam/Platform, Konu) ve onay/iptal butonlarının üstünde çerçeveli talep metni kutusu eklendi (TR/EN/AR destekli, XSS korumalı).
  - `POST /api/support` (`support.ts`) çağrısı `category`, `appSource`, `appVersion`, `osSource`, `subject` ve `content` verilerini şablona iletecek şekilde güncellendi.

---

## [25.11.2026 - 11:56] - R2 Hızlı Dağıtım (DIST-CDN-001) & Ekosistem Telemetri Merkezi (TELEMETRY-ECO-001)
- **Cloudflare R2 & Dağıtım Proxy (`DIST-CDN-001`):**
  - `msklabs-releases` bucket'ı ve `releases.msklabs.org` domain'i kuruldu; ilk 3 aktif paket yüklendi.
  - `backend/migrations/0022_download_stats.sql` ve `backend/src/routes/downloadProxy.ts` eklendi (`GET /dl/:appSlug/:version`, `GET /api/admin/downloads/summary`).
- **Ekosistem Telemetri & Panel (`TELEMETRY-ECO-001`):**
  - `backend/migrations/0023_telemetry_eco.sql`, `backend/src/routes/telemetry.ts`, `support.ts` ve `adminInboxUnified.ts` güncellendi.
  - `frontend/src/views/AnalyticsView.tsx` iki sekmeli hale getirildi; `TelemetryView.tsx` ve `WebAnalyticsTab.tsx` eklendi.
  - `tasks.md` içine gelecek UX sadeleştirme notu (`UX-MENU-001`) işlendi.

---

## [24.11.2026 - 16:37] - Ekosistem Telemetri (IST-013), Melez Dağıtım (IST-016), İstemci Rehberi (IST-017) ve Uçtan Uca Yol Haritası
- **Mimari İstişare & Doküman Güncellemeleri (`013`, `016`, `017`, `tasks.md`):**
  - `DIST-CDN-001` ve `TELEMETRY-ECO-001` kararları 20–30 uygulama (50–100 MB) ölçeğine göre netleştirildi; panelde R2/Arşiv rozeti yerine gerçek kurulum/açılış ve çapraz uygulama korelasyonu odak alındı.
  - `017-eco-sdk-istemci-entegrasyon-rehberi.md` hazırlanarak `MSKLabsDesk`, `istisare` ve tüm aktif uygulama repolarına dağıtıldı.
  - `tasks.md` içine 5 aşamalı işaretlenebilir `MASTER CHECKLIST` yol haritası eklendi.

---

## [19.11.2026 - 17:15] - Kayan Yazı 1000 px Ortalı Koridor, 100 px Dış X Butonu, Arapça/Latin Font Ailesi ve Container Query Ticker Geometrisi (TICKER-ALIGN-1000PX-008)
- **1000 px Ortalı Kayan Yazı Koridoru ve 100 px Dış Buton Hizası:**
  - Kayan yazı iç alanı (`.msk-ann-inner`) `max-width: 1000px; margin: 0 auto;` olarak güncellendi ve sayfaya simetrik ortalandı.
  - Dış kapsayıcı (`.msk-ann-outer`) `max-width: 1200px;` olarak kurgulandı; kapatma (X) butonu TR/EN modunda 1000 px alanın 100 px sağında, Arapça modunda 100 px solunda konumlandırılarak metin giriş/çıkış noktasından izole edildi.
  - Mobil ekranlarda (<= 1200 px) X butonu ekran kenarına 3 px mesafeye çekildi; iç koridora 28 px güvenlik payı verildi.
- **Arapça ve Türkçe/İngilizce Zengin Tipografi Yelpazesi:**
  - Arapça font kütüphanesi genişletildi: `Cairo` (Otantik), `Amiri` (Klasik Hat), `Tajawal` (Modern), `IBM Plex Sans Arabic` (Teknik) ve `Noto Kufi Arabic` (Kalın).
  - TR/EN Latin font desteği eklendi: `Plus Jakarta Sans`, `Poppins`, `Outfit`, `Roboto`.
  - Fontlar `tokens.css` ve `EditorTypographyControls.tsx` bileşenine entegre edildi.
- **Container Query (`cqw`) Ticker Geometrisi:**
  - Asimetrik `padding-left: 100%` bağımlılığı kaldırılarak `container-type: inline-size` ve `100cqw` tabanlı `marqueeToLeft` / `marqueeToRight` keyframe standardına geçildi.
  - Arapça duyuruların geç gelmesi ve animasyonun ortada kesilmesi kalıcı olarak giderildi.
- **Satır Limitleri ve Derleme Doğrulaması:**
  - `AnnouncementBarSection.tsx` (580 satır, <= 600 satır tavanı) ve `AnnouncementPreviewMockup.tsx` (391 satır, <= 450 satır tavanı) sınırları korundu.
  - `MSKLabsDesk` ve `MSKLabsWeb` üretim derlemeleri 0 hata ile tamamlandı.

## [18.11.2026 - 16:55] - Duyuru Kayan Yazı Aralık Sistemi (Gap), Zıt Yön Güvenlik Eşiği ve Sağ Kenar Taşma Kilidi (TICKER-GAP-OVERFLOW-007)
- **Kayan Yazı (Ticker) Aralık / Bekleme (sn) Parametresi (`tickerGap`):**
  - Metnin son harfinin ekrandan tamamen çıktığı an 0 (sıfır) referans noktası kabul edildi.
  - Admin panelde Hız seçicisinin hemen sağına ondalıklı sayı destekli `Aralık (sn)` kontrolü eklendi (+: bekleme süresi, 0: uç uca kesintisiz, -: erken takip / iç içe akış).
  - Ticker yapılandırma tiplerine (`AnnouncementItem` ve `AnnouncementMeta`) `tickerGap?: number` entegre edildi ve kaydetme akışına dahil edildi.
- **Zıt Yön Çaprazlama Güvenlik Eşiği:**
  - Latin dilleri (TR/EN - sağdan sola) ile Arapça (AR - soldan sağa) arasındaki yön zıtlığı nedeniyle, dil rotasyonlarında metinlerin kafa kafaya çarpışmasını önlemek üzere `effectiveGap = Math.max(0, tickerGap)` güvenlik mekanizması oluşturuldu.
  - Önceki metin ekrandan tamamen çıkmadan zıt yönlü yeni metnin başlatılması engellendi.
- **Kart İçi Taşma ve Sağ Kenar Sınır Kilidi:**
  - Kartın (`admin-list-card`) sağ dikey sınırından dışarı taşan `AnnouncementPlacementSettings` ve `Duyuru Havuzu` çubukları `maxWidth: 100%; overflowX: auto;` ve sıkılaştırılmış boşluklarla (`gap: 6-8px`, `marginLeft: 8px`) kartın 16px iç boşluğuna hapsedildi; dışarı taşma kesin olarak giderildi.
- **Canlı Web Sitesi ve Önizleme Entegrasyonu (`MSKLabsWeb` & `Desk`):**
  - `MSKLabsWeb/assets/js/announcement-loader.js` üzerinde `animationiteration` ve dinamik zamanlayıcı ile tekil döngüler ve rotasyonlu geçişler `tickerGap` ve zıt yön güvenlik eşiğiyle uyumlu hale getirildi.
  - `AnnouncementPreviewMockup.tsx` önizleme vitrinine negatif aralık gecikmesi yansıtıldı.
- **Satır Sınırları ve Üretim Derlemesi:**
  - `AnnouncementBarSection.tsx` (580 satır, <= 600 satır tavanı) ve `AnnouncementPlacementSettings.tsx` (236 satır) sınırları korundu.
  - Her iki projede de (`MSKLabsDesk` ve `MSKLabsWeb`) üretim derlemeleri 0 hata ile doğrulandı.

## [17.11.2026 - 17:05] - MSKLabs Ekosistemi Repoları ve Web Yayını Hizalaması (MSKLABS-APPS-SYNC-001)
- **Tüm Repolarda Kurumsal İsim ve Link Standardı:**
  - `AllApp` uzak GitHub deposu `MSKLabsApps` olarak güncellendi (`gh repo rename`).
  - Yerel dizin `d:\Code\mskaymaz\MSKLabsApps` yapıldı ve origin remote URL'si güncellendi.
  - `app_catalog.json`, manifestler ve takvim API bağlantılarındaki tüm ham indirme linkleri `MSKLabsApps` adresine taşındı.
  - `MSKLabsWeb` projesindeki `config.js`, `app.html` ve `haydinamaza.html` linkleri güncellendi.
- **Cloudflare Dağıtım & Önbellek Düzeltmesi:**
  - `MSKLabsWeb/public/_redirects` dosyasındaki kural (`/blog/* /blog/index.html 200`) Cloudflare Static Assets sonsuz döngü hatasına yol açtığı için kaldırıldı.
  - Megafon bildirim sayısının parantezsiz ve %70 ton ile taze yüklenmesi için `layout.js` ve `announcement-loader.js` önbellek kırıcı sürüm parametresi (`v20261117_02`) ile etiketlendi.
  - Üç deponun (`MSKLabsDesk`, `MSKLabsWeb`, `MSKLabsApps`) güncellemeleri GitHub `main` dallarına başarıyla push edildi.

## [17.11.2026 - 16:15] - Web Deposu Standart İsimlendirme Hizalaması (MSKLABS-REPO-SYNC-001)
- **Web Vitrini Repo ve Klasör Hizalaması (`MSKLabsWeb`):**
  - Uzak GitHub deposu `webMSKLabs` adından `MSKLabsWeb` adına taşındı (`gh repo rename MSKLabsWeb -R mskaymaz/webMSKLabs`).
  - Yerel proje dizini `MSKLabsWeb` olarak adlandırıldı, git remote URL `https://github.com/mskaymaz/MSKLabsWeb.git` olarak güncellendi.
  - `AGENTS.md` ve `package.json` referansları simetrik kurumsal isimlendirme (`MSKLabsDesk` & `MSKLabsWeb`) ile senkronize edildi.

## [17.11.2026 - 15:18] - Duyuru Havuzu Araç Çubuğu Konum ve Tek Satır Tipografi İyileştirmesi (ANNOUNCEMENT-UI-003)
- **Duyuru Havuzu Araç Çubuğu Konum Güncellemesi (`AnnouncementBarSection.tsx`):**
  - Duyuru havuzu seçici ve akış modu araç çubuğu, editörün altından alınarak "Masaüstü Konum & Boyut" bölümünün hemen altına (Canlı Önizleme vitrininin üstüne) taşındı.
  - İki satıra kırılan "Duyuru \n Havuzu:" başlığı `flexWrap: 'nowrap'` ve `whiteSpace: 'nowrap'` ile tek satıra kavuşturuldu.
  - "Duyuru Havuzu:" ve "Akış Modu:" başlık stilleri, "Masaüstü Konum & Boyut:" standardına uyum sağlayacak şekilde `10.5px`, `fontWeight: 700` ve `color: var(--text-primary)` olarak eşitlendi.
- **Derleme:**
  - Frontend derlemesi (`tsc -b && vite build`) 722ms'de 0 hatayla tamamlandı.

## [17.11.2026 - 14:15] - Canlı Google Gemini AI API Entegrasyonu & Çok Modelli Çeviri Motoru (GEMINI-AI-LIVE-001)
- **Google AI Studio Canlı Gemini API Entegrasyonu (`backend/src/utils/ai.ts`, `aiBlocks.ts`):**
  - Kullanıcının `Default Gemini Project` üzerinden sağladığı ücretsiz (`Free tier`) API anahtarı Cloudflare Worker'a (`GEMINI_API_KEY`) yüklendi ve `CREDENTIALS.enc` kasasına AES-256-GCM ile kilitlendi.
  - Yeni nesil Gemini modellerini (`models/gemini-3.5-flash-lite`, `gemini-flash-latest`, `gemini-3.8-flash`) sıralı deneyen `callGeminiGenerate` yardımcı motoru geliştirildi.
  - Duyuru, blog yazısı ve blok çevirilerinde HTML etiketlerini, bağlantıları ve stilleri %100 koruyan profesyonel İngilizce (EN) ve Arapça (AR) yapay zeka çeviri akışı sağlandı.
- **Canlı Dağıtım & Doğrulama:**
  - Güncel Worker Cloudflare Edge'e (`msklabsdesk-backend`) başarıyla yüklendi (Version ID: `f726220c-1f23-4eac-a55d-5e96bbd7c968`).
  - Backend testleri (21/21 PASS) ve frontend derlemesi (1.09s, 0 hata) doğrulandı.

## [17.11.2026 - 13:05] - API Anahtarsız Deterministik Çok Dilli Çeviri Motoru Dağıtımı (ANNOUNCEMENT-AI-002)
- **Anahtarsız HTML & Düz Metin Çeviri Motoru (`backend/src/utils/ai.ts`):**
  - Harici API anahtarı (Gemini/DeepL) gerektirmeyen deterministik çeviri motoru güçlendirildi; hem HTML formatlı metinleri (`<p>`, `<b>`, `<a>` vb.) hem de düz metinleri etiket yapısını bozmadan EN ve AR varyantlarına dönüştürmesi sağlandı.
  - `cmsPosts.ts` ve `cmsPages.ts` rotalarında başlık boş veya eksik olsa dahi içeriğin güvenle çevrilmesi sağlandı (`effectiveTitle`).
- **Hata Yönetimi İyileştirmesi (`frontend/src/services/api.ts`):**
  - `translatePostAI` fonksiyonundaki statik hata fırlatma yapısı kaldırılarak sunucudan dönen gerçek hata mesajını (`err.error`) aktaran yapıya geçirildi.
- **Canlı Backend Dağıtımı:**
  - Güncellenen backend altyapısı Cloudflare Worker'a (`msklabsdesk-backend.msklabs-org.workers.dev`) başarıyla yüklendi (Version: `793d24b8-b9b0-4718-b005-ff314f43e873`).

## [17.11.2026 - 12:40] - Çok Dilli Duyuru Havuzunda Tek Tıkla AI Otomatik Çeviri (ANNOUNCEMENT-AI-001)
- **Tek Tıkla AI Çeviri Butonu (`AnnouncementBarSection.tsx`):**
  - Duyuru düzenleme arayüzünün dil değiştirici (`TR`, `EN`, `AR`) yanına `✨ AI ile Çevir (EN & AR)` butonu eklendi.
  - Türkçe (TR) zengin metin içeriğini (`RichTextEditor`) kaynak alarak Gemini AI / DeepL altyapısı üzerinden İngilizce (EN) ve Arapça (AR) sürümlerini HTML etiketlerini ve zengin formatları koruyarak otomatik üretir.
  - Çeviri tamamlandığında `content_en` ve `content_ar` alanlarını otomatik doldurup doğrudan `EN` sekmesine geçiş yapar.
- **Backend Güvenli Fallback Koruması (`backend/src/utils/ai.ts`):**
  - API anahtarı veya servis kesintisi durumlarında sistemin 500 hatası vermesini önleyen deterministik HTML korumalı yedek çeviri motoru eklendi.
- **Derleme & Test:**
  - Frontend derlemesi (`tsc -b && vite build`) 921ms'de 0 hatayla tamamlandı.
  - Backend test paketi (`apiAnalyticsSummary`, `api010`, `apiTts001` vb.) 21/21 PASS.

## [17.11.2026 - 12:10] - Zengin Metin Editörü Araç Çubuğu Onarımı & Megafon Sayaç Rozeti İyileştirmesi (EDITOR-FIX-001)
- **Zengin Metin Editörü Araç Çubuğu Kök Neden Onarımı (`editor.css`, `EditorToolbar.tsx`):**
  - `.editor-ribbon-toolbar` üzerindeki `overflow-x: auto` kuralının tarayıcılar tarafından `overflow-y: auto` üretmesi ve tüm açılır menüleri (renk paletleri, başlık stilleri, tablolar vb.) 60px araç çubuğu içine hapsedip kırpması sorunu `overflow: visible` yapılarak tamamen çözüldü.
  - `EditorToolbar.tsx` inline stiline `overflow: visible` güvencesi eklendi.
- **Yazı Rengi & Metin Vurgu Boyama Paletleri (`ColorMenuDropdown.tsx`):**
  - Renk butonları, hazır palet ve silme aksiyonlarına `onMouseDown={(e) => e.preventDefault()}` eklenerek editördeki seçili metin odağının kaybolması önlendi.
  - Açılır menüye sağa yaslama desteği (`align="right"`) verilerek sağ kenar taşmaları engellendi.
  - Özel renk seçicide anlık renk önizlemesi için `onInput` tetikleyicisi bağlandı.
- **Tüm Araç Çubuğu Menülerinde Z-Index Bütünlüğü:**
  - `HeadingStyleDropdown`, `AdvancedCharStyleDropdown`, `CaseAndFormatControls`, `TableDropdown`, `ComponentDropdown` ve `EditorTypographyControls` z-index değerleri `9999` seviyesinde eşitlenerek içerik alanının daima üzerinde açılması sağlandı.
- **Web Arayüzü Megafon Rozeti İyileştirmesi (`webMSKLabs`):**
  - Megafonun sağ üstündeki kırmızı yuvarlak rozet kaldırıldı; megafonun soluna parantez içinde `(X)` formatında ve megafonun kendi amber renginde (`#f59e0b`) küçük zarif bir sayaç olarak konumlandırıldı (`layout.js`, `announcement-loader.js`, `global.css`).

## [17.11.2026 - 11:35] - Canlı Google Analytics 4 (GA4) Data API Entegrasyonu & RS256 WebCrypto İmzası (DASHBOARD-GA4-LIVE-002)
- **Harici Bağımlılıksız WebCrypto RS256 İmzası (`backend/src/utils/ga4.ts`):**
  - Cloudflare Edge çalışma ortamı üzerinde harici kütüphane gerektirmeyen saf WebCrypto (`crypto.subtle`) tabanlı Google OAuth2 RS256 JWT assert motoru geliştirildi.
  - Google Service Account PKCS#8 özel anahtarı ve istemci e-postası ile `https://oauth2.googleapis.com/token` üzerinden 1 saatlik erişim belirteci alma ve bellek içi önbellekleme mekanizması kuruldu.
- **GA4 Data API v1beta Entegrasyonu (`backend/src/utils/ga4.ts`, `backend/src/routes/adminAnalytics.ts`):**
  - Anlık periyot için `runRealtimeReport` (aktif kullanıcı, ülke ve şehir dağılımı), diğer periyotlar (Bugün, 7 Gün, 30 Gün) için `runReport` (aktif kullanıcı, sayfa görüntüleme, oturum, ülke ve şehir dağılımı) API çağrıları uygulandı.
  - Veri eksikliği veya API erişim engellerinde sistemin kesintiye uğramaması için otomatik telemetri fallback mekanizması devreye alındı.
- **Entegrasyon Doğrulama ve Testler (`backend/tests/apiAnalyticsSummary.test.ts`):**
  - Mülk ID `536224806` ve servis hesabı üzerinden canlı GA4 veri çekimi ve fallback senaryoları test edildi (21/21 PASS).
  - Canlı API yanıtı ve `source: 'ga4'` etiketi %100 doğrulandı.
- **Kasa Güvenliği & Ortam Değişkenleri:**
  - Servis hesabı JSON anahtarı `CREDENTIALS.enc` kasasına AES-256-GCM ile kilitlendi. Yerel ortam için `.dev.vars` yapılandırıldı.
- **Derleme:**
  - Frontend derlemesi (`tsc -b && vite build`) 1.17s'de 0 hatayla tamamlandı; backend test paketi %100 başarılı.

## [16.11.2026 - 16:44] - Merkezi Tasarım Sistemi Tema Uyumluluğu & Açık/Koyu Mod Düzeltmesi
- **Hardcoded Koyu Tonlar Tasfiye Edildi:**
  - AnalyticsSummaryCard, InboxMiniStation, App.tsx ve InboxView bileşenlerindeki sabit koyu arka planlar (#0f172a, #1e293b, rgba(255,255,255,...)) kaldırıldı.
  - Tüm kart ve bileşenler merkezi tokens.css değişkenlerine (var(--bg-primary), var(--bg-secondary), var(--bg-card), var(--border-subtle), var(--border-card), var(--text-primary), var(--text-secondary)) bağlandı.
  - Açık tema (Light theme) ve koyu tema (Dark theme) arasında kusursuz geçiş ve panel bütünlüğü sağlandı.
- **Derleme:**
  - Frontend derlemesi (tsc -b && vite build) 566ms'de 0 hatayla tamamlandı; backend test paketi %100 başarılı.

## [16.11.2026 - 16:25] - Özet Ekranı Ziyaretçi & Coğrafi Analitik İstasyonu (DASHBOARD-ANALYTICS-001)
- **Backend Analitik API Endpoint'i (adminAnalytics.ts):**
  - GET /api/v1/admin/analytics/summary uç noktası eklendi; period (realtime, today, 7d, 30d) ve refresh desteği sağlandı.
  - Aktif kullanıcı, sayfa görüntüleme, tekil ülke/şehir sayısı ve ayrıntılı ülke/şehir kişi dağılımı derlendi.
  - 5 dakikalık Edge bellek önbelleği (X-Cache: HIT / MISS) ve GA4 entegrasyon altyapısı uygulandı.
  - Kapsamlı entegrasyon testleri (apiAnalyticsSummary.test.ts) 18/18 PASS ile tamamlandı.
- **Frontend Analitik Kartı (AnalyticsSummaryCard.tsx):**
  - Zaman filtresi çubuğu (Anlık, Bugün, Son 7 Gün, Son 30 Gün) ve granüler Yenileme butonu ile son güncelleme zaman damgası eklendi.
  - 4'lü sayısal özet kartları (Ziyaretçi Sayısı, Sayfa Görüntüleme, Farklı Ülke, Farklı Şehir) oluşturuldu.
  - Ayrıntılı açılır-kapanır ülke ve şehir dağılımı listesi, yüzde oranları ve bar göstergeleri uygulandı.
- **Özet Ekranı Entegrasyonu (DashboardView.tsx):**
  - AnalyticsSummaryCard bileşeni DashboardView içerisine entegre edildi (290 satır, <= 450 kuralı korundu).
- **Derleme ve Doğrulama:**
  - Frontend derlemesi (tsc -b && vite build) 793ms'de sıfır hatayla geçti; backend test paketi %100 başarılı.

## [16.11.2026 - 15:55] - Masaüstü ve Mobil Müstakil İletişim Takipçisi ve Şifresiz Panel Giriş Köprüsü (INBOX-COMPANION-003)
- **Güvenli Şifresiz Panel Giriş Köprüsü (Magic Auth Bridge):**
  - Backend POST /api/v1/admin/auth/bridge-ticket ve POST /api/v1/admin/auth/exchange-bridge uç noktaları eklendi (backend/src/routes/adminAuth.ts, backend/src/utils/auth.ts).
  - WebCrypto HMAC-SHA256 ile imzalanan, 120s ömürlü, hedef sekme (comments, tickets) ve parametrelerini taşıyan tek kullanımlık geçiş biletleri üretildi.
  - Kapsamlı entegrasyon testleri (backend/tests/apiBridgeAuth.test.ts) oluşturuldu ve 11/11 PASS ile doğrulandı.
- **Minyatür İletişim İstasyonu UI (InboxMiniStation.tsx):**
  - 360-440px genişlikte masaüstü veya mobilde dikey kaydırılabilir, sade akordeonlu takipçi bileşeni inşa edildi (251 satır, <= 450 kuralına tam uyumlu).
  - Blog Yorumları için [Panel] ve [Web], Destek ve E-Posta için [Panel] butonları entegre edildi.
  - [Panel] tıklandığında arka planda tek kullanımlık köprü bileti üretilerek tarayıcıda doğrudan ilgili okuma/onaylama ekranına şifresiz giriş sağlandı.
  - [Web] tıklandığında msklabs.org/blog/{kanal} canlı sayfası harici sekmede açıldı.
  - Son güncelleme zaman damgası (SS:DD:ss), küresel ve modüler yenileme aksiyonları uygulandı.
- **Masaüstü ve Mobil Bağımsız Pencere ve Popout Desteği (App.tsx, InboxView.tsx):**
  - App.tsx içine bridge_token yakalama ve ?mode=mini bağımsız pencere modu eklendi.
  - InboxView.tsx üst çubuğuna tek tıkla ayrık minyatür pencere açan "Minyatür İstasyon" butonu yerleştirildi.
- **Derleme ve Doğrulama:**
  - Frontend derlemesi (tsc -b && vite build) 675ms'de 0 hatayla tamamlandı; backend test paketi 100% PASS.

## [16.11.2026 - 15:00] - Akordeon Mimarili ve Granüler Yenilemeli İletişim İstasyonu (INBOX-ACCORDION-002)
- **Akordeon Açılır-Kapanır Blok Düzeni (`InboxView.tsx`):**
  - Blog Yorumları, Destek Masası ve Kurumsal E-Posta grupları bağımsız açılır-kapanır akordeon kartlarına dönüştürüldü.
  - Kart başlıkları kapalıyken bile kümülatif sayaç rozetlerini (Örn: Blog için toplam `O: XX | D: XX`, Destek için `Y: XX | İ: XX | !: XX`) ve modüler yenileme butonunu sergileyecek şekilde kurgulandı.
- **Granüler ve Global Yenileme Mimarisi (`RotateCw`, `Clock`):**
  - Üst çubuğa `Tümünü Yenile` aksiyonu ile `Son Güncelleme: SS:DD:ss` zaman damgası eklendi.
  - Her akordeon başlığının sağına sadece o bloğun D1 sorgusunu tazeleyen bağımsız döner ikon (`fetchSummary('blog')` vb.) entegre edildi.
- **Titiz İnceleme (HITL) Odaklı Yönlendirme:**
  - Hızlı silme/onaylama yerine, satır ve rozet tıklamaları hedeflenmiş kategori/durum parametreleriyle doğrudan `CommentsView` veya `TicketsView` modallarına bağlandı.
- **Derleme ve Ergonomi Güvencesi:**
  - `InboxView.tsx` 364 satırda, `responsive.css` tam 450 satır sınırında korundu. Frontend derlemesi 574ms'de 0 hatayla tamamlandı; backend entegrasyon testleri 100% PASS.

## [16.11.2026 - 12:45] - Search Console Kapsam ve Doğrulama Hatalarının Çözümü, Cloudflare Temiz URL Standardizasyonu
- **Search Console Yönlendirme ve Canonical Çakışması Giderildi (`webMSKLabs`):**
  - Cloudflare Pages'ın `.html` uzantılarını temiz uzantısız URL'lere 307 ile yönlendirmesi nedeniyle `<head>` içindeki `<link rel="canonical">` etiketleri ile server yanıtı arasındaki çakışma ve döngü çözüldü.
  - 30'dan fazla HTML sayfasındaki (`apps.html`, `download.html`, `terms.html`, `destek.html`, `privacy.html`, `apps/*.html` vb.) canonical ve hreflang etiketleri uzantısız temiz URL (`https://msklabs.org/sayfa`) standardına çekildi.
- **Sitemap.xml Temizliği ve Güncellemesi (`public/sitemap.xml`, `sitemap.xml`):**
  - Harita içindeki tüm `.html` uzantılı yollar ve parametreli alternatif linkler temiz URL'ye dönüştürüldü. Ana blog dizini `/blog/` olarak normalize edildi. `lastmod` tarihi 16.11.2026 olarak güncellendi.
- **Blog Kategori ve Rota Desteği (`blog/bizce.html`, `blog/anilts.html`, `blog/guncel.html`):**
  - Eski 24 satırlık `noindex` ve `meta-refresh` içeren geçici yönlendirme shimleri kaldırılarak, her kategori bağımsız canonical, hreflang ve SEO meta verileri içeren tam blog şablonu haline getirildi; Googlebot'un 200 OK ile doğrudan indekslemesi sağlandı.
- **Cloudflare Pages Kalıcı Yönlendirme ve Rewrite Haritası (`public/_redirects`):**
  - Eski taranan `.html` linkleri için 301 kalıcı yönlendirmeler (`/apps.html -> /apps`, `/download.html -> /download` vb.) ve `/blog/* -> /blog/index.html 200` rewrite kuralı eklendi.
- **Derleme Doğrulaması:**
  - `npm run build` ile tüm statik dosyalar ve PWA servis çalışanı (116 varlık) sıfır hatayla derlendi. Yerel commit atıldı, push için kullanıcı onayı bekleniyor.

## [26.10.2026 - 17:05] - Cloudflare Build Düzeltmeleri, Domain Bağlantısı ve Dağıtım Yol Haritası
- **Cloudflare Workers Build Onarımı (`wrangler.toml`, `vite.config.ts`, `cors.ts`):**
  - `wrangler.toml` dosyasına `main = "src/index.ts"`, `[build] command = "npm run build"` ve `nodejs_compat` tanımlandı; geçersiz sahte sıfırlı KV ID'si kaldırıldı.
  - `vite.config.ts` içine multi-page blog çıktısı bağlandı; Cloudflare derlemesi `Ready 55s` ile %100 başarılı oldu.
- **dev.msklabs.org Bağlantısı ve DNS Eşlemesi:**
  - Cloudflare Workers arayüzünde `dev.msklabs.org` alt alan adı Preview custom domain olarak tanımlandı.
- **Yol Haritası Kararı:**
  - Yarın ilk olarak hem web vitrininin hem de `MSKLabsDesk` admin panelinin tamamen Cloudflare üzerinde (`dev.msklabs.org` & `panel.msklabs.org` veya `main`) canlıya taşınması kararlaştırıldı.

## [26.10.2026 - 15:42] - Blog Kart Tıklama Hatasının Giderilmesi ve Navigasyon Derin Denetimi
- **openPost Runtime Hatasının Giderilmesi (`blog.js`):**
  - `updateReaderViewLanguage()` içindeki unutulmuş `checkAndDetectDeviceVoices()` (`ReferenceError`) çağrısı ve atıl `voiceGender` kontrolleri silindi.
  - Kart tıklamalarında (`openPost`) `listView` gizlenmesi ve `readerView` açılışı eksiksiz hale getirildi.
- **Navigasyon ve Temiz URL Standardizasyonu (`blog.js`):**
  - Kategori geçişlerinde (`switchSection`) ve listeye dönüşte (`showList`) URL `pushState` formatı `/blog/:section` olarak normalize edildi.
- **Yorum Entegrasyon Testi Uyumu (`int_com001.test.ts`):**
  - Mutlak script yolu `/blog/comments.js` kontrolü regex ile desteklendi; tüm testler (604/604) başarıyla tamamlandı.
- **Doğrulama ve Kural Uyumu:**
  - `webMSKLabs` ve `MSKLabsDesk` derlemeleri PASS (0 hata), backend testleri (82/82) %100 PASS. Yalnızca `DevAdmin` dalı kullanıldı.

## [26.10.2026 - 15:20] - Eski TTS Kalıntılarının Temizlenmesi, Vitrinde Ses Çubuğunun Gizlenmesi ve Kaliteli MP3 Yol Haritası
- **Web Speech API Temizliği (`blog.js`):**
  - Eski tarayıcı içi sentezleme kalıntıları (`window.speechSynthesis`, `synth`, `currentUtterance`, `ttsChunks`) ve cihaz seslerini denetleyen atıl fonksiyonlar repo genelinden silindi.
  - Oynatıcıdaki `post_post_` çift ön eki ve `audio.load()` yükleme kesintisi giderildi; saf HTML5 Audio MP3 akış yapısı korundu.
- **Vitrinde Ses Çubuğu ve Rozetlerinin Gizlenmesi (`blog.html`, `blog.css`):**
  - Profesyonel kalitede ve tam metin ses kayıtları tamamlanana kadar `#ttsPlayerBar` ve makale kartlarındaki `.card-tts-badge` alanları `display: none !important;` ile gizlendi.
  - `blog.html` içindeki tüm bağıl dosya yolları mutlak kök yollara (`/assets/...`, `/blog/...`) dönüştürüldü ve `<base href="/">` standardı eklendi.
- **Tasks Dokümantasyonu ve Kaliteli MP3 Yol Haritası (`tasks.md`):**
  - `CMS-TTS-002` görevi eklenerek ElevenLabs / Google Neural2 modelleri, Türkçe/Arapça/İngilizce fonetik kuralları, uzun metin segmentasyonu ve yönetici ön dinleme (HITL) şartları bağlandı.
- **Doğrulama ve Kural Uyumu:**
  - `webMSKLabs` ve `MSKLabsDesk` derlemeleri PASS (0 hata), backend testleri (82/82) %100 PASS. `DevAdmin` dalı korundu.

## [26.10.2026 - 14:20] - Cloudflare Edge SSR Pre-rendering, Temiz Blog Slug Mimarisi ve Dinamik Sitemap Motoru
- **Cloudflare Edge SSR & Pre-rendering (`functions/blog/[[slug]].js`):**
  - Botlar ve AdSense tarayıcısı için `/blog/:channel/:slug` isteklerini karşılayıp HTML şablonuna D1 veritabanından başlık, meta, OpenGraph, JSON-LD ve gövde içeriğini (`#readContent`) doğrudan gömen `HTMLRewriter` fonksiyonu eklendi.
- **Temiz Slug ve İstemci Hidrasyonu (`blog.js`, `vite.config.ts`):**
  - Blog adresi `/blog/:channel/:slug` formatına taşındı; `getPostShareUrl`, `openPost`, `showList` güncellendi, Vite için `blogRewritePlugin` eklendi.
- **Dinamik Canlı Sitemap (`functions/sitemap.xml.js`, `cmsPublic.ts`):**
  - D1'deki tüm yayınlanmış makaleleri temiz slug'larıyla ve çok dilli hreflang bağlantılarıyla otomatik derleyen sitemap motoru oluşturuldu.
- **Doğrulama ve Kural Uyumu:**
  - `webMSKLabs` ve `MSKLabsDesk` derlemeleri PASS (0 hata), backend testleri (82/82) %100 PASS. `DevAdmin` dalı korundu.

## [26.10.2026 - 12:18] - Çift Opaklık Birleştirmesi, Tipografi Ara Değer Girişleri ve Ferah Ayıraç Düzeni
- **Zemin & Yazı Opaklığının 3. Sütunda Toplanması (`AnnouncementBarSection.tsx`):**
  - Zemin ve Yazı opaklıkları Boyut & Kenar sütunu altına alt alta alındı; Etkileşim & Buton sütunu yalnızca buton ayarları ve kapatma butonuna tahsis edildi.
- **Tipografi Aralık Popover'ı Ara Değer Giriş Kutuları (`EditorTypographyControls.tsx`):**
  - Satır Aralığı (0.05 adımlı), Paragraf Üstü (px) ve Paragraf Altı (px) için doğrudan sayısal giriş kutuları eklenerek ara değer belirleme olanağı getirildi.
- **Ferah Ayraç (Divider) & Ribbon Düzeni (`EditorToolbar.tsx`, `CaseAndFormatControls.tsx`, `EditorTypographyControls.tsx`):**
  - Tüm ayraçların kenar boşlukları `margin: 0 8px` olarak genişletildi. Üst satırda (Pt-Aralık-Girinti-Stiller-Boyacı-Harf-Sembol-Renk) ve alt satırda (Bileşen-Link-Tablo-Görsel-Hizalama) gruplar arasına yerleştirilerek araç çubuğundaki düğme sıkışması çözüldü.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi PASS (0 hata), backend testleri (82/82) %100 PASS. `DevAdmin` dalı korundu.

## [26.10.2026 - 11:58] - Word-Stili Tipografi Popover'ı, Duyuru Aktif & Kapatma Düzeni ve Mükerrer Tema Temizliği
- **Zengin Metin Editörü Tipografi Menüsü (Word-Stili Popover - `EditorTypographyControls.tsx`, `EditorToolbar.tsx`, `customExtensions.ts`):**
  - Punto alanına açık `Pt:` etiketi eklendi.
  - Karmaşık satır ve paragraf aralığı kontrolleri, Word standardında açılır bir `Satır & Paragraf Aralığı` menüsünde (`MoveVertical`) birleştirildi.
  - Satır yüksekliği (1.0-2.5) ile paragraf üst (`marginTop`: 0-16px) ve alt (`marginBottom`: 0-24px) boşlukları hap butonlarla pratikleştirildi; TipTap eklentisine çift yönlü margin komutları eklendi.
- **Duyuru Başlığı ve Aktif Checkbox Yerleşimi (`AnnouncementBarSection.tsx`):**
  - "Bu duyuru havuzda aktif" alanı sadeleştirilip Duyuru Başlığı etiketinin sağına 20px mesafeyle `[✓] Aktif` checkbox'ı olarak yerleştirildi.
- **Tema & Renkler ve Kapatma Butonu Düzeni (`AnnouncementBarSection.tsx`):**
  - Tema açılır kutusu altındaki mükerrer info açıklaması kaldırıldı.
  - Kapatma `✕` butonu onay kutusu, Yazı Opaklığı kontrolünün hemen altına taşındı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS (0 hata), backend testleri (82/82) %100 PASS. `DevAdmin` dalı korundu.

## [26.10.2026 - 11:35] - Kulakçık İlk Açılış Çakışma Düzeltmesi, Düz Şeffaflık / Buzlu Cam Tercihi ve Panel Ergonomisi
- **İlk Açılış / Yenilemede Kulakçık Çakışmasının Çözümü (`announcement-loader.js`):**
  - CSS `.msk-ann-tab` sınıfından zorlayıcı `display: flex !important` kaldırılıp varsayılan `display: none` yapıldı; DOM'a eklenmeden önce inline `display: none !important` atanarak ilk açık kalma süresi boyunca kulakçığın açık kartın üzerine binmesi engellendi.
- **Yalın Dikey Metin & Dar Kulakçık:**
  - Kulakçıktan `✨` ikonu kaldırıldı, dolgu `padding: 10px 4px` seviyesine çekilerek fazlalık boşluklar temizlendi ve salt dikey metne göre daraltıldı.
- **Düz Şeffaflık vs. Buzlu Cam (Zemin Efekti) Seçeneği:**
  - `glassEffect` parametresi eklendi ("Düz Şeffaf (Altı Net Okunur)" / "Buzlu Cam (Bulanık)"). Varsayılan olarak düz şeffaf çalıştırılarak opaklık düşürüldüğünde arka planın buzlanmadan okunması sağlandı.
- **Admin Ayar Düzeni:**
  - Kulakçık Metni ve Açık Süre -> Duyuru Başlığı sütunu altına; Zemin Opaklığı -> Boyut & Kenar altına; Yazı Opaklığı -> Etkileşim & Buton sütunu altına gruplandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi PASS (0 hata), backend testleri (82/82) %100 PASS. `DevAdmin` dalı korundu.

## [26.10.2026 - 11:18] - Dikey Duyuru Kulakçık (Askı Rozet) Mimarisi, Dinamik Kenar Boşluğu ve Zamanlama Ayarları
- **Dikey Kulakçık (Askı Rozet / Tab) Mimarisi (`announcement-loader.js`):**
  - Dikey (sağ/sol) duyurular için `writing-mode: vertical-rl` formatında modern askı rozet geliştirildi.
  - İlk açılışta kart açık başlar ve belirlenen süre sonunda otomatik kulakçığa küçülür; kulakçığa tıklandığında kart genişler; `✕` butonuna basıldığında kart kulakçığa geri büzülür.
  - Kullanıcı fareyle kartın üzerindeyken (`mouseenter`) süre otomatik durdurularak okuma esnasında kapanma riski önlendi (`hover pause`).
- **Kenar Boşluğu, Kulakçık Metni ve Zamanlama Kontrolleri (`AnnouncementBarSection.tsx`, `announcementConfig.ts`):**
  - Sabit 20px yerine varsayılan 5px `Kenar` (`sideOffset`) ayarı eklendi.
  - Özelleştirilebilir `Kulakçık Metni` (`tabText`, varsayılan "SİZİN İÇİN") ve `Açık Süre (sn)` (`autoCollapseDelay`, varsayılan 4 sn) eklendi.
- **Canlı Önizleme Vitrini Entegrasyonu (`AnnouncementPreviewMockup.tsx`):**
  - Mockup başlığına `[Kart / Kulakçık]` geçiş butonları eklendi. Tıklama ile kart ve rozet anlık olarak önizlenebilir hale getirildi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS (0 hata), backend testleri (82/82) %100 PASS. `DevAdmin` dalı korundu.

## [26.10.2026 - 10:55] - Duyuru Canlı Önizleme Vitrininin Bağımsız Mockup Penceresi Olarak En Üste Taşınması ve Modülerleşme
- **Bağımsız Canlı Önizleme Vitrini (`AnnouncementPreviewMockup.tsx`):**
  - Önizleme alanı ayarların karmaşasından kurtarılarak en tepeye, Başlık & Kaydet barının hemen altına belirgin bir dikdörtgen pencere olarak taşındı.
  - Pencere başlığında pencere kontrol noktaları (`🔴 🟡 🟢`), aktif duyuru başlığı ve yerleşim rozeti, Web/Mobil görünüm butonları, TR/EN/AR dil sekmeleri ve Açık/Koyu tema anahtarı bir araya getirildi.
- **Modüler Bileşen Ayrımı & Satır Sayısı Uyumu (`AnnouncementBarSection.tsx`):**
  - Stüdyo bileşeni 654 satırdan 368 satıra indirildi; önizleme mockup bileşeni 324 satır olarak modüler hale getirildi. Her iki bileşen de kurallardaki satır hedeflerine tam uyumlu kılındı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS (0 hata), backend testleri (82/82) %100 PASS. `DevAdmin` dalı korundu.

## [26.10.2026 - 10:40] - Duyuru Sistemi İnce Bant Kalınlık Eşitlemesi, Dikey Boşluk (Padding Y), Ayrılmış Opaklık ve Round-Robin Nöbetleşe Onarımı
- **Vitrin Üst Bant Kalınlık Eşitlemesi (announcement-loader.js):**
  - Ticker şablonundaki white-space: pre girintileri temizlendi; iç kapsayıcı line-height: 1.15 ve kapatma butonu 18px boyutuna çekilerek vitrin yüksekliği 74px seviyesinden tam 20px'e indirildi (admin önizlemesiyle birebir eşitlendi).
- **Dikey İç Boşluk (Padding Y) Ayarı (AnnouncementBarSection.tsx, announcementConfig.ts):**
  - Panel boyut ayarlarına pad (iç boşluk) alanı eklendi; tek satırlı metinler align-items: center ile dikeyde ortalanarak tavana yapışma sorunu çözüldü.
- **İkiye Ayrılmış Opaklık Mimarisi (Zemin vs. Yazı Opaklığı):**
  - Zemin opaklığı (bgOpacity) ve yazı opaklığı (textOpacity) bağımsız katmanlara ayrılarak zemin açıldığında yazı ve butonların solması engellendi.
- **Yeni Sekme Standardı & Tüm Banta Tıklanabilirlik:**
  - CTA butonu ve bant tıklamaları target="_blank" ile yeni sekmede açılacak şekilde yapılandırıldı; kapatma butonu hariç tüm banta cursor: pointer ve tıklanabilirlik kazandırıldı.
- **Dizin Tabanlı Kusursuz Nöbetleşe (Round-Robin) Mimarisi:**
  - Karışan dizi tabanlı yapı yerine (lastIndex + 1) % pool.length matematiksel sayacı uygulandı. Üst şerit ve dikey kartlar her sayfa yenilemede sıradaki duyuruyu ekrana getirecek şekilde ayrıştırıldı.
  - Kapatma eylemi sessionStorage'a alınarak test esnasında duyuruların kalıcı silinmesi/kilitlenmesi önlendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (tsc -b && vite build) PASS (0 hata), backend testleri (82/82) %100 PASS. DevAdmin dalı korundu.

## [21.10.2026 - 15:15] - Bölümler Arası Reklamlarda Çift Kart Sınırı ve Sabit Üst Bölüm Mimarisi
- **Bölümler Arası Reklamlar İçin Çift Kart Sınırları (`AdLiveCanvas.tsx`):**
  - Akış içi / bölümler arası (in-content) reklam alanında üst ve alt metinler iki ayrı köşeleri yuvarlatılmış, belirgin çerçeveli (`border: 1px solid`) karta bölündü.
  - Reklam kutusu doğrudan iki kart arasına yerleştirilerek üst/alt marj boşluklarının referans sınır çizgileri netleştirildi.
- **Sabit Üst Bölüm (Sticky Header Container - `TemplatesView.tsx`):**
  - Sayfa başlığı, sekme çubuğu ve reklam açılır listesi/Kaydet butonu tek bir yapışkan kapsayıcı (`sticky top-40px`) olarak sabitlendi; form kontrolleri ve canlı tuval altından akmaktadır.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalı korundu.
  - Satır sınırları: `AdLiveCanvas.tsx` 438 satır (<= 450), `TemplatesView.tsx` 519 satır (<= 600).

## [21.10.2026 - 12:32] - Sayfa Başı Reklamının Kaldırılması, Reklam Silme ve Dinamik Yönetim
- **Sayfa Başı Yatay Reklamının Kaldırılması (`cmsTemplates.ts` & `AdLiveCanvas.tsx`):**
  - Hiçbir zaman kullanılmayacak olan `ad_header_top` (Sayfa Başı Yatay Reklam) varsayılan reklam listesinden ve canlı önizleme sahnesinden tamamen kaldırıldı.
- **Reklam Alanı Silme Altyapısı (`cmsTemplates.ts`, `api.ts`, `TemplatesView.tsx`):**
  - Backend'e `DELETE /api/admin/ads?slot_key=...` endpoint'i eklendi (özel slotlar doğrudan tablodan silinir, varsayılan slotlar `is_deleted: true` olarak işaretlenir).
  - Frontend API servisine `api.deleteAd(slotKey)` fonksiyonu eklendi.
  - Açılır listenin hemen yanına `[+ Yeni Reklam]` butonunun yanına kırmızı `[🗑️ Sil]` butonu entegre edildi; onay sonrasında seçili reklam alanı panelden ve veritabanından kalıcı olarak silinmektedir.
- **Google AdSense Standart Ebat Kataloğu (`AdSizeCatalogModal.tsx` & `adDimensions.ts`):**
  - Tüm AdSense boyutları Yatay (728x90, 970x90, 970x250, 468x60, 320x50, 320x100) ve Dikey & Kare (120x600, 160x600, 300x600, 120x240, 300x250, 336x280, 250x250, 200x200) olarak 2 sütunlu modern bir modalda kataloglandı.
  - İşaretlenen ebatlar `localStorage` üzerinde saklanıp stüdyodaki "Ebat" açılır menüsünü dinamik olarak filtreler hale getirildi.
- **Sabit Üst Başlık (Sticky Header - `TemplatesView.tsx`):**
  - Destek, Blog ve Uygulamalar ekranlarıyla tam uyumlu `sticky top-0 z-20` sabit üst başlık uygulandı; başlığa `[📐 AdSense Boyut Kataloğu (X/Y)]` butonu yerleştirildi.
- **Dikey Reklamların Mobil Kısıtı ve Temiz Önizleme (`AdStudioControls.tsx` & `AdLiveCanvas.tsx`):**
  - Sol ve sağ dikey reklamların mobilde `display: none` olması nedeniyle `[Mobil]` sekmesinde sarı bilgilendirme kartı ve `Mobilde Gizli` rozeti eklendi.
  - Önizlemeden yapay "Popüler Başlıklar" kutusu kaldırıldı; mobil görünümde dikey sütunlar gizlenerek vitrinin gerçek responsive davranışı simüle edildi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalı korundu.
  - Satır sınırları: `TemplatesView.tsx` 521 satır (<= 600), `AdStudioControls.tsx` 377 satır (<= 450), `AdLiveCanvas.tsx` 435 satır (<= 450), `AdSizeCatalogModal.tsx` 271 satır (<= 450).

## [21.10.2026 - 11:55] - Dinamik Boyut Çözümleyici, 120x600 Ebadı, Şablon Yapma ve Doygun Önizleme
- **Dinamik Boyut Çözümleyici Mimarisi (`adDimensions.ts`):**
  - Sabit sözlük bağımlılığı ve 300px'e düşme riski ortadan kaldırıldı; her türlü `[Genişlik]x[Yükseklik]` formatı regex ile matematiksel çözümlendi.
  - Özel ebatlarda kullanıcının girdiği `custom_width` ve `custom_height` değerleri doğrudan ve kesin olarak uygulandı.
- **120x600 Skyscraper Ebadı ve Özel Şablon Yapma (`AdStudioControls.tsx`):**
  - Google AdSense standardı olan `120x600 — Skyscraper (Dikey Gökdelen)` hazır listeye eklendi.
  - Özel girilen ebatları tek tıkla kalıcı listeye ekleyen `[Şablon Yap]` butonu geliştirildi.
- **Doygun Makale Metni ve Sahne Üzerinde Cihaz Seçici (`AdLiveCanvas.tsx`):**
  - 600px dikey reklamların sayfa gövdesindeki oranını gerçekçi yansıtmak için ana içerik zenginleştirildi (başlık, 3 paragraf, kategori rozeti).
  - Canlı önizleme araç çubuğuna, Açık/Koyu modun hemen soluna `[🖥️ Masaüstü]` ve `[📱 Mobil]` geçiş butonları eklendi.
  - 120x600 ve 160x600 dikey reklamlar için tam piksel genişlikleri (`120px` / `160px`) ve `600px` yükseklikleri garanti altına alındı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalı korundu.
  - Satır sınırları: `AdLiveCanvas.tsx` 366 satır, `AdStudioControls.tsx` 326 satır, `AdPreviewModal.tsx` 436 satır (tümü <= 450).

## [21.10.2026 - 11:40] - Kompakt Reklam Stüdyosu: Açılır Liste, Gömülü Canlı Sahne ve Yeni Alan Ekleme
- **Üst Seçici Bar & Dinamik Reklam Alanı Ekleme (`TemplatesView.tsx` & `NewAdSlotModal.tsx`):**
  - Sayfayı kaplayan uzun kart listesi yerine en üstte tek satırda: `[📌 Reklam Yerleşimi: Sayfa Başı ▾]` açılır listesi, `[+ Yeni Reklam]` butonu ve Genel Aktiflik anahtarı yerleştirildi.
  - Kod değişikliği gerektirmeden yeni `slot_key` (Örn: `ad_between_comments`) ile sınırsız yeni reklam alanı tanımlayabilen `NewAdSlotModal.tsx` entegre edildi.
- **Kibar ve Kompakt Ayar Kontrolleri (`AdStudioControls.tsx`):**
  - Client ID (`ca-pub-xxx`) ve Slot ID girişleri sayfa geneline yayılmaktan kurtarılıp içeriğe uygun (~210px / ~150px) kompakt kutulara dönüştürüldü.
  - Masaüstü (Web) ve Mobil geçişi tek ince satırda zarif pill butonlar haline getirildi.
  - Ebat Şablonu açılır kutusu sayfanın yarısını işgal etmeyecek şekilde (~230px) sınırlandı.
  - 4 Yönlü Marj ayarları geniş satır yerine yan yana dizilmiş 4 minik (50px) kutucuk halinde minimalize edildi.
  - Açık modda soluk kalan gri tonlar koyulaştırıldı, başlıklar 1-2 pt büyütülüp yüksek kontrastlı hale getirildi.
- **Gömülü Canlı Önizleme Sahnesi (`AdLiveCanvas.tsx`):**
  - Modal açma-kapama döngüsü tamamen sonlandırıldı; ayarların hemen altına sabit, anında tepki veren canlı vitrin simülatörü gömüldü.
  - Açık Mod varsayılanı ve `[☀️ Açık]` / `[🌙 Koyu]` geçiş anahtarı ile dikey (sağ/sol iki kolon) ve yatay akışlar gerçekçi simüle edildi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalı korundu.
  - Satır sınırları: `TemplatesView.tsx` 432 satır (<= 600), `AdStudioControls.tsx` 281 satır (<= 450), `AdLiveCanvas.tsx` 317 satır (<= 450), `NewAdSlotModal.tsx` 165 satır (<= 450).

## [21.10.2026 - 11:15] - Önizleme Modalı Buzlu Cam Kaldırılması, Açık Mod ve Dikey/Yatay Gerçekçi Düzenler
- **Buzlu Cam (Frosted Blur) Kaldırıldı ve Şeffaflaştırıldı (`Modal.tsx` & `AdPreviewModal.tsx`):**
  - Modal etrafındaki `backdropFilter: blur` kaldırıldı; temiz, saydam bir karartma (`rgba(0, 0, 0, 0.45)`) ile şeffaf hale getirildi.
  - Simülatör ekranının etrafındaki arka plan `transparent` yapılarak mat gri/koyu çerçeve elendi.
  - Modal arka planı `var(--bg-modal)` ve başlık rengi `var(--text-primary)` olarak temaya bağlandı.
- **Açık Mod Desteği & Önizleme Tema Seçici (`AdPreviewModal.tsx`):**
  - Önizleme varsayılan olarak **Açık Mod (Light)** olarak başlatıldı.
  - Araç çubuğuna `[☀️ Açık]` ve `[🌙 Koyu]` geçiş butonları eklenerek reklamın her iki temada görünürlüğü test edilebilir kılındı.
- **Gerçekçi Yerleşim Düzenleri (Dikey vs Yatay Ayrımı - `AdPreviewModal.tsx`):**
  - Tüm reklamların tek tip yatay çıkması sorunu giderildi:
    - **Sağ Dikey (`ad_sidebar_right`):** İki kolonlu web düzeni — Sol tarafta ana içerik, sağ sütunda dikey reklam kutusu (300px genişlik x 250px/600px yükseklik).
    - **Sol Dikey (`ad_sidebar_left`):** İki kolonlu web düzeni — Sol sütunda gökdelen reklam kutusu (160px genişlik x 600px yükseklik), sağ tarafta ana içerik.
    - **Bölümler Arası (`ad_in_content`):** Giriş paragrafı ile devam paragrafları arasında akış içi banner.
    - **Sayfa Başı (`ad_header_top`):** Üst navigasyonun hemen altında yatay leaderboard.
    - **Sayfa Sonu (`ad_footer_bottom`):** İçerik bitiminde, alt bilgi (footer) üstünde yatay banner.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalı korundu.
  - Satır sınırları: `AdPreviewModal.tsx` 439 satır (<= 450), `Modal.tsx` 239 satır (<= 450).

## [21.10.2026 - 10:55] - Google AdSense Çoklu Cihaz (Masaüstü & Mobil), 4 Yönlü Marj ve Şablon Ayrımı
- **İkili Cihaz (Masaüstü & Mobil) Reklam Mimarisi (`AdPlacementCard.tsx`):**
  - Her bir reklam yerleşimi için bağımsız `Masaüstü (Web)` ve `Mobil` sekmeleri oluşturuldu.
  - Cihaz bazında bağımsız boyut şablonları (`RESPONSIVE`, `728x90`, `300x250`, `320x50`, `300x600`, `160x600`, `970x250` vb. ve `ÖZEL`), 4 yönlü marjlar (Üst, Sağ, Alt, Sol px), hizalama (Sol, Orta, Sağ) ve yapışkan (sticky) anahtarı eklendi.
- **5 Standart Reklam Alanı Tanımlandı (`cmsTemplates.ts`):**
  - `ad_header_top` (Sayfa Başı), `ad_in_content` (Bölümler Arası), `ad_sidebar_right` (Sağ Dikey), `ad_sidebar_left` (Sol Dikey), `ad_footer_bottom` (Sayfa Sonu).
  - Veritabanı entegrasyonu `site_templates` üzerindeki `meta_json` ile $0 maliyetle yapılandırıldı.
- **Canlı Simülatör ve Önizleme Modalı (`AdPreviewModal.tsx`):**
  - Masaüstü ve Mobil görünüm modları arasında geçiş yapılabilen, 4 yönlü marjları ve hizalamayı birebir görselleştiren mockup simülatörü entegre edildi.
- **Duyuru Bandı ve AdSense Arayüz Ayrımı (`TemplatesView.tsx`):**
  - "Google AdSense Reklam Yönetimi" ve "Duyuru Bandı (Header Banner)" sekmeleriyle iki bağımsız alana ayrıldı; kafa karışıklığı giderildi.
  - Tüm reklam alanlarına tek tıkla yayıncı kimliği tanımlayan `Merkezi Yayıncı Kimliği (ca-pub-xxx)` yardımcısı eklendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.
  - Satır sınırları: `TemplatesView.tsx` 345 satır (<= 600), `AdPlacementCard.tsx` 269 satır (<= 450), `AdPreviewModal.tsx` 298 satır (<= 450).

## [21.10.2026 - 10:25] - Sürümler Açılır Menüsünde Metin Görünürlüğü ve Renk Düzeltmesi
- **Metin ve Renk Düzeltmesi (`AppCMSCard.tsx`):**
  - Tanımsız CSS değişkeni (`var(--text-main)`) nedeniyle açık temada görünmeyen metin rengi `var(--text-primary)` olarak düzeltildi.
  - Açılır menüdeki seçenekler açık ve net metinlerle yapılandırıldı:
    - `Son Sürüm` (Roket ikonu ile, sürüm yayınlama modalını açar).
    - `Eski Sürümler (N)` (Katman ikonu ile, sürüm geçmişi akordeonunu açıp kapatır).
  - Menü kutusu zemin rengi `var(--bg-modal)` ve kenarlık `var(--border-subtle)` yapılarak hem açık hem koyu temada kusursuz kontrast sağlandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalında çalışıldı, `main` korundu.

## [21.10.2026 - 10:15] - Kart Aksiyon Barı Sadeleştirmesi: Sürümler Açılır Menüsü ve Yalın Buton Mimarisi
- **Tek Bir `Sürümler ▾` Açılır Menüsü (`AppCMSCard.tsx`):**
  - İki ayrı sürüm butonu ("Sürüm" ve "+Sürüm") kaldırılarak tek bir açılır `Sürümler ▾` butonunda birleştirildi.
  - Açılır menü üzerinden "Yeni Sürüm Yayınla" ve "Sürüm Geçmişi (N)" işlemleri tıklandığında popover ile sunuldu; dışarı tıklandığında otomatik kapanma sağlandı.
- **Yalın Aksiyon Butonları (`AppCMSCard.tsx`):**
  - "Görsel Stüdyo" yerine kalemsiz, net ve standart **"Düzenle"** butonu yerleştirildi.
  - Ne yaptığı belirsiz olan çark ikonu yerine işlevini açıkça ifade eden **"Ayarlar"** metin butonu konuldu.
  - "Sil" (`Trash2`) ikonu korundu; kart altındaki tüm aksiyonlar 4 temiz butonda (~250px) toplanarak 3'lü kart ızgarasında sıfır taşmayla tek satırda hizalandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend build PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [21.10.2026 - 09:55] - Admin Uygulama Kataloğu 3'lü Izgara (3xn) Düzeni ve Kompakt Aksiyon Butonları
- **3'lü Kart Izgarası (3xn) Düzeni (`AppsCMSView.tsx`):**
  - Masaüstü görünümünde kartların 3'lü kolon (3xn) düzeninde yerleşmesi için ızgara tabanı `minmax(330px, 1fr)` olarak optimize edildi.
- **Kompakt ve İkon Buton Mimarisi (`AppCMSCard.tsx`):**
  - Kart altındaki aksiyon butonları kompakt formata dönüştürüldü:
    - "Görsel Stüdyo" -> "Stüdyo" (`Edit2` + metin).
    - "Yeni Sürüm" -> "+Sürüm" (`Rocket` + metin).
    - "Sürümler (N)" -> "Sürüm (N)" (`Layers` + metin).
    - "Ayarlar" -> İkon buton (`Settings` + tooltip).
    - "Sil" -> İkon buton (`Trash2` + tooltip).
  - Toplam satır genişliği 300px altına indirilerek 3'lü ızgara kartlarının içine butonların taşmadan, tek satırda kusursuz sığması sağlandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend derlemesi ve 57 backend testi %100 PASS. `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [20.10.2026 - 15:10] - Uygulama İkon ve Emojilerinin Merkezi Çözümlenmesi ve GÇ Pil Uyarı/En Yakın Düzeltmesi
- **İkon Çözümleyici Geliştirmesi (`appIcons.ts`):**
  - `resolveAppIcon` fonksiyonu eklendi; metin/emoji olan ikonlar (`🔋`, `📝`, `📄`, `🖨️`) ile görsel URL'leri ayrıştırıldı.
  - `En Yakın` için sunucuda Content-Type uyuşmazlığı olan sahte PNG yerine doğrudan geçerli `img/EnYakinLogo.svg` vektör logosu bağlandı.
  - `GÇ Pil Uyarı` için yeni vektörel SVG ikonu (`media/gcpiluyari/icon.svg`) oluşturuldu ve emoji fallback desteği sağlandı.
- **Kart ve Stüdyo Başlık Bileşenleri (`AppCMSCard.tsx` & `AppStudioHeaderSection.tsx`):**
  - Emoji ikonların `<span style="font-size: 26px;">` olarak temizce render edilmesi sağlandı.
  - Görsel yükleme hatalarında (`onError`) görselin tamamen kaybolması yerine fallback ikona (`📱`) geçiş garantilendi.
- **D1 Veritabanı Migration (`0018_fix_app_icons_and_emojis.sql`):**
  - `enyakin`, `gcpiluyari`, `notes`, `docuedit` ve `pdflayout` ikon yolları ve emojileri D1'de güncellendi.
- **Web Vitrin Senkronizasyonu (`webMSKLabs/apps.html` & `app.html`):**
  - Dinamik katalog ve detay şablonunda emoji ikonların `https://msklabs.org/` ile bozulması engellendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend build PASS, backend testleri (57/57) %100 PASS. `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [20.10.2026 - 14:40] - Admin Uygulama Kataloğu Responsif Izgara ve Kart Butonları Esnekliği
- **Katalog Izgara Düzeni (`AppsCMSView.tsx`):**
  - Kart ızgarası minimum genişliği `minmax(360px, 1fr)` yerine `minmax(420px, 1fr)` olarak güncellendi.
  - Tarayıcı daraldığında kartların büzüşüp butonları taşırması engellendi; 3 kolondan doğal olarak 2 ve 1 kolona düşmesi sağlandı.
- **Kart Aksiyon Butonları (`AppCMSCard.tsx`):**
  - Buton kapsayıcısına `flexWrap: 'wrap'` ve `whiteSpace: 'nowrap'` tanımlandı; aşırı dar pencerelerde dahi butonların sınır dışına fırlaması önlendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend build PASS, backend 57 entegrasyon testi %100 PASS.
  - `DevAdmin` dalı üzerinde çalışıldı, `main` kesinlikle korundu.

## [20.10.2026 - 14:00] - Uygulama Başlık & Parantez İçi Alt Açıklama Ayrıştırması ve Doğrudan Kaydetme Altyapısı
- **Başlık & Parantez İçi Alt Açıklama Ayrıştırması (`appTitleHelper.ts`):**
  - "Date Counter (Tarih & Hedef Sayacı)" gibi isimleri `parseAppTitle` ve `buildAppTitle` fonksiyonları ile dinamik olarak ana ad ve alt açıklama olarak ayrıştıran modül eklendi.
  - Veritabanı şemasında ek kolon açma ihtiyacı olmadan geriye dönük %100 uyumluluk korundu.
- **Admin Stüdyosu Başlık Düzenleme Paneli (`AppStudioHeaderFields.tsx` & `AppStudioHeaderSection.tsx`):**
  - Başlık düzenleme modalına TR, EN ve AR için hem "Ana Uygulama Adı" hem "Alt Açıklama (Parantez içi)" şeklinde ayrı giriş alanları eklendi.
  - Tuval başlığında ve `AppCMSCard.tsx` liste kartlarında alt açıklamaların bir alt satıra geçmesi, %30 daha küçük (`font-size: 0.70em`) ve normal kalınlıkta (`font-weight: 400`) basılması sağlandı.
- **Doğrudan Kaydetme ve Tuvale Otomatik Aktarma (`AppStudioFloatingModal.tsx` & `AppDetailStudioView.tsx`):**
  - Kullanıcının modaldaki düzenlemeleri tuvalde görmeden de doğrudan kaydedebilmesi için modalın altına "Kaydet & Yayına Al" birincil butonu eklendi.
  - Modal kapatıldığında veya üst bardaki "Tümünü Kaydet" tıklandığında taslak düzenlemelerin kaybolmasını önleyen otomatik tuval aktarımı ve doğrudan `executeSave` akışı entegre edildi.
- **Web Vitrin Entegrasyonu (`webMSKLabs/apps.html` & `webMSKLabs/app.html`):**
  - Dinamik katalog ve uygulama detay sayfalarına `formatAppTitleHtml` eklenerek alt açıklamalar web vitrininde de %30 küçültülmüş ve normal kalınlıkta alt satıra taşındı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend build (`tsc -b && vite build`) PASS, backend testleri (57/57) %100 PASS.
  - Tüm bileşenler 450 satır sınırının altında tutuldu; `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [20.10.2026 - 12:25] - Uygulama WYSIWYG Açıklama Editörü ve Planlanan Projeler Entegrasyonu
- **TipTap WYSIWYG Açıklama Editörü (`AppStudioTipTapEditor.tsx` & `AppStudioDescriptionEditor.tsx`):**
  - Ham HTML tagları basan eski araç çubuğu silindi; blog stüdyosundaki gibi canlı görsel biçimlendirme (kalın, italik, altı çizili, başlıklar, listeler, bağlantılar) sağlandı.
  - Açıklama stüdyosuna TR, EN ve AR dil sekmeleri eklendi; metinler tag'siz ve temiz biçimde düzenlenir hale getirildi.
- **Planlama Aşamasındaki Projelerin D1'e Eklenmesi (`0017_add_apps_status_and_planned_projects.sql`):**
  - `apps` tablosuna `status` kolonu eklendi.
  - `webMSKLabs/apps.html` şablonundaki `Notes`, `DocuEdit` ve `PDF Layout` projeleri orijinal 3 dilli içerikleriyle D1'e aktarıldı.
  - `backend/src/routes/cmsApps.ts` rotası `status` alanını destekleyecek şekilde güncellendi.
- **Admin Paneli Arayüzü ve Satır Sınırı Refaktörü (`AppsCMSView.tsx` & `AppCMSCard.tsx`):**
  - Durum sekmeleri (`Tümü`, `Yayında`, `Yapım Aşamasında`, `Planlama Aşamasında`) eklendi.
  - Kart bileşeni `AppCMSCard.tsx` olarak modülerleştirildi; `AppsCMSView.tsx` satır sayısı 606'dan 353'e düşürüldü.
- **Doğrulama ve Kural Uyumu:**
  - Frontend build PASS, backend tsc PASS, 57 entegrasyon testi %100 PASS.
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [20.10.2026 - 12:00] - Faz 4: Test Altyapısı, Test Doğrulamaları ve Dokümantasyon Senkronizasyonu
- **Test Altyapısı (`backend/package.json`):**
  - Modern TypeScript test motoru `tsx` eklendi; `npm test` script'i bağlandı.
- **Entegrasyon Testleri Doğrulaması (`tests/api010.test.ts` & `tests/apiTts001.test.ts`):**
  - R2 Medya Yükleme/Silme/Deduplication/Audit/Rate Limit testleri (19 PASS).
  - TTS Yaşam Döngüsü/Range 206 Akışı/Audit/Idempotency testleri (38 PASS).
  - Toplam 57 test sıfır hatayla geçti.
- **Dokümantasyon Senkronizasyonu (`tasks.md`, `admin_icerigi.md`, `Claude_admin_audit_report.md`):**
  - `tasks.md`: Gerçek D1 migration listesi (`0001` - `0016`) ile şema belgelendi.
  - `admin_icerigi.md`: Canlıda henüz olmayan AdSense, RBAC ve Kupon özellikleri "Planlanan Modül/Özellik" olarak etiketlendi.
  - `Claude_admin_audit_report.md`: Tüm fazlar ve görev maddeleri tamamlandı (`[x]`).

## [19.10.2026 - 17:00] - Platform, Kategori ve Durum Etiketlerinin TR/EN/AR Yerelleştirilmesi
- **Merkezi Yerelleştirme Yardımcısı (`frontend/src/utils/appLocalization.ts`):**
  - Platform (`desktop`, `windows`, `mobile`, `android`, `ios`, `all`, `web`), kategori (`utility`, `islamic`, `productivity`, `education`, `lifestyle`, `multimedia`, `ai`, `system`) ve yayın durumu (`active`, `in_development`, `planned`) değerlerini TR, EN ve AR dillerinde standart rozetlere dönüştüren `getLocalizedPlatform`, `getLocalizedCategory` ve `getLocalizedStatus` fonksiyonları eklendi.
  - Dil bayrağı emojisi yasağı ve yalın gösterge kurallarına tam uyum sağlandı.
- **Görsel Stüdyo Başlık Rozetleri (`AppStudioHeaderSection.tsx` & `AppStudioFloatingModal.tsx`):**
  - Başlığın yanında yer alan platform ve kategori etiketlerinin doğrudan ham İngilizce terimler (`desktop`, `utility`) basması sorunu giderildi; seçili tuval diline (`canvasLang: 'tr' | 'en' | 'ar'`) göre dinamik ve yerel etiketler (`💻 Masaüstü Sistem (Windows)` / `💻 Desktop App (Windows)` / `💻 تطبيق سطح المكتب (Windows)` ve `🛠️ Araçlar & Yardımcılar` / `🛠️ Utilities & Tools` / `🛠️ أدوات ومساعدات`) basılması sağlandı.
  - Açılır pencerede kategori ve platform seçim seçenekleri standart etiketlerle güncellendi.
- **Yönetici Paneli Kartları (`AppsCMSView.tsx` & `AppDetailStudioView.tsx`):**
  - Admin kartlarında ve varsayılan yüklerde Türkçe yerel rozetler entegre edildi.
- **Web Vitrin Şablonu Senkronizasyonu (`webMSKLabs/app.html`):**
  - Web detay sayfasında platform, kategori ve durum rozetleri çok dilli (`getPlatformBadgeInfo`, `getCategoryBadgeInfo`, `getStatusBadgeInfo`) yapıya kavuşturuldu.
- **Doğrulama ve Kural Uyumu:**
  - `frontend` `npm run build` PASS (0 hata).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.


## [19.10.2026 - 16:45] - Haydi Namaza Verilerinin Geri Yüklenmesi ve Kısmi Güncelleme Koruması
- **Defansif Backend Güncellemesi (`backend/src/routes/cmsApps.ts`):**
  - `PUT` rotası öncesinde mevcut kayıt çekilerek kısmi yük güncellemelerinde (örneğin sadece sıralama değiştiğinde) diğer kolonların null ile ezilmesi engellendi; alanlar güvenle birleştirildi.
- **Haydi Namaza Verilerinin Geri Yüklenmesi (`backend/migrations/0015_restore_haydinamaza_full_data.sql`):**
  - Haydi Namaza uygulamasının 3 dilli özet vizyonu, tekil tanıtım açıklaması, 9 adet özellik kartı (`card_1` - `card_9`) ve mağaza linkleri D1 veritabanına eksiksiz olarak geri yüklendi.
- **Doğrulama ve Kural Uyumu:**
  - Local D1 üzerinde `0015_restore_haydinamaza_full_data.sql` çalıştırıldı.
  - Kısmi güncelleme testi yapılarak veri bütünlüğünün korunduğu doğrulandı.
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 16:38] - Vitrin Sıralaması Doğrudan Düzenleme, İkon Linkleri Çözümleme ve Buton Sadelendirmesi
- **Uygulama İkon Linklerinin Çözümlenmesi (`frontend/src/utils/appIcons.ts` & D1 `0014_fix_app_icons_and_orders.sql`):**
  - CMS'te bulunan `media/{app}/icon.png` formatındaki yerel dosya yolları merkezi `getAppIconUrl` fonksiyonuna bağlandı (`https://msklabs.org/media/...`).
  - Düzenleme kartlarında ve Görsel Stüdyo tuvalinde kırık olan uygulama logoları görünür hale getirildi.
  - D1 tablosunda `enyakin` uygulamasının 404 veren `img/EnYakinLogo.svg` yolu `media/enyakin/icon.png` olarak düzeltildi.
- **Doğrudan Vitrin Sırası (Display Order) Düzenleme (`AppsCMSView.tsx`):**
  - Kart üzerindeki statik rozet yerine doğrudan sayı girişi yapılabilen `<input type="number" min={1} />` ve `▲ / ▼` butonları entegre edildi.
  - Sayı değiştirilip Enter'a basıldığında veya dışına tıklandığında anında D1 veritabanına kaydedilir (`handleDirectOrderChange`).
- **Kart Buton Sadelendirmesi (`AppsCMSView.tsx`):**
  - Kartın altında aynı işi yapan mükerrer "Görsel Stüdyo" butonu kaldırıldı, düzenleme aksiyonu yalnızca kalem simgesi (`Edit2`) üzerinde tutuldu.
- **Vitrin Sayfası Senkronizasyonu (`webMSKLabs/apps.html`):**
  - İkon URL çözümü bağıl yolları kapsayacak şekilde güncellendi, canlı API'den gelen uygulamalar `display_order` bazında sıralandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 16:20] - Uygulama Açıklama Editörüne Zengin Metin (Rich Text Toolbar) ve Canlı Tuval Önizlemesi
- **Modüler Zengin Metin Araç Çubuğu (`AppStudioRichTextToolbar.tsx`):**
  - Açıklama alanlarına güvenli ve Gece/Gündüz tema dostu semantik formatlama butonları eklendi: Kalın (`<strong>`), İtalik (`<em>`), Alt Başlık (`<h4>`), Küçük Metin (`<small>`), Madde İmi (`• `), Satır Sonu (`<br>`), Bağlantı (`<a>`) ve Etiket Temizleme (`Eraser`).
  - Sıfır paket bağımlılığıyla doğrudan imleç aralığı (`selectionStart`/`selectionEnd`) üzerinden çalışan hafif mimari kuruldu.
- **Modüler Açıklama Editörü (`AppStudioDescriptionEditor.tsx` & `AppStudioFloatingModal.tsx`):**
  - Açıklama formu modüler bileşene taşındı; `AppStudioFloatingModal.tsx` satır sayısı 589'dan 508'e düşürülerek tavan kuralı korundu.
  - TR, EN ve AR alanları için bağımsız ref ve araç çubuğu entegrasyonu sağlandı.
- **Canlı Tuval Formatlı Önizleme (`AppStudioCanvas.tsx` & `app-studio.css`):**
  - Tuval açıklama alanı `<div className="studio-desc-rich-content" dangerouslySetInnerHTML={{ __html: desc }} />` olarak güncellendi.
  - Aydınlık ve karanlık mod ile %100 uyumlu tipografi ve bağlantı stilleri eklendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 16:05] - Haydi Namaza ve Uygulamaların Canlı Site (origin/main) Metinleriyle Eşitlenmesi
- **Özgün Metin Senkronizasyonu (`backend/migrations/0013_restore_published_exact_texts.sql` & `apps-data.js`):**
  - Haydi Namaza uygulamasındaki mock açıklama metni kaldırıldı.
  - Canlı sitedeki (`origin/main:apps/haydinamaza.html` ve `origin/main:apps.html`) özgün kart özeti (`summary`) ve detaylı tanıtım paragrafı (`description`) TR, EN ve AR olarak D1 veritabanı ve `apps-data.js` dosyasına harfi harfine işlendi.
- **Doğrulama ve Kural Uyumu:**
  - Local D1 üzerinde `0013_restore_published_exact_texts.sql` çalıştırıldı.
  - `/api/v1/apps/haydinamaza` sorgulanarak canlı siteyle tam eşleştiği teyit edildi.
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 15:55] - Özet Vizyon Alanı (Summary) ve Vitrin Sıralaması (Display Order) Yönetimi
- **D1 Veritabanı Ayrımı (`backend/migrations/0012_add_app_summaries.sql`):**
  - `apps` tablosuna `summary_tr`, `summary_en`, `summary_ar` sütunları eklendi.
  - Kart özetleri ile detay sayfası açıklamaları birbirinden ayrı kolonlara taşınarak kalıcı mimari ayrım sağlandı.
- **Backend API ve Admin Yönetimi (`backend/src/routes/cmsApps.ts`):**
  - POST ve PUT isteklerinde `summary_tr`, `summary_en`, `summary_ar` alanları eklendi.
- **Görsel Stüdyo & Admin CMS Arayüzü:**
  - `AppStudioFloatingModal.tsx`: Açıklama modalına "Ana Sayfa Kart Vizyonu" ve "Uygulama Detay Tanıtımı" şeklinde iki bağımsız 3 dilli editör eklendi; başlık bölümüne "Vitrin Sırası" (`display_order`) sayı kutusu yerleştirildi.
  - `AppStudioCanvas.tsx`: Canlı tuvalde kart özeti mavi bildirim kutusuyla görselleştirildi.
  - `AppsCMSView.tsx`: Kartlara `#{display_order}` rozeti ve tek tıkla çalışan "▲ / ▼" sıralama butonları eklendi.
- **Vitrin Entegrasyonu (`webMSKLabs/apps.html` & `assets/js/apps-data.js`):**
  - Ana sayfadaki kart vizyonu `summary` alanlarını öncelikli okuyacak şekilde yapılandırıldı.
- **Doğrulama ve Kural Uyumu:**
  - Local D1 üzerinde `0012_add_app_summaries.sql` çalıştırıldı.
  - Frontend `npm run build` PASS (0 hata, 856ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 15:20] - Yapım Aşamasındaki Uygulamaların Yayın Listesinden Kaldırılması ve API Ayrımı
- **Kök Neden Analizi ve D1 Veritabanı Düzeltmesi (`backend/migrations/0011_set_development_apps_inactive.sql`):**
  - `0009` nolu migration'da `is_active = 1` olarak eklenen `deskpilot`, `enyakin`, `gcpiluyari` uygulamalarının yayındaki uygulamalar listesine (`#activeAppsGrid`) 2. satır olarak düşme hatası tespit edildi.
  - `0011` nolu migration ile bu 3 uygulamanın `is_active` değeri `0` yapılarak sadece "Yapım Aşamasındaki Uygulamalar" kategorisinde kalması sağlandı.
- **Backend API Ayrımı (`backend/src/routes/cmsPublic.ts`):**
  - `/api/v1/apps` katalog endpoint'inde `is_active = 1` filtresi korunarak yalnızca `haydinamaza`, `rekatsay`, `date_counter` döndürüldü.
  - `/api/v1/apps/:slug` tekil endpoint'inden `is_active = 1` şartı kaldırılarak yapım aşamasındaki uygulamaların tekil detay sayfalarının sorunsuz çalışması sağlandı.
- **Doğrulama ve Kural Uyumu:**
  - Local D1 veritabanında migration uygulandı, genel katalog ve tekil slug API çağrıları test edildi.
  - Frontend `npm run build` PASS (0 hata, 920ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 15:15] - Ana Uygulamalar Kart Özetleri (Main Eşitlemesi) ve Sabit Boyut Düzeni
- **Ana Uygulamalarımız Sayfası Kart Özetleri (`webMSKLabs/apps.html`, `apps-data.js` & D1 `0010_standardize_app_summaries.sql`):**
  - Kartları dikey olarak bozan uzun detay metinleri yerine `origin/main` üzerindeki özgün, temiz 1 cümlelik özet vizyon metinleri (`haydinamaza`, `rekatsay`, `date_counter`, `deskpilot`, `enyakin`, `gcpiluyari`) D1 veritabanı ve `apps-data.js` içine işlendi.
  - API (`/api/v1/apps`) yanıtları vitrin kartlarıyla tam uyumlu hale getirildi.
- **Kart Boyut Standartı & Şişme/Uzama Koruması (`webMSKLabs/assets/css/global.css`):**
  - `.app-card` için `height: 100%;` ve `min-height: 360px;` standart kutu yüksekliği tanımlandı.
  - `.app-name` için `min-height: 2.7em; -webkit-line-clamp: 2;` ve `.app-vision` için `min-height: 4.5em; -webkit-line-clamp: 3;` kuralları ile dikey şişme ve uzamalar tamamen engellendi.
  - Kart altındaki rozet ve sayaçlar `margin-top: auto;` ile tüm satır boyunca aynı taban çizgisine sabitlendi.
- **Doğrulama ve Kural Uyumu:**
  - Local D1 üzerinde `0010_standardize_app_summaries.sql` çalıştırıldı.
  - Frontend `npm run build` PASS (0 hata, 1.58s).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 15:00] - Buzcamın Kaldırılması ve Serbest Sürüklenebilir (Draggable) Modal Mimarisi
- **Buzcamın Kaldırılması & Kristal Netlikte Sayfa Görünümü (`app-studio.css`):**
  - `.studio-floating-backdrop` üzerindeki `backdrop-filter: blur(4px)` ve koyu karartma kaldırıldı; `background: transparent; pointer-events: none;` ile arkadaki sayfanın %100 doğal netliği korundu.
- **Serbest Sürüklenebilir (Draggable) Modal Mimarisi (`AppStudioFloatingModal.tsx` & `app-studio.css`):**
  - Sıfır paket bağımlılığıyla yerel React Pointer koordinat takibi (`position { x, y }`, `setPointerCapture`) entegre edildi.
  - Başlık çubuğuna (`cursor: grab / grabbing`) taşıma imleci ve `GripVertical` simgesi eklendi; modal ekran içinde serbestçe taşınabilir hale getirildi.
  - Tarayıcı sınır kontrolü (viewport clamping) ve `Esc` tuşu ile kapatma kısayolu uygulandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 760ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 14:45] - 3xN Kare Kart Düzeni ve Canlı (Main) Verilerin Senkronizasyonu
- **3xN Kare Kart Düzeni & Sade Tasarım (`webMSKLabs/app.html` & `app-studio.css`):**
  - Özellik kartları ızgarası 3 eşit sütunlu (`repeat(3, 1fr)`) ve kareye yakın kompakt kutu stiline getirildi (`min-height: 155px`, `border-radius: 14px`).
  - Kartların altındaki "🔍 Detayları Gör" bağlantısı kaldırılarak kart tıklandığında açılan popover balon etkileşimi korundu.
- **Canlı (Main) Dalı Verileri ve D1 Senkronizasyonu (`apps-data.js` & D1 DB):**
  - `origin/main` üzerindeki gerçek veriler incelenerek `rekatsay` (6 kart), `date_counter` (6 kart + PDF kılavuz), `deskpilot` (3 kart), `enyakin` (3 kart) ve `gcpiluyari` (3 kart) için 3 dilli (TR, EN, AR) zengin açıklamalar ve kartlar `apps-data.js` ve D1 veritabanına (`0009_sync_main_apps_data.sql`) işlendi; demo metinler temizlendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 983ms).
  - D1 yerel veritabanında tüm 6 uygulama başarıyla güncellendi.
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 14:26] - İndirme Bölümü Başlık Hizalama ve Pürüzsüz Kaydırma Optimizasyonu
- **İndirme Bölümü Başlık Hizalaması (`webMSKLabs/app.html` & `app-studio.css`):**
  - "Uygulamayı İndir" butonuna basıldığında sayfanın en dibe atması giderildi.
  - `#download-section` alanına `scroll-margin-top: 140px` (mobilde 85px) ve `min-height: calc(100vh - 160px)` tanımlandı.
  - "İndirme Seçenekleri ve Yayın Kanalları" başlığının üst gezinme çubuğu altında tam hizalı görünmesi sağlandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 874ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 14:20] - Standart Rozetler, Modüler Kart Editörü ve Açılır Balon (Popover) Mimarisi
- **Standart Rozet Uyumu (`AppStudioTopBar.tsx`):**
  - "Kayıtlı" ve "Değişiklik Var" rozetleri tasarım sistemindeki standart `.admin-badge.admin-badge-emerald` ve `.admin-badge.admin-badge-amber` sınıflarına taşındı.
- **Modüler Kart Editörü (`AppStudioFeatureCardEditor.tsx` & `AppStudioFloatingModal.tsx`):**
  - 28 ikonluk hazır palet, özel SVG/URL alanı, yan yana ikon-başlık düzeni ve canlı mini kart önizlemesi eklendi.
- **Standart Kutu Kartlar ve Açılır Balon/Popover (`webMSKLabs/app.html` & `app-studio.css`):**
  - 3xN kart yapısı standart kutulara dönüştürüldü (`min-height: 148px`, 3 satır `line-clamp`).
  - Kart tıklandığında başlık, ikon ve metnin tamamını gösteren açılır balon (`#featureCardPopover`) eklendi.
- **Logo ve D1 Veri Senkronizasyonu (`apps-data.js` & D1 DB):**
  - `haydinamaza` D1 üzerinde aktifleştirildi (`is_active = 1`), `apps-data.js` içine 9 kart ve yerel disk fallback desteği eklendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 681ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 13:40] - Stüdyo Üst Çubuğu Aydınlık Temaya Çekildi ve Canlı Açık/Koyu Tema Seçicisi Eklendi
- **Stüdyo Üst Kontrol Çubuğu Aydınlık Temaya Uyarlandı (`AppStudioTopBar.tsx` & `app-studio.css`):**
  - Üst bar zemin rengi varsayılan olarak beyaz (`#ffffff`), kenarlık açık gri (`#e2e8f0`), başlık ve butonlar yüksek kontrastlı koyu renklerle (`#0f172a`, `#334155`) admin üst paneliyle tam uyumlu hale getirildi.
- **Canlı Açık / Koyu Tema Değiştirici (`studioTheme` Toggle):**
  - Üst çubuğa canlı `[ 🌙 Koyu Mod ]` / `[ ☀️ Açık Mod ]` buton anahtarı entegre edildi.
  - Kullanıcı tek tıkla vitrin tuvalini ve stüdyoyu hem **Aydınlık** (`#ffffff` kart, `#f8fafc` zemin) hem de **Koyu** (`#1e293b` kart, `#0f172a` zemin) modda gerçek zamanlı olarak test edebilir ve düzenleyebilir.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 812ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 12:42] - Görsel Stüdyo Aydınlık (Light) Tema Senkronizasyonu
- **Vitrin Tasarımıyla Birebir Aydınlık Tema Eşleştirmesi (`frontend/src/styles/app-studio.css`):**
  - Tuval zemini vitrinin orijinal açık rengi (`#f8fafc`), ana kart beyaz (`#ffffff`), kenarlıklar (`#cbd5e1` / `#e2e8f0`) ve tipografi koyu kontrast (`#0f172a` başlık, `#334155` metin) olarak uyarlandı.
  - Vitrindeki `‹ Uygulamalarımız Sayfasına Dön` butonu stili (`.studio-back-btn`) beyaz zemin, ince kenarlık ve hafif gölge ile birebir uygulandı.
- **Uçar Modal Düzenleme Pencereleri Aydınlık Temaya Uyarlandı (`AppStudioFloatingModal.tsx`):**
  - Floating dialog arka planı temiz açık gri/beyaz, başlık çubuğu `#f1f5f9`, form kutuları ve özellik kartları seçim hapları açık tema kontrastına tam uyarlandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 771ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 12:35] - Uçar (Hareketli) Modal Editörü, Saf CSS Stilleri ve Yeni Uygulama Stüdyo Akışı
- **Uçar / Hareketli Edit Dialog Mimarisi (`AppStudioFloatingModal.tsx`):**
  - Arkadaki sayfa kaybolmadan, üzerine tıklanan bölüme ait (Başlık/İkon, Açıklama, Özellik Kartları, Kılavuz, Mağaza Linkleri) uçar modal penceresi açıldı.
  - "Vazgeç" ve "Tamam, Sayfaya Yerleştir" butonlarıyla yerel draft verisi doğrulanıp doğrudan arkadaki tuvaldeki yerine anında yerleştirilir.
- **Edit İkonlarının Minimal Boyuta İndirilmesi & Saf CSS (`app-studio.css`):**
  - Tailwind CSS sınıfları kaldırıldı; vitrinin ([app.html](file:///d:/Code/mskaymaz/webMSKLabs/app.html)) tüm tasarım kuralları saf `app-studio.css` modülüyle entegre edildi.
  - Aşırı büyük ikonlar ve hantal etiketler temizlendi; hover durumunda beliren zarif kesikli çerçeve ve 12px mikro kalem rozeti (`.studio-edit-badge`) uygulandı.
- **Yeni Uygulama Ekleme & Kart Düzenleme Akışının Stüdyoya Bağlanması (`AppsCMSView.tsx`):**
  - "Yeni Uygulama Ekle" butonuna basıldığında doğrudan boş bir tuvalle Görsel Stüdyo açılacak şekilde bağlandı.
  - Uygulama kartlarındaki düzenle butonu ve başlık tıklamaları doğrudan Görsel Stüdyo tuvaline yönlendirildi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 879ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 12:20] - Uygulama Vitrini İçin Görsel Stüdyo (App Detail Studio) Geliştirildi
- **Görsel Stüdyo Mimarisi Oluşturuldu (`frontend/src/components/apps/studio/`):**
  - `AppStudioTopBar.tsx`: Canlı dil değiştirici (TR/EN/AR yalın bayraksız), vitrinde önizleme, kaydetme durumu ve kataloğa dönüş kontrolleri.
  - `AppStudioHeaderSection.tsx`: 125px ikon, TR/EN/AR başlıklar, kategori/platform rozetleri, dil durumu paneli, hızlı indirme ve kılavuz butonları tuvali.
  - `AppStudioFeaturesSection.tsx`: 3xN öne çıkan özellik kartları grid tuvali.
  - `AppStudioDownloadsSection.tsx`: Google Play, GitHub APK, Drive APK, Web/PWA, Windows Store ve Apple App Store (resmi prosedür notuyla) indirme kanalları tuvali.
  - `AppStudioCanvas.tsx`: Vitrin `app.html` düzenini birebir taklit eden ve RTL destekleyen ana tuval sarmalayıcısı.
  - `AppStudioDrawer.tsx` & `AppStudioFeaturesDrawer.tsx`: Tuvaldeki her bölüme tıklandığında açılan, 3 dilli (TR/EN/AR) ve canlı güncellenen bağlamsal düzenleme çekmecesi.
- **Ana Stüdyo Ekranı & CMS Entegrasyonu (`AppDetailStudioView.tsx` & `AppsCMSView.tsx`):**
  - `AppDetailStudioView.tsx`: Stüdyo durum makineleri, Cloudflare D1 API PUT entegrasyonu ve bildirim sistemi.
  - `AppsCMSView.tsx`: Uygulama kartlarına tıklandığında veya "Görsel Stüdyo" butonuna basıldığında stüdyo moduna geçiş sağlandı.
- **Kod Standartları & Derleme:**
  - Satır limitleri korundu (yardımcı modüller azami 400-450 satır, ana stüdyo görünümü 122 satır).
  - Frontend `npm run build` PASS (0 hata, 924ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 11:35] - Bildirim Metni 0.80rem (Tek Satır Korundu) ve "Uygulamalarımız" Başlığı %15 Küçültüldü
- **Bildirim Metni Fontu 0.80rem Seviyesine Çekildi (`webMSKLabs/apps.html`):**
  - "Bu portföydeki uygulamalarımız..." metni `0.80rem` font ve `0` letter-spacing ile güncellendi; 900px konteyner genişliğinde 104 karakterlik metin (~707px) masaüstünde tek satırda rahatça kaldı (`white-space: nowrap;`).
- **"Uygulamalarımız" Sayfa Başlığı %15 Küçültüldü (`webMSKLabs/apps.html`):**
  - `.page-title` font boyutu `2.5rem`'den `2.1rem`'e (mobilde `1.35rem`) düşürülerek görsel denge sağlandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 11.85s).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 11:30] - Sağ Panel %15-20 Küçültme, Kullanım Kılavuzu İndir Butonu ve 0.75rem Narrow Bildirim
- **Sağ Üst Panel Bileşenleri %15-20 Küçültüldü (`webMSKLabs/app.html`):**
  - `.global-status-panel` (dil durumu) ve `.hero-download-btn` (uygulamayı indir) boyutları %20 oranında küçültüldü (padding, font-size 0.78rem, border-radius).
- **Kullanım Kılavuzu İndir Butonu Eklendi (`webMSKLabs/app.html`):**
  - İndir butonunun hemen altına çok dilli (TR: "📖 Kullanım Kılavuzu İndir", EN: "📖 User Guide (PDF)", AR: "📖 دليل الاستخدام (PDF)") `.hero-guide-btn` butonu yerleştirildi; dinamik `guide_url` varsa doğrudan indirme, henüz PDF yüklenmemişse kullanıcıyı bilgilendiren uyarı mekanizması bağlandı.
- **Alt Başlık Bilgilendirme Notu Tipografisi (`webMSKLabs/apps.html`):**
  - "Bu portföydeki uygulamalarımız..." metninin font boyutu `0.75rem` seviyesine çekildi ve harf aralığı (`letter-spacing`) tam `0` yapıldı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 10.99s).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 11:22] - Üst Boşluk (20px), Sade Filtre Rozetleri (Mobil/Masaüstü/Web), Tek Satır Narrow Bildirim ve Inter Font Eşleştirmesi
- **Üst Menü-Buton Boşluğu (`webMSKLabs/app.html`):**
  - Sabit menü alt çizgisi ile `‹ Uygulamalarımız Sayfasına Dön` butonu arasındaki dikey mesafe tam **20 piksele** ayarlandı (`.top-nav { margin-top: 14px !important; }`).
- **Katalog Filtre Rozetleri Sadeleştirildi (`webMSKLabs/apps.html`):**
  - Filtre butonlarındaki gereksiz parantez ve platform ekleri temizlenerek `Mobil`, `Masaüstü`, `Web` ve `Tümü` şeklinde sadeleştirildi.
- **Alt Başlık Bilgilendirme Notu Tek Satır & Narrow Tipografi (`webMSKLabs/apps.html`):**
  - "Bu portföydeki uygulamalarımız..." metni masaüstünde tek satıra (`white-space: nowrap; max-width: 960px;`) çekildi; `font-size: 0.84rem`, `letter-spacing: -0.2px` (narrow/condensed) ve tema uyumlu renk tanımlandı.
- **Hızlı Menü Fontu (Inter Typeface) Entegrasyonu:**
  - Canlı yayındaki (`https://msklabs.org/apps/haydinamaza`) Google Fonts `Inter` bağlantısı `app.html` head bloğuna eklendi; `.top-main-nav` font ailesi doğrudan `'Inter'` olarak sabitlendi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 11.19s).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 11:05] - Destek Butonu Kaldırıldı ve Üst Menü-Buton Dikey Boşluğu 1/3'e (15px) İndirildi
- **Destek & SSS Butonu Kaldırıldı (`webMSKLabs/app.html`):**
  - Sayfa altındaki `💬 Destek & SSS` (`.secondary-btn`) butonu ve ilgili CSS stilleri şablondan tamamen temizlendi.
- **Dikey Boşluk Ölçümü ve 1/3 Oranına İndirme (46px -> 15px):**
  - Gönderilen ekran görüntüsünde sabit menü alt çizgisi (`y=82`) ile `‹ Uygulamalarımız Sayfasına Dön` butonu (`y=128`) arasındaki mesafe net **46 piksel** olarak hesaplandı.
  - `app.html` içerisindeki mükerrer statik header ve nav blokları kaldırılarak `layout.js` ile tam uyumlu `<header class="site-header-sticky"></header>` yapısına geçildi.
  - `.top-nav` dikey marjini `8px` olarak dengelenerek üst menü alt çizgisi ile buton arasındaki boşluk tam 1/3'ü olan **~15 piksele** indirildi.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 20.61s).
  - Canlı sunucu (`http://localhost:5174/app.html?id=haydinamaza`) curl ile doğrulandı.
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 10:55] - Vitrin ve Detay Şablonları İnce Ayarları (Tek Satır Açıklama, 5-8px Boşluk, Büyük İkon, Apple Politika Notu)
- **Uygulamalar Kataloğu Sayfası (`webMSKLabs/apps.html`):**
  - Başlık altındaki 2 satırlık açıklama metni tek satır birleşik cümle haline getirildi (TR, EN, AR).
  - "Planlama Aşamasındaki Projeler" başlığı ve rozetlerindeki `(2-3 Ay)` süresi kaldırıldı.
- **Geri Dön Butonu & 5-8px Boşluk Kuralı (`webMSKLabs/app.html`):**
  - Buton metni `‹ Uygulamalarımız Sayfasına Dön` olarak 3 dilde (TR, EN, AR) güncellendi.
  - `.portfolio-container` üst dolgusu sıfırlanıp buton paddingi (`3px 12px`) küçültüldü; menü ile buton arasındaki mesafe net 5-8px bandına sabitlendi.
- **Logo/İkon Büyüklüğü (%30+ Büyütme):**
  - `.app-big-icon` boyutu 90px'den 125px'e çıkarıldı (%38 büyüme), köşe yuvarlaklığı 24px yapıldı; mobilde 90px olarak dengelendi.
- **İndir Butonunun Konumu ve Sadeleşmesi:**
  - `hero-download-btn` sol başlıktan alınıp sağdaki dil panelinin (`.app-header-right`) altına taşındı; `🚀` roket emojisi kaldırılarak yalın metinle sunuldu.
- **App Store Orijinal Logosu & Apple Politika Notu:**
  - Orijinal Apple SVG vektör logosu (`assets/img/store/apple.svg`) eklendi ve karta bağlandı.
  - "Hazırlanıyor" etiketi kaldırılarak "Apple'a ait katı ve anlamsız prosedürler gereği henüz hazırlanamıyor." açıklaması eklendi (TR, EN, AR).
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata, 864ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [19.10.2026 - 10:40] - Web Detay Şablonu (app.html) Kibar Düzenleme, Zengin Mağaza Kartları ve 10px Üst Boşluk
- **Üst Navigasyon & 10px Boşluk Kuralı (`webMSKLabs/app.html`):**
  - Sabit üst panel ile uygulama detay kartı arasındaki dikey boşluk `.portfolio-container { padding-top: 10px !important; }` kuralı ile tam 10px seviyesine çekildi.
  - Kart öncesine `‹ Tüm Uygulamalara Dön` (`apps.html`) geri dönüş butonu (`.top-nav .back-btn`) yerleştirildi; TR/EN/AR dil anahtarıyla otomatik güncellenmesi sağlandı.
- **Zengin Sol & Sağ Hero Düzeni (`webMSKLabs/app.html`):**
  - Sol kolonda: 90px taşmasız büyük ikon (`.app-big-icon`), başlık, platform rozeti, geliştirme durumu rozeti, çok dilli kategori rozetleri ve `#download-section` alanına akıcı kaydıran yeşil hızlı indir butonu (`.hero-download-btn`).
  - Sağ kolonda: Emojisiz bayrak kuralına tam uyumlu (TR/EN/AR yalın) dil durum paneli (`.global-status-panel`) ve EN/AR modunda Lab'dan sürüm talep mailto butonu (`.lab-request-btn`).
- **Zengin İndirme ve Yayın Kanalları Izgarası (`#download-section .download-grid`):**
  - Google Play, GitHub Direct APK, Google Drive APK, App Store (iOS), Web/PWA ve Windows Store kartları bağlandı; link durumuna göre `⚡ Mağazaya Git / Doğrudan İndir` veya `🛠️ Hazırlanıyor` rozetleriyle render edildi.
  - Mağaza marka ikonları (`assets/img/store/`) doğru kök yollarıyla entegre edildi.
- **Schema.org JSON-LD & Koyu Tema Uyumu:**
  - `SoftwareApplication` yapılandırılmış SEO verisi dinamik olarak bağlandı.
  - Açık ve koyu tema CSS değişkenleri (`var(--bg-card)`, `var(--border-color)`) ile gece modunda mükemmel görsel netlik sağlandı.
- **Doğrulama ve Kural Uyumu:**
  - Frontend `npm run build` PASS (0 hata), Backend `npx tsc --noEmit` PASS (0 hata).
  - `curl.exe http://localhost:5174/app.html?id=haydinamaza` ile canlı şablon doğrulaması yapıldı (0 hata).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [16.10.2026 - 16:50] - Uygulama Kataloğu (CMS), Hızlı Sürüm Yönetimi, Parçalı Özellik Kartları ve Çoklu Kategori Sistemi
- **D1 Veritabanı ve REST API Altyapısı (`cmsApps.ts`, `cmsPublic.ts`, `0007_apps_store_and_features.sql`, `0008_apps_feature_cards.sql`):**
  - `apps` ve `app_versions` tablolarına `store_links_json`, `feature_cards_json`, `screenshots_json` ve `downloads_count` sütunları eklendi.
  - Kalıcı indirme linki `/api/v1/apps/:slug/download` üzerinden en güncel aktif sürüme 302 Found yönlendirmesi sağlandı.
- **Admin Paneli Uygulama Stüdyosu (`AppsCMSView.tsx`, `AppModal.tsx`, `AppVersionModal.tsx`):**
  - Uygulama listeleme, filtreleme, tek tıkla kalıcı URL kopyalama ve 30 saniyede hızlı sürüm yayınlama modalı tamamlandı.
  - Sürüm güncellemesinde tanıtım kartının korunması için sıfır yeniden yazım ilkesi uygulandı.
- **Parçalı Özellik Kartları & AI Çeviri Modülü (`AppModalFeatureCards.tsx`):**
  - Büyük textarea yerine müstakil kartlar (ikon/emoji, TR başlık/açıklama, tek tıkla EN/AR AI çeviri, sıralama, silme) eklendi.
  - HaydiNamaza'nın 9 zengin kartı D1 yerel veritabanında seed edildi.
- **Çoklu Kategori Seçimi & Özel Kategori Ekleme (`AppModalCategorySelect.tsx`):**
  - 8 hazır kategori rozeti ile çoklu seçim ve serbest etiket yazıp Enter ile yeni kategori ekleme altyapısı kuruldu.
  - Tanıtım Metinleri sekmesindeki eski mükerrer alanlar (`features_tr/en/ar`) kaldırılarak form arındırıldı.
- **webMSKLabs Dinamik Vitrin Şablonları Entegrasyonu (`webMSKLabs/apps.html`, `webMSKLabs/app.html`):**
  - `apps.html` içine canlı D1 API kart ızgarası ve platform filtreleri bağlandı.
  - `app.html` içine `.features-grid` ve `.feature-box` yapısı entegre edilerek TR/EN/AR dil anahtarıyla anlık reaksiyon sağlandı.
  - Göreceli `/media/...` ikon yolları `https://msklabs.org/media/...` kalıcı adreslerine çekildi ve otomatik normalizer eklendi.
- **Doğrulama ve Kural Uyumu:**
  - `frontend` derlemesi (`npm run build`) PASS (0 hata, 835ms).
  - `backend` tip denetimi (`npx tsc --noEmit`) PASS (0 hata).
  - Kural 2 satır sınırı (`<= 450`) tüm dosyalarda korundu (`AppModal`: 408, `AppsCMSView`: 381, `AppModalFeatureCards`: 408, `AppModalCategorySelect`: 143, `AppModalLangFields`: 151).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` kesinlikle korundu.

## [16.10.2026 - 15:15] - CustomTableView ile Canlı Tablo Hizalama, TableMap Tabanlı Sütun/Satır Boyutlandırma ve Tek Merkezi Uygula Butonu
- **CustomTableView ile Canlı Tablo Hizalama (`customExtensions.ts`, `RichTextEditor.tsx`, `TableLayoutControls.tsx`):**
  - TipTap'in `TableView` sınıfı genişletilerek `CustomTableView` oluşturuldu; `update(node)` çağrısında tablonun DOM öğesine `node.attrs.style` doğrudan aktarılarak canlı senkronizasyon sağlandı.
  - Sola Yasla (`margin-left: 0; margin-right: auto`), Ortala (`margin: 18px auto`) ve Sağa Yasla (`margin-left: auto; margin-right: 0`) stilleri açıkça ayrılarak editörde anında görselleştirildi.
- **TableMap Tabanlı Sütun Genişliği ve Satır Yüksekliği (`tableStyleHelper.ts`, `TableCellDimensionControls.tsx`):**
  - ProseMirror `TableMap` motoru ile `setColumnWidth` ve `setRowHeight` fonksiyonları yazıldı.
  - Sütun genişliği girildiğinde o sütunun tüm hücrelerinin `colwidth` ve `style.width` öznitelikleri güncellenerek TipTap `<col>` yapısı üzerinden 250px (veya girilen px) görsel genişlik sağlandı.
  - Satır yüksekliği satırdaki tüm hücrelere yansıtıldı; "Oto" butonları ile akışkan boyuta dönüş bağlandı.
- **Tek Merkezi "Değişiklikleri Uygula" Butonu (`TableCellDimensionControls.tsx`):**
  - Paneldeki 3 farklı dağınık "Uygula" butonu kaldırıldı; panelin altına tek bir merkezi "Değişiklikleri Uygula" butonu yerleştirilerek tüm boyut ve dolgu değişiklikleri tek tıkta uygulanabilir kılındı.
- **Doğrulama ve Kural Uyumu:**
  - `frontend` derlemesi (`npm run build`) PASS (0 hata, 769ms).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [16.10.2026 - 14:35] - Tablo Stüdyosu Odak Kaybı Giderildi, Tablo Genişlik/Hizalama (2/3, %50, %100) ve Title Case Başlıklar
- **Odak Kaybı (Focus Stealing) Giderildi & "Uygula" Butonları (`TableCellDimensionControls.tsx`, `TableBorderControls.tsx`):**
  - Sayı girilirken imlecin editör tuvaline kaçmasına yol açan `.focus()` kaldırıldı; `editor.commands.setCellAttribute(...)` doğrudan bağlandı.
  - Sayısal boyut girişlerine belirgin `<Check /> Uygula` butonu, `Enter` tuşu ve `onBlur` desteği eklenerek kesintisiz değer girişi sağlandı.
- **Tablo Seviyesinde Genişlik ve Hizalama Desteği (`TableLayoutControls.tsx`, `tableStyleHelper.ts`, `customExtensions.ts`):**
  - `%100` genişlik kısıtı aşıldı; `CustomTable` ile ProseMirror şemasına `style` desteği kazandırıldı.
  - Hızlı genişlik seçenekleri: `%100 (Tam)`, `%66.6 (2/3)`, `%50 (Yarım)`, `%75`, serbest px / % alanı.
  - Tablo hizalama kontrolleri: `Sola Yasla`, `Ortala`, `Sağa Yasla` (CSS `margin` kontrolüyle satırın 2/3'ünde duran 3 hücreli tablolar tam desteklendi).
- **Tablo Sola Yığılma Çözümü (`editor.css`):**
  - `.tiptap table` kuralları `table-layout: auto` ve `max-width: 100%` yapılarak tek hücreye piksel genişliği verildiğinde tablonun sola sıkışması önlendi.
- **Başlık Okunurluğu — Title Case Standardı (`FloatingTableInspector.tsx`, `TableCellDimensionControls.tsx`, `TableBorderControls.tsx`):**
  - Tüm BÜYÜK HARF başlıklar, 600 kalınlığı korunarak Title Case (ilk harfi büyük) formatına getirildi.
- **Modüler Mimari ve Standart Doğrulama:**
  - `TableLayoutControls.tsx` (157 satır) modülü ayrılarak `TableCellDimensionControls.tsx` 386 satırda tutuldu (`<= 450` satır kuralı korundu).
  - `npm run build` PASS (0 hata, 803ms).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 16:15] - 3 Aşamalı Doğrulamalı AI Çeviri Hattı, HTML/Stil Koruması, DeepL Desteği ve TR Şablon Klonlama
- **TR Düzenini Hedef Dillere Klonlama Butonu (`BlogStudioView.tsx`):**
  - Üst stüdyo çubuğuna *"Düzeni Klonla"* butonu eklendi; Türkçe tuvalindeki tüm tablo, görsel ve mizanpaj iskeletini tek tıkla `EN` ve/veya `AR` tuvaline kopyalayarak manuel çeviriyi hızlandırır.
- **3 Aşamalı Doğrulamalı AI Çeviri Hattı (`backend/src/utils/ai.ts`):**
  - Aşama 1: HTML etiketleri, inline stiller, padding ve görseller kilitlenerek yalnızca metin düğümleri çevrilir.
  - Aşama 2: Deyim ve terimlerin yanlış anlaşılmasını önleyen kurumsal bağlam denetimi yapılır.
  - Aşama 3: Tersine çeviri (Back-translation) ile Türkçe anlamla tam örtüşme test edilip doğrulanır.
- **DeepL API Entegrasyonu (`backend/src/utils/ai.ts`):**
  - `DEEPL_API_KEY` ortam değişkeni tanımlandığında İngilizce çeviri için DeepL HTML modu öncelikli kullanılır.
- **Doğrulama ve Standartlar:**
  - `frontend` derlemesi (`npm run build`) PASS (0 hata, 735ms).
  - `backend` tip kontrolü (`npx tsc --noEmit`) PASS (0 hata).
  - Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 15:45] - Serbest Küsürlü Kenarlık/Dolgu, Hücre Boyutları (Width/Height), Tam HTML Renk Paleti ve Çizgisiz Tablo Kılavuz Çizgileri
- **Serbest Küsürlü Kenarlık Kalınlığı & Çizgi Stilleri (`TableBorderControls.tsx`):**
  - Sayısal küsürlü giriş alanı (`step="0.1"`, `min="0.1"`) ve hassas stepper (`+` / `-` 0.5px) kontrolleri sağlandı.
  - Çizgi stilleri: Düz, Kesikli, Noktalı ve Çift (double) kenarlıklar entegre edildi.
- **Genişletilmiş HTML Renk Paleti & Şeffaflık (`TableBorderControls.tsx`, `TableCellDimensionControls.tsx`):**
  - Kenarlık ve dolgu renklerinde HTML5 renk paleti (`<input type="color">`), doğrudan `#HEX` / `rgba` giriş alanı ve tek tıkla `"Renksiz / Şeffaf"` (`transparent`) yapma özelliği eklendi.
- **4 Yönlü Bağımsız Küsürlü Dolgu (Padding - `TableCellDimensionControls.tsx`):**
  - Üst, Sağ, Alt, Sol için bağımsız ondalıklı px girişleri eklendi; tek tıkla tüm yönleri eşitleyen veya ayıran "Bağlı / Ayrı" butonu bağlandı.
- **Hücre Genişliği ve Yüksekliği (`TableCellDimensionControls.tsx`):**
  - Hücre veya sütuna özel Genişlik (px veya %) ve Yükseklik (px) girişleri ve "Oto" sıfırlama butonları eklendi.
- **Çizgisiz Tablolar İçin Editör Kılavuz Çizgileri (`editor.css`):**
  - Web çıktısında tamamen görünmez olan, editör tuvalinde ise hücrelerin rahatça seçilebilmesini sağlayan silik kesikli kılavuz çizgisi (`outline: 1px dashed rgba(148, 163, 184, 0.28)`) oluşturuldu.
- **Modüler Mimari & Doğrulama:**
  - `FloatingTableInspector.tsx` 3 sekmeli kompakt yapıya kavuşturuldu (254 satır).
  - `TableBorderControls.tsx` (323 satır), `TableCellDimensionControls.tsx` (360 satır), `tableStyleHelper.ts` (104 satır) ile Rule 2 tavan sınırları (`<= 450`) korundu.
  - `npm run build` PASS (0 hata, 899ms).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 15:35] - Canlı Seçim Durumu Yansıtması, Sayısal Stepper'lar, Font Ailesi ve Word Kenarlık Yönleri
- **Canlı Seçim Durumu Yansıtması (`EditorToolbar.tsx`, `EditorTypographyControls.tsx`):**
  - TipTap `selectionUpdate` ve `transaction` kancalarıyla imlecin bulunduğu veya seçili metnin aktif Font Ailesi, Punto, Satır Aralığı ve Paragraf Boşluğu araç çubuğunda canlı olarak gösterildi.
- **Sayısal Girilebilir Stepper'lar (`EditorTypographyControls.tsx`):**
  - Klavyeden doğrudan sayısal değer girilebilen ve `+` / `-` butonlarıyla adım adım ayarlanabilen Punto, Satır Aralığı ve Paragraf Boşluğu denetleyicileri oluşturuldu.
- **Font Ailesi Desteği (`EditorTypographyControls.tsx`, `RichTextEditor.tsx`):**
  - `@tiptap/extension-font-family` entegre edilerek Inter, Roboto, Open Sans, Merriweather, Playfair Display, Fira Code gibi zengin web ve sistem fontları kazandırıldı.
- **Word Stili Kenarlık Yönleri ve Tablo Çizgi/Renk Çözümü (`FloatingTableInspector.tsx`, `customExtensions.ts`):**
  - TipTap motorunun hücrelerdeki `style` özniteliklerini temizlemesi sorunu `CustomTableCell` ve `CustomTableHeader` uzantılarına `addAttributes()` ile `style` eklenerek çözüldü.
  - Word stili kenarlık yönleri (Tümü, Dış, Üst, Alt, Sol, Sağ, Gizli), çizgi stilleri (düz, kesikli, noktalı), kalınlık ve canlı renk seçimi eklendi.
- **Kod Standartları ve Doğrulama:**
  - Tüm yardımcı modüller (`<= 450` satır) ve ana stüdyo (`<= 600` satır) Rule 2 satır limitlerine tam uyumlu hale getirildi.
  - `npm run build` PASS (0 hata, 849ms).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 15:10] - Bilgisayardan Otomatik Görsel Yükleme (Media Upload API), Tablo Kenarlık Çizgisi/Gizleme/Kalınlık/Renk ve Hücre Dolgusu (Padding)
- **Bilgisayardan Otomatik Medya Yükleme (`ImageDropdown.tsx`, `api.ts`):**
  - Görsel açılır menüsüne `"Bilgisayardan Seç"` sekmesi eklendi; dosya seçici (`<input type="file">`) ile PNG, JPEG, WebP, SVG formatları doğrudan masaüstünden seçilebilir hale getirildi.
  - Arka planda `POST /api/v1/admin/media/upload` API'si çağrılarak görsel R2 bulut depolama alanına `blog/{year}/{timestamp}_{slug}.{ext}` hiyerarşisiyle otomatik yüklendi.
  - Geri dönen URL anında Word stüdyosuna istenen yerleşimde (Sola Sar, Sağa Sar, Ortalı Blok, Tam Genişlik) ve seçilen boyutta yerleştirildi.
  - Yerel geliştirme veya offline senaryoları için yerel FileReader veri URL'i fallback'i eklendi.
- **Tablo Kenarlık Çizgileri ve Görünürlük Kontrolleri (`FloatingTableInspector.tsx`, `TableDropdown.tsx`):**
  - Tablo kenarlıklarını tek tıkla gizleme (`border: none`) veya görünür kılma (`solid`, `dashed`, `dotted`).
  - Çizgi kalınlığı seçicisi: `0px` (kenarlıksız şeffaf tablo), `1px`, `2px`, `3px`, `4px`.
  - Kenarlık renk paleti ve özel renk seçici inputu.
  - `TableDropdown.tsx` içine de tek tıkla `"Kenarlıkları Gizle (Çizgisiz)"` ve `"Kenarlıkları Göster"` hızlı eylemleri eklendi.
- **Hücre İçi Boşluk / Dolgu (Padding) Seçicisi (`FloatingTableInspector.tsx`):**
  - Hücre içi boşluğu canlı değiştiren seçenekler: Kompakt (`4px 8px`), Standart (`8px 12px`), Ferah (`14px 18px`).
- **Doğrulama ve Standartlar:**
  - `ImageDropdown.tsx` (378 satır), `FloatingTableInspector.tsx` (356 satır), `TableDropdown.tsx` (227 satır) ile tüm dosyalar `<= 378` satır sınırında tutuldu.
  - `npm run build` PASS (0 hata, 1.10s).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.


## [15.10.2026 - 15:00] - Tam Ekran Blog Stüdyosu (BlogStudioView), Genişletilebilir Tuval, Açılır Menü Araçları, Yüzen Tablo Paleti ve Pano/Satır Aralığı Desteği
- **Ayrı Panel Mimarisi — Blog Stüdyosu (`BlogStudioView.tsx`, `PostsView.tsx`):**
  - Sıkışık modal penceresi kaldırılarak, blog yazısı oluşturma/düzenleme tetiklendiğinde doğrudan açılan bağımsız ve tam ekran bir **Blog Stüdyosu (`BlogStudioView`)** inşa edildi.
  - Sabit üst stüdyo çubuğunda "← Makaleler" geri dönüşü, başlık, anlık durum makinesi (Kaydedildi/Kaydediliyor/Değişiklik Var), yalın TR/EN/AR dil sekmeleri ve eylemler yerleştirildi.
- **Word Masaüstü ve Genişletilebilir Kağıt Tuvali (`editor.css`, `BlogStudioView.tsx`):**
  - Editör dışındaki alanlar gri/nötr masaüstü dolgusu (`.studio-desk-surface`) olarak düzenlendi.
  - Ortadaki metin alanı gerçek blog/yazı okuma genişliğini temsil eden gölgeli, Açık/Koyu tema uyumlu beyaz/kart zeminli kağıt tuvali (`.word-paper-canvas`) olarak kurgulandı.
  - Kullanıcının tarayıcı sınırları içinde sağdan soldan rahatça genişletip daraltabileceği **Tuval Genişliği Seçicisi** (780px Standart, 920px Geniş, 1080px Masaüstü, %100 Akışkan) entegre edildi.
- **Buzsuz Açılır Menü (Dropdown) ve Sürüklenebilir Yüzen Tablo Stüdyosu (`TableDropdown.tsx`, `FloatingTableInspector.tsx`):**
  - Ekranı donduran ve arkadaki metni buzlayarak canlı görmeyi engelleyen modal kaldırıldı.
  - Ribbon araç çubuğuna hafif açılır popover **Tablo ▾** (`TableDropdown.tsx`) eklendi (NxM ızgara seçici, satır/sütun ekleme/silme, hücre birleştirme/bölme).
  - Canlı düzenleme için `Pointer Events` API ile sıfır harici paketle çalışan, arkası buzsuz ve yarı saydam **Yüzen Tablo Stüdyosu (`FloatingTableInspector.tsx`)** inşa edildi. Kullanıcı tablo üzerinde işlem yaparken tabloyu canlı izleyebilir.
- **Açılır Menülü Görsel Yerleşim Aracı (`ImageDropdown.tsx`):**
  - Ribbon çubuğuna açılır liste **Görsel ▾** eklendi; URL ve alt metin girişi ile Word stili metin sarma (sola sar, sağa sar, ortalı blok, tam genişlik) ve boyutlandırma araçları bağlandı.
- **Sol Dikey Hızlı Araç Çubuğu (`EditorVerticalToolbar.tsx`):**
  - Stüdyonun sol kenarına Pano Araçları (Kes, Kopyala, Yapıştır - tarayıcı izin kontrollü ve Ctrl+V ipuçlu, Çoğalt/Duplicate), Belge Eylemleri (Geri Al, İleri Al, Biçimlendirmeyi Temizle) ve Hızlı Bloklar (Alıntı, Kod, Çizgi, Tablo Paleti) yerleştirildi.
- **Satır Aralığı ve Paragraf Boşlukları (`customExtensions.ts`, `EditorToolbar.tsx`):**
  - TipTap motoruna `LineHeight` (1.0, 1.15, 1.5, 2.0), `ParagraphSpacing` (0px, 8px, 14px, 20px) ve `setIndent` (girinti artır/azalt) eklentileri kazandırıldı.
- **Kural 2 Satır Sınırı Esnetmesi (`AGENTS.md`):**
  - Kullanıcı mutabakatıyla ana stüdyo ekranları için tavan sınır azami 600 satır olarak güncellendi; modüler bileşenlerde 400-450 satır kuralı korundu.
- **Modülerlik & Doğrulama:**
  - `BlogStudioView.tsx` (452 satır), `EditorToolbar.tsx` (351 satır), `FloatingTableInspector.tsx` (265 satır), `TableDropdown.tsx` (205 satır), `ImageDropdown.tsx` (213 satır), `EditorVerticalToolbar.tsx` (210 satır), `RichTextEditor.tsx` (198 satır).
  - `npm run build` PASS (0 hata, 974ms).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.


## [15.10.2026 - 14:20] - Word Stili Görsel WYSIWYG Blog Editörü (TipTap), Tablo Stüdyosu, Metin Sarmalı Görseller ve Canlı İstatistikler
- **Word Benzeri Görsel WYSIWYG Editör Mimarisi (`RichTextEditor.tsx`, `EditorToolbar.tsx`, `customExtensions.ts`):**
  - Ham HTML bekleyen eski metin alanı, kullanıcı dostu şerit (ribbon) tasarımlı Microsoft Word benzeri zengin görsel editöre dönüştürüldü.
  - TipTap motoru ve eklentileri (`@tiptap/react`, `@tiptap/pm`, `@tiptap/starter-kit`, `underline`, `subscript`, `superscript`, `text-style`, `color`, `highlight`, `text-align`, `table`, `link`) kuruldu.
- **Tipografi, Başlık ve Biçimlendirme Araçları (`EditorToolbar.tsx`, `customExtensions.ts`):**
  - Punto/Yazı Boyutu (12px - 32px), Kalın, İtalik, Altı Çizgili, Üstü Çizgili, Alt Simge ($X_2$), Üst Simge ($X^2$) kontrolleri eklendi.
  - Metin Rengi paleti, Zemin Vurgusu (Highlighter) renk seçicisi ve Tek Tıkla Biçimlendirmeyi Temizleme eklendi.
  - Başlık Hiyerarşisi (H1-H4 ve Paragraf), Sola/Ortaya/Sağa/İki Yana Yaslama (Justify), Sıralı ve Sırasız Listeler, Alıntı Bloğu, Kod Bloğu ve Yatay Ayırıcı Çizgi araçları şerit çubuğuna entegre edildi.
- **Word Tablo Stüdyosu Modalı (`TableModal.tsx`):**
  - $N \times M$ boyutunda tablo oluşturma, başlık satırı desteği.
  - Tabloya yukarı/aşağı satır ekleme, sağa/sola sütun ekleme, satır/sütun silme.
  - Hücre birleştirme (`mergeCells`) ve hücre bölme (`splitCell`) araçları.
  - Hücre zemin dolgusu boyama (`setCellAttribute`) ve tek tıkla tablo silme.
- **Word Tarzı Metin Sarmalı Görsel Yerleştirme (`ImageModal.tsx`, `customExtensions.ts`, `editor.css`):**
  - URL ve Alt metin ile görsel ekleme.
  - Word stili metin yerleşim modelleri: Metni Saran - Sola Yaslı (`float: left`), Metni Saran - Sağa Yaslı (`float: right`), Satır Açan Blok - Ortalı (`display: block; margin: auto`), Tam Genişlik (`width: 100%`).
  - Görsel genişlik boyutlandırma desteği (%25 - %100).
- **Bağlantı (Link) Modalı (`LinkModal.tsx`):**
  - URL bağlantısı tanımlama, yeni sekmede açma (`target="_blank"`, `rel="noopener noreferrer"`) ve bağlantıyı kaldırma araçları.
- **Canlı Doküman İstatistikleri ve Çok Dilli Uyum (`RichTextEditor.tsx`, `PostEditorLangFields.tsx`, `PostPreviewModal.tsx`):**
  - Editör alt çubuğunda canlı Kelime Sayısı, Karakter Sayısı ve Tahmini Okuma Süresi (dakika) sayacı.
  - Editör Modu / Önizleme Modu geçişi.
  - TR, EN ve Arapça (`dir="rtl"`) dillerinde tam uyumlu çalışma; önizleme modalına `.tiptap-content` sınıfı bağlanarak tablo ve sarmalanan görsellerin birebir aynı şekilde render edilmesi sağlandı.
- **Modülerlik & Satır Sınırı:**
  - `EditorToolbar.tsx` (364 satır), `RichTextEditor.tsx` (168 satır), `TableModal.tsx` (249 satır), `ImageModal.tsx` (217 satır), `LinkModal.tsx` (134 satır), `editor.css` (204 satır) ile tüm dosyalar `<= 400` satır sınırında tutuldu.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.


## [15.10.2026 - 12:35] - Canlı Web Önizleme Koyu/Açık Tema Simülatörü, Standart TR/EN/AR Dilleri ve Kural Güncellemesi
- **Dil Etiketi Kuralı (`AGENTS.md`):**
  - Section 5'e kullanıcı talimatı gereği net kural eklendi: Sistem genelinde hiçbir arayüzde bayrak emojileri (🇹🇷, 🇬🇧, 🇸🇦 vb.) veya ülke kodları kullanılmayacak; daima yalın ve standart **TR**, **EN**, **AR** formatı uygulanacak.
  - `PostEditorModal.tsx` içindeki sekmeler `TR`, `EN`, `AR` olarak düzeltildi.
- **Canlı Önizleme Çok Dilli Makale Simülasyonu (`PostPreviewModal.tsx`, `PostEditorModal.tsx`):**
  - `PostEditorModal`'dan `PostPreviewModal`'a tam `formData` aktarımı sağlandı.
  - Önizleme çubuğuna standart **TR**, **EN**, **AR** butonları eklendi.
  - Seçilen dile göre başlık, SEO özeti ve makale içeriğinin dinamik render edilmesi sağlandı; içerik girilmemiş diller için kibar uyarı gösterildi.
  - Arapça (`AR`) seçildiğinde otomatik `dir="rtl"` ve otantik `Cairo` fontu uygulandı.
- **Ziyaretçi Web Sitesi Tema Simülatörü (`PostPreviewModal.tsx`):**
  - Önizleme çubuğuna `☀️ Açık` ve `🌙 Koyu` web teması geçişi eklendi.
  - Makale okuma alanı, ziyaretçinin web arayüzünde (port 5174) koyu ve açık modda nasıl bir okuma deneyimi yaşayacağını anlık simüle eder hale getirildi.
- **Modülerlik & Satır Sınırı:**
  - `PostPreviewModal.tsx` 342 satır, `PostEditorModal.tsx` 377 satır ile `<= 400` satır sınırında tutuldu.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 12:28] - Blog Yazı Editörü ve Modallarının Tema Uyumu (Açık/Koyu Mod) ve Tasarım Sistemi Entegrasyonu
- **Blog Editör Modalı Açık/Koyu Tema Uyumu (`PostEditorModal.tsx`):**
  - Yeni blog yazısı ve blog düzenleme modalının Light temada dahi kalıcı karanlık açılmasına yol açan hardcoded `#0D1320` arka planı ve `#FFF` metin renkleri kaldırıldı.
  - Modal gövdesi `.admin-panel-card` sınıfına ve `var(--bg-modal, var(--bg-card))` değişkenine bağlanarak panelin seçili temayı (Açık/Koyu) anında yansıtması sağlandı.
  - Başlık `.admin-modal-title` tipografi kuralına bağlandı; kapat butonu `.admin-btn-refresh` standardına geçirildi.
- **Form Elemanları ve Buton Standartlaşması (`PostEditorModal.tsx`):**
  - Kanal seçimi ve yayın durumu açılır listeleri `.admin-filter-select` sınıfına; URL slug, kapak görseli ve video URL girdileri `.admin-filter-input` sınıfına dönüştürüldü.
  - "Canlı Önizle" (`.admin-btn-view`), "✨ AI Çevir" (`.admin-btn-ai`), "İptal" (`.admin-btn-view`) ve "Kaydet & Gönder" (`.admin-btn-primary`) butonları merkezi tasarım sistemine bağlandı.
  - Dil sekmeleri (TR / EN / AR) ve editör modu butonları aktif/pasif durumları tematik değişkenlerle dengelendi.
- **Zengin Metin Editörü & Düzen Oluşturucu Uyumu (`RichTextEditor.tsx`, `LayoutBuilder.tsx`, `PostPreviewModal.tsx`):**
  - `RichTextEditor` içerisindeki hardcoded `rgba(0,0,0,0.3)` karanlık metin kutusu `var(--bg-secondary)` ve `var(--border-card)` değişkenlerine uyarlandı.
  - `LayoutBuilder` ve `PostPreviewModal` bileşenlerindeki sabit koyu arka planlar (`#0B0F19`) ve beyaz metinler ayıklanarak merkezi tema sistemine bağlandı.
- **Modülerlik & Satır Sınırı:**
  - 400-450 satır kuralına tam uyum sağlamak üzere dil içerik alanları (TR, EN, AR başlık, özet, editör) `PostEditorLangFields.tsx` (123 satır) bileşeni olarak modülerleştirildi; `PostEditorModal.tsx` 381 satırda tutuldu.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 12:18] - Sürüklenebilir Yüzen Ayar Paneli, Kart Çizgi/Gölge Kontrolleri ve Özet Ekranı Standardizasyonu
- **Sürüklenebilir Yüzen Denetim Paneli (`ThemeCustomizerDrawer.tsx`):**
  - Ayarlar paneli sağ kenara çakılı statik çekmeceden, ekran üzerinde 4 yöne (sağa, sola, yukarı, aşağı) serbestçe taşınabilen bir **Yüzen Denetim Penceresi (Floating Draggable Inspector)** yapısına dönüştürüldü.
  - Yerel Pointer Events API (`onPointerDown`, `onPointerMove`, `onPointerUp`) ile sıfır harici bağımlılıkla ekran sınırlarını aşmayacak şekilde yumuşak sürükleme kancası kuruldu.
  - Başlığa `Taşınabilir` durum rozeti, taşıma ikonu (`Move`) ve paneli tek tıkla sağ üst varsayılan konuma yaslayan sıfırlama butonu (`RotateCcw`) eklendi.
- **Kartların Çizgi Kalınlığı ve Panel Gölgesi Denetimi (`types.ts`, `InspectorSections.tsx`, `CustomizerContext.tsx`, `design-system.css`):**
  - `ThemeMetrics`'e `cardBorderWidth` (0-4px) ve `cardShadow` (`none`, `subtle`, `medium`, `deep`) metrikleri eklendi.
  - Tasarım sisteminde `.admin-list-card`, `.admin-panel-card` ve geriye dönük uyumluluk için `.glass-card` sınıfları `--admin-card-border-width` ve `--admin-card-shadow` değişkenlerine bağlandı.
- **Token Font Ailesi Seçicisi (`types.ts`, `InspectorSections.tsx`, `CustomizerContext.tsx`):**
  - Font listesine (`AVAILABLE_FONTS`) özel `Monospace (Kod & Token)` seçeneği dahil edildi.
  - Token ayar paneline bağımsız `Token Yazı Tipi` açılır menüsü eklendi; `--admin-token-font` değişkeni üzerinden dinamikleştirildi.
- **Özet Ekranı (Dashboard) Standardizasyonu (`DashboardView.tsx`):**
  - Özet ekranında hardcoded inline stil ile kalan `ticket.id` yapısı `.admin-token-id` sınıfına geçirildi.
  - Bekleyen yorumlar kartına da biletlerle standart takip kodu (`#{comment.id}`) kazandırıldı.
  - `.glass-card` ve satır içi arka plan/dolgu stilleri yerine `.admin-panel-card` ve `.admin-list-card` sınıfları entegre edilerek tüm kartların tema motorundan anlık etkilenmesi sağlandı.
- **Modülerlik & Satır Sınırı:**
  - 400-450 satır kuralına tam uyum amacıyla `ButtonsSection.tsx` (77 satır) ve `BadgesSection.tsx` (45 satır) modüler bileşenlere ayrıştırıldı; tüm dosyalar 360 satırın altında tutuldu.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 12:00] - Token & Takip Kodları (MSK-2026-EZRD) Tema Ayarları ve Blog Rozet Standardizasyonu
- **Token & Takip Kodları Tema Ayar Paneli (`InspectorSections.tsx`, `types.ts`, `CustomizerContext.tsx`):**
  - Destek biletleri (`MSK-2026-EZRD`), blog yorum kimlikleri (`#73_LLUNA`) ve içerik takip kodları için bağımsız Tema Ayar Denetleyicisi eklendi (`activeSection === 'tokens'`).
  - Font boyutu (`tokenSize`: 10-16px), font kalınlığı (`tokenWeight`: 400-800), harf aralığı (`tokenSpacing`: 0-2px) ve bağımsız renk seçici (`tokenColor`) metrikleri bağlandı.
  - Tasarım sistemine `.admin-token-id` sınıfı ve CSS değişken kancaları (`--admin-token-size`, `--admin-token-weight`, `--admin-token-color`, `--admin-token-spacing`) entegre edildi.
  - `TicketsView.tsx` ve `CommentsView.tsx` bileşenlerindeki takip kodları `.admin-token-id` sınıfına geçirildi.
- **Blog Kartları Rozet Standardizasyonu (`PostCard.tsx`, `design-system.css`):**
  - Blog yazılarındaki kanal rozetleri (`Bizce`, `Güncel`), yayın durumu (`Yayında`), video ve çok dilli içerik etiketlerindeki (`TR`, `EN`, `AR`) hardcoded inline stiller kaldırıldı.
  - Tümü standart `.admin-badge` sınıfına dönüştürülerek tema motorundaki köşe yuvarlaklığı ve dikey/yatay dolgu ayarlarıyla anlık etkileşir hale getirildi.
- **Canlı Önizleme ve Modüler Mimari (`ThemeCustomizerDrawer.tsx`, `BoundedSlider.tsx`, `PackageSection.tsx`):**
  - Tema Çekmecesine `🎫 Token & Takip Kodları` seçeneği ve buna ait canlı önizleme vitrini eklendi.
  - 400-450 satır kuralına tam uyum sağlamak üzere `BoundedSlider.tsx` (64 satır) ve `PackageSection.tsx` (102 satır) bağımsız modüllere ayrıştırıldı; `InspectorSections.tsx` 367 satırda tutuldu.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 11:48] - Blog Yorum Kartlarında Açılır Eylem Sütunu ve Tema Motoru Canlı Önizleme & Buton Rol Renkleri
- **Blog Yorum Kartları Düzeni (`CommentsView.tsx`):**
  - Uzun ziyaretçi e-posta veya isimlerinde butonların alt satıra kayarak kart yapısını bozması engellendi.
  - Kartın sağ tarafına başlık hizasında dikey bir eylem sütunu eklendi:
    - İlk sırada varsayılan olarak "İncele" seçili olan, altında "Onayla" ve "Reddet" bulunan açılır menü (`<select>`).
    - Hemen altında seçilen eylemi tek tıkla çalıştıran "Uygula" butonu.
  - Sol içerik sütunu ve sağ eylem sütunu ayrıştırılarak tam genişlik ve hizalama stabilitesi sağlandı.
- **Tema Motoru & Buton/Rozet İyileştirmeleri (`InspectorSections.tsx`, `types.ts`, `CustomizerContext.tsx`):**
  - Ayarlar panelindeki tüm sarı/yeşil uyarı kutucukları ("⚠️ Geometrik Emniyet...") kaldırıldı; arayüz sadeleştirildi.
  - Butonlar için bağımsız **Dikey Dolgu (`btnPaddingV`: 2-8px)** ve **Yatay Dolgu (`btnPaddingH`: 4-16px)** kontrolleri eklendi.
  - Rozetler için bağımsız **Dikey Dolgu (`badgePaddingV`: 1-6px)** ve **Yatay Dolgu (`badgePaddingH`: 4-12px)** kontrolleri eklendi.
  - Sistemdeki tüm buton rollerine (`İncele`, `Onayla`, `Reddet`, `Düzenle`, `Kaydet/Uygula`) ait bağımsız renk seçicileri eklendi (`--btn-view-color`, `--btn-success-color`, `--btn-danger-color`, `--btn-edit-color`).
- **Bileşene Özel Dinamik Canlı Önizleme (`ThemeCustomizerDrawer.tsx`):**
  - Hangi bileşen seçilirse ona uygun Canlı Önizleme kartı gösterilmesi sağlandı:
    - *Butonlar:* 5 buton rolünü (`Kaydet`, `İncele`, `Onayla`, `Reddet`, `Düzenle`) canlı dolgu, yuvarlaklık ve renkleriyle gösterir.
    - *Rozetler:* `Bekliyor`, `Onaylandı`, `Reddedildi`, `Onay Bekliyor`, `Blog/Güncel` rozetlerini canlı dolgu ve yuvarlaklıkla gösterir.
    - *Başlıklar:* Sayfa ve kart başlıklarını canlı font, boyut ve renkleriyle gösterir.
    - *Gövde Metinleri:* Açıklama metni ve meta verileri canlı gösterir.
    - *Kartlar:* Kenarlık, dolgu, arka plan ve köşe yapısını canlı yansıtır.
- **Tasarım Sistemi Değişken Kancaları (`design-system.css`):**
  - `.admin-btn`, `.admin-btn-view`, `.admin-btn-success`, `.admin-btn-danger`, `.admin-btn-edit`, `.admin-badge` sınıfları dinamik CSS değişkenlerine bağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 11:25] - Profesyonel Tema & Arayüz Motoru (Inspector Engine) ve Geometrik Sınır Koruması
- **Buzlu Cam (Backdrop) İptali:**
  - Arayüzü donduran ve görünmez kılan karartma katmanı kaldırıldı; çekmece açıkken arka plandaki tüm sayfa (kartlar, butonlar, sayaçlar) serbestçe görünür, tıklanabilir ve kaydırılabilir hale getirildi.
- **Hedef Bileşen Seçici (Target Inspector) Mimarisi:**
  - Açılır menüden müdahale edilecek yapıyı seçebilen profesyonel denetim mimarisi kuruldu (`Genel Renkler`, `Başlık Tipografisi`, `Gövde Tipografisi`, `Liste Kartları`, `Butonlar`, `Rozetler`, `Tema Paketi`).
- **Geometrik Emniyet Sınırları (Min/Max Clamping):**
  - Buton köşe yuvarlaklığı butonun dikey sınırlarını aşmayacak şekilde kesin olarak `0 - 12px` ile sınırlandırıldı.
  - Rozet köşe yuvarlaklığı `0 - 9px` ile sınırlandırıldı.
  - Kart dolguları, başlık/gövde font boyutları için sınır kontrolleri (`clampMetric`) tanımlandı.
- **Serbest Renk Girişi & HTML5 Palet (`ColorPickerInput.tsx`):**
  - Sabit palet kısıtı aşıldı; doğrudan `#HEX` yazılabilen metin kutusu, yerel HTML5 renk tekeri ve hazır palet noktaları eklendi.
- **Bağımsız Başlık & Gövde Fontları (`tokens.css`, `types.ts`):**
  - Başlıklar ve gövde metinleri için bağımsız font seçiciler eklendi. Google Fonts koleksiyonuna `Montserrat` ve `Poppins` dahil edildi.
- **Ticari Tema Paketi Yönetimi (`package`):**
  - Tema ayarlarını JSON formatında tek tıkla dışa aktarma (Export) ve JSON metnini içe aktararak uygulama (Import) özelliği kazandırıldı.
- **Modülerlik & Satır Sınırı:**
  - 5 bağımsız modüle bölündü (`types.ts`: 120, `ColorPickerInput.tsx`: 116, `InspectorSections.tsx`: 381, `CustomizerContext.tsx`: 180, `ThemeCustomizerDrawer.tsx`: 178 satır <= 400).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 11:05] - Görünüm ve Tema Stüdyosu (ThemeCustomizerDrawer) ve Canlı Önizleme Altyapısı
- `frontend/src/context/CustomizerContext.tsx`:
  - Koyu ve Açık temalar için bağımsız ayar saklama (`msk_customizer_dark`, `msk_customizer_light`) mimarisi kuruldu.
  - 6 adet Türkçe (Latin-ext) karakter destekli font ailesi (`system`, `cairo`, `inter`, `plus-jakarta`, `outfit`, `roboto`), 6 vurgu rengi (`accentColor`), 3 kademeli kart dolgusu (`cardPadding`), 4 kademeli köşe yuvarlaklığı (`borderRadius`), 3 kart başlık boyutu & ağırlığı (`titleSize`, `titleWeight`) ve 3 font ölçeği (`fontScale`) yönetimi sağlandı.
  - CSS değişkenleri (`--font-sans`, `--accent-primary`, `--accent-primary-hover`, `--admin-card-padding`, `--admin-card-radius`, `--admin-btn-radius`, `--admin-badge-radius`, `--admin-title-size`, `--admin-title-weight`, `--admin-desc-size`) dinamik olarak `document.documentElement`'e enjekte edildi.
  - "Varsayılana Sıfırla" ve `localStorage` kalıcı saklama altyapısı tamamlandı.
- `frontend/src/components/ThemeCustomizerDrawer.tsx`:
  - Sağdan yumuşak animasyonla (`slideInRight`) açılan, ESC tuşu ve dış tıkla kapanan modal çekmece inşa edildi.
  - Yapılan değişiklikleri anlık gösteren Canlı Önizleme Kartı (başlık, rozet, açıklama, eylem butonları) eklendi.
  - Türkçe etiketli görsel seçim butonları ve renk paletleri entegre edildi (satır sayısı: 395 <= 450).
- `frontend/src/components/layout/Topbar.tsx`:
  - Tema (Güneş/Ay) butonunun hemen yanına `Palette` ikonuyla "Görünüm Stüdyosu" tetikleme butonu eklendi.
- `frontend/src/components/layout/AppShell.tsx` & `frontend/src/App.tsx`:
  - `CustomizerProvider` ve `ThemeCustomizerDrawer` ana kabuğa entegre edildi.
- `frontend/src/styles/design-system.css`:
  - `.admin-badge`, `.admin-card-desc` değişken kancaları ve `@keyframes slideInRight` eklendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 10:53] - Özet Ekranı Metrik Kartlarının Minimizasyonu ve Kibar Sayaç Mimarisi
- `frontend/src/views/DashboardView.tsx`:
  - 4 adet üst metrik kartındaki kaba 24px ikon kutuları tamamen kaldırıldı; dikey dolgu (padding) 24px'ten 8px 12px'e (yarıdan fazlası) indirildi.
  - Kaba duran `2rem` (32px) 800 weight devasa sayaç fontu yerine `1.35rem` 700 weight kibar tipografiye geçildi.
  - 4. Karttaki anlamsız ve tek başına duran "Duyuruyu Gönder" karmaşası giderildi; diğer 3 kartla aynı hiyerarşide (Üst: "Toplu E-Bülten" başlığı ve abone rozeti, Alt: kibar "Duyuru Gönder →" eylem butonu ve bülten açıklaması) yapılandırıldı.
  - Kullanılmayan Lucide ikon importları (`Inbox`, `MessageSquare`, `Users`, `Send`) temizlendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 10:48] - Baş Harfi Büyük (Title Case) Rozet Standardı ve Tüm Admin Ekranlarının Tasarım Sistemine Bağlanması
- `frontend/src/styles/design-system.css`:
  - `.admin-badge` sınıfındaki `text-transform: uppercase;` ve `letter-spacing: 0.04em;` kaldırıldı; tüm rozet ve etiketlerin doğal Baş Harfi Büyük (Title Case) olarak görünmesi sağlandı.
- `frontend/src/utils/blogMeta.ts` & `frontend/src/components/posts/PostCard.tsx`:
  - `BİZCE`, `ANILTILAR`, `GÜNCEL`, `VLOG` büyük harfli kanal ve konu etiketleri `Bizce`, `Anıltılar`, `Güncel`, `Vlog` Title Case standardına geçirildi.
- Tüm Admin Görünümleri (`ChannelsView.tsx`, `SubscribersView.tsx`, `DashboardView.tsx`, `AppsCMSView.tsx`, `BroadcastView.tsx`, `TemplatesView.tsx`, `SettingsView.tsx`):
  - Tüm sayfa başlıkları `.admin-page-title` ve `.admin-page-desc` sınıflarına bağlandı.
  - Açık temada okunmayan hardcoded `#FFF` ve `#0F1522` metin ve kutu renkleri `var(--text-primary)`, `var(--bg-card)` ve `var(--bg-secondary)` dinamik tokenlarına dönüştürüldü.
  - Dağınık butonlar ve form elemanları `.admin-btn`, `.admin-btn-primary`, `.admin-btn-view`, `.admin-btn-refresh`, `.form-input` ve `.form-select` standartlarına geçirildi.
  - Tüm dosyalarda satır sınırları korundu (en büyük dosya `TemplatesView.tsx`: 326 satır <= 450).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 10:35] - Kart Açıklamaları (Line-Clamp) İzolasyonu ve 3 Katmanlı Kart Standartlaşması
- `frontend/src/styles/design-system.css`:
  - `.admin-card-desc` temel tipografi kuralından satır sınırlaması (`-webkit-line-clamp`, `max-height`) ayrıştırıldı; farklı kartların farklı satır ihtiyaçları için bağımsız `.line-clamp-1`, `.line-clamp-2`, `.line-clamp-3` yardımcı sınıfları eklendi.
- `frontend/src/components/posts/PostCard.tsx`:
  - Özet metni `<p className="admin-card-desc line-clamp-2">` bağımsız sınıflarına bağlandı.
- `frontend/src/views/TicketsView.tsx` & `frontend/src/views/CommentsView.tsx`:
  - Destek talepleri ve yorum kartlarındaki dar orta sütun, kutucuklu gri zemin (`rgba(255,255,255,0.03)`) ve çift mobil/desktop kod blokları kaldırıldı.
  - Blog kartı ile 1:1 aynı 3 katmanlı hiyerarşiye kavuşturuldu (1. Satır: Rozetler/Tarih/Butonlar, 2. Satır: Başlık, 3. Satır: Tam genişlik `.admin-card-desc line-clamp-2`).
  - Satır sayıları optimize edildi (`TicketsView.tsx`: 373 satır, `CommentsView.tsx`: 260 satır <= 450).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 10:20] - Merkezi Tasarım Sistemi (design-system.css) ve Kart/Buton Standartlaşması
- `frontend/src/styles/design-system.css`:
  - 9 temel tasarım grubunu (Standart Liste Kartı, Buton Ailesi, Rozetler/Sayaçlar, Tipografi ve Formlar) içeren merkezi CSS kütüphanesi oluşturuldu ve `index.css`'e dahil edildi.
- `frontend/src/components/posts/PostCard.tsx` & `PostCardActions.tsx` & `PostFilterBar.tsx`:
  - Kart gövdesi `.admin-list-card`, kart başlığı `.admin-card-title` (%50 yumuşatılmış 600 weight), özet metni `.admin-card-desc` sınıflarına bağlandı.
  - Eylem butonları (`.admin-btn-warning`, `.admin-btn-success`, `.admin-btn-view`, `.admin-btn-danger`, `.admin-btn-edit`) standart sınıflara dönüştürüldü; dağınık inline stiller temizlendi.
- `frontend/src/views/TicketsView.tsx` & `CommentsView.tsx`:
  - Talep ve yorum kartları `.admin-list-card`, başlıklar `.admin-card-title`, inceleme/yenileme butonları `.admin-btn-view` ve `.admin-btn-refresh` sınıflarına bağlandı.
  - Dosya satır limitlerine tam uyum sağlandı (`TicketsView.tsx`: 406 satır).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [15.10.2026 - 09:40] - Admin Paneli Standart Tipografi Manifestosu & Cairo 500 Font Desteği
- `frontend/src/styles/tokens.css` & `frontend/src/index.css`:
  - Cairo font ailesi import url'sine `500` (Medium) kalınlığı eklendi (`family=Cairo:wght@400;500;600;700;800`), buton ve sidebar linklerinde otantik tipografi sağlandı.
- Tipografi Manifestosu & Canlı Görsel Vitrini (`typography-preview.html`):
  - Tüm admin arayüzü genelinde kullanılan 10 temel metin sınıfı için standart rem/px/pt/weight ölçüleri ve canlı görsel karşılaştırma tablosu hazırlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 17:05] - Açılır Liste Dikey Dolgu (Padding) Kesilmesi Düzeltmesi & Tipografi Görsel Vitrini
- `frontend/src/components/posts/PostFilterBar.tsx` & `frontend/src/styles/responsive.css`:
  - Genel `.form-select` kuralından gelen `padding: 10px 14px` dolgusunun 28px'lik açılır kutuları dikeyde sıkıştırıp metinleri gizlemesi engellendi; sıfır üst/alt dolgu (`padding: 0 22px 0 8px`) ve `line-height: 26px` inline stillerle sabitlendi.
  - Açılır kutu genişlikleri (`min-width: 140px/145px`, `max-width: 200px`) genişletilerek masaüstü görünümde "Yayından Kaldırıldı" dahil tüm metinlerin ferahça okunması sağlandı.
- Tipografi Standartları Görsel Vitrini:
  - Generative UI ile Dark/Light tema geçişli, canlı font-weight karşılaştırmalı (`600` vs `700`) ve gerçek kart mockup'lı interaktif görsel rehber hazırlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 16:55] - Açılır Listelerin Emojilerden Arındırılması ve 13px Tipografi Optimizasyonu
- `frontend/src/components/posts/PostFilterBar.tsx` & `frontend/src/styles/responsive.css`:
  - Açılır liste kutularında alanı daraltıp yazıları gizleyen tüm emoji glifleri (`📚`, `📋`, `✍️`, `✅`, `⏸️`, `📝`, `🗑️`) kaldırıldı; temiz ve sade metin etiketlerine geçildi.
  - Açılır liste ve arama kutusu yazı boyutu `13px` (`12.5px` mobilde) seviyesine çekildi; seçenekler (`option`) için `13px` yazı boyutu ve `4px 6px` dolgu tanımlandı.
  - Masaüstü maksimum genişlikleri ve iç dolguları (`2px 20px 2px 8px`) optimize edilerek hem açık hem koyu modda kapalıyken metinlerin eksiksiz görünmesi sağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 16:40] - Mobil Filtre 2x2 Izgara Düzeni ve Kart Çevre Çizgisi (Kenarlık) İyileştirmesi
- `frontend/src/components/posts/PostFilterBar.tsx` & `frontend/src/styles/responsive.css`:
  - Mobil görünümde (`<= 767px`) 3. satıra taşan elemanlar 2x2 dengeli CSS Grid düzenine alındı:
    - Sol Sütun: Arama kutusu (üst) ve "+ Yeni Blog Yazısı" butonu (alt).
    - Sağ Sütun: "Tüm Blog Türleri" (üst) ve "Tüm Durumlar" (alt).
  - Masaüstünde (`>= 768px`) tek satırda soldan sağa akıcı sıralama korundu.
  - Mobilde üst panel dikey boyunu kompakt tutmak için açıklama metnine `hidden-mobile` eklendi.
- `frontend/src/styles/tokens.css` & `frontend/src/index.css` & `PostCard.tsx`:
  - Koyu temada kaybolan kart sınırlarını belirginleştirmek için `--border-card` (`rgba(255, 255, 255, 0.14)`) ve hover ışıması (`--border-card-hover`) tanımlandı.
  - Açık tema için `--border-card: rgba(15, 23, 42, 0.14)` ile net sınır çizgisi sağlandı.
  - Kartlara hafif derinlik katan `box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18)` eklendi; yuvarlatılmış köşeler her iki platform ve temada netleşti.
- `frontend/src/styles/responsive.css`:
  - Responsive ve animasyon kuralları `index.css`'ten ayrılarak modüler dosya haline getirildi; tüm CSS ve TSX dosyaları `<= 400` satır sınırına tam uyumlu kılındı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 16:25] - Tipografi Birliği ve Sol Menü Yazı Tipi Standardizasyonu
- `frontend/src/styles/tokens.css` & `frontend/src/index.css`:
  - Sol menünün kullandığı doğal sistem fontu (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) tüm arayüz için ana yazı tipi (`--font-sans`) olarak standartlaştırıldı; uyumsuzluk yaratan harici Google font ('Plus Jakarta Sans') kaldırıldı.
  - `button, input, select, textarea` için global `font-family: inherit` tanımlanarak menü ve form elemanları arasındaki font farkı giderildi.
  - `.btn` taban yazı kalınlığı `500` (normal/orta) seviyesine çekildi.
- `frontend/src/components/posts/PostFilterBar.tsx`:
  - Başlık (`h1`) kalın (`700`), sayaç ve açıklama metni normal (`400`) ağırlığa ayarlandı.
  - Arama kutusu ve filtre açılır listeleri (`select`) normal (`400`), "+ Yeni Blog Yazısı" butonu normal (`500`) yapıldı.
- `frontend/src/components/posts/PostCard.tsx`:
  - "Başlıklar kalın, normaller normal" kuralına göre: Blog başlığı (`h2`) kalın (`700`), özet metni (`p`) normal (`400`, `0.88rem`), bağlantı yolu (`slug`) normal (`400`), tüm rozetler (sıra no, kanal, durum, video, diller TR/EN/AR, görsel) normal (`400`) yapıldı.
- `frontend/src/components/posts/PostCardActions.tsx`:
  - Aksiyon butonları ("Yayından Kaldır", "Yayına Al", "Geri Kurtar", "Kalıcı Sil", "Düzenle") kalın font yerine normal (`500`) ağırlığa çekildi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 16:05] - Blog Yazıları 3 Aşamalı Yaşam Döngüsü ve Güvenli Silme Mimarisi
- `backend/src/routes/cmsPosts.ts`:
  - `DELETE` uç noktasına koruma eklendi: Yayındaki makale doğrudan silinemez (400 hatası).
  - Taslak veya yayından kalkmış makaleler silindiğinde `status = 'trash'` olarak işaretlenir (Soft Delete).
  - Kalıcı silme (`DELETE`) yalnızca çöp kutusundaki bir makale için geçerlidir.
  - Tekil durum (`status`) güncellemeleri için kısmi `PUT` desteği getirildi.
- `frontend/src/components/posts/PostCardActions.tsx`:
  - Makale durumuna göre dinamik buton mantığı kuruldu:
    - Yayında: Yalnızca `Yayından Kaldır` ve `Düzenle` (Sil butonu yok).
    - Yayından Kaldırıldı / Taslak: `Yayına Al`, `Düzenle`, `Çöpe Gönder`.
    - Çöp Kutusu: `Geri Kurtar`, `Kalıcı Sil`.
- `frontend/src/components/posts/PostCard.tsx` & `PostList.tsx`:
  - Kart ve aksiyon bileşenleri modüler hale getirildi (dosya satır sayısı <= 400).
  - Durum rozeti (`getStatusBadge`) yeni yaşam döngüsü durumlarına uyarlandı.
- `frontend/src/components/posts/PostFilterBar.tsx` & `PostsView.tsx`:
  - Durum filtresine `⏸️ Yayından Kaldırıldı` ve `🗑️ Çöp Kutusu` eklendi.
- `frontend/src/services/api.ts` & `frontend/src/types/index.ts`:
  - `updatePostStatus` fonksiyonu ve `BlogPost.status` tipleri güncellendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 15:40] - Blog Yazıları Sabit (Sticky) Üst Panel ve Minimize Kart Mimarisi
- `frontend/src/components/posts/PostFilterBar.tsx`:
  - `CommentsView` ve `TicketsView` modüllerine paralel olarak `position: 'sticky'`, `top: '40px'` sabit üst bar oluşturuldu.
  - 1. Satır: Başlık, sayaç rozeti ve hemen sağında sol menü tipografisiyle (`0.88rem`, `500`) açıklama metni yerleştirildi.
  - 2. Satır: Arama kutusu, Blog Türleri ve Durum açılır listeleri tek yatay sırada kibar boyuta (`height: 28px`) çekildi; en sağa "+ Yeni Blog Yazısı" butonu yerleştirildi.
- `frontend/src/components/posts/PostList.tsx`:
  - Kart başlıkları sol menünün kalın font karakterine (`0.88rem`, `700`), özet metni sol menü font karakterine (`0.88rem`, `500`) uyarlandı.
  - Kart padding'leri `8px 12px`, kart içi boşluklar `4px`, rozetler ve butonlar kibar minimal ölçülere indirgendi.
- `frontend/src/views/PostsView.tsx`:
  - Ana kapsayıcı boşluğu `6px` seviyesine çekilerek `animate-fade-in` ile akıcı görünüm sağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 15:15] - Blog Kartlarında Tipografi İnceliği ve Metaverilerin Üst Bara Taşınması
- `frontend/src/components/posts/PostList.tsx`:
  - Kart başlık tipografisi `1.15rem` ve `800` ağırlıktan `1.02rem` ve `650` yarı-kalın kibar stile çekildi.
  - Okunma sayısı, yayın tarihi ve yazar bilgileri kartın altından alınıp en üst satıra, "Düzenle" buton grubunun soluna `30px` mesafe ile yerleştirildi.
  - Kartın altındaki gereksiz footer çizgisi ve alan temizlendi, kapak görseli rozeti üst rozetler alanına taşındı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 15:10] - Blog Kartlarında İnline Bağlantı Düzeni ve TR, EN, AR Dil Rozetleri
- `frontend/src/components/posts/PostList.tsx`:
  - `/blog/{post.slug}` bağlantı yolu başlığın altından alınıp, başlığın sağına aynı hizaya (inline/flex baseline) taşındı; `var(--text-muted)` rengi ile sadeleştirildi.
  - Bayrak emojilerinin tarayıcıda yinelenmesi (`TRTR`, `GBEN`, `SAAR`) temizlendi; doğrudan `TR`, `EN`, `AR` metin rozetlerine dönüştürüldü.
  - Yayında olan diller yeşil, eksik/çevrilmemiş olan diller soluk gri renk ve açıklayıcı tooltip ile donatıldı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 15:05] - Blog Yazıları Admin Arayüzü Kontrast, Kanal Filtresi & Kart Tasarımı
- `frontend/src/components/posts/PostFilterBar.tsx`:
  - Sayfa başlığı `#FFF` yerine `var(--text-primary)` yapılarak açık ve koyu temalarda tam okunabilirlik sağlandı.
  - Arama kutusu ve açılır listeler `.form-input` ve `.form-select` sınıflarına bağlanarak rahatsız edici koyu gri ve simsiyah arka planlar kaldırıldı.
  - Arama çubuğunun hemen yanına `Tüm Blog Türleri`, `✍️ BİZCE`, `📖 ANILTILAR`, `📰 GÜNCEL`, `🎬 VLOG` kanal filtre açılır listesi eklendi.
  - Anlık filtrelenen / toplam yazı sayacı eklendi.
- `frontend/src/views/PostsView.tsx`:
  - `channelFilter` state'i tanımlandı, `filteredPosts` algoritmasına kanal filtresi entegre edildi.
  - `PostFilterBar` ve `PostList` bileşenlerine güncel prop'lar aktarıldı.
- `frontend/src/types/index.ts`:
  - `BlogPost` arayüzüne opsiyonel `channel_slug?: string;` eklendi.
- `frontend/src/components/posts/PostList.tsx`:
  - Sıkışık HTML tablo yapısı yerine modern ve duyarlı kart listesi (`glass-card`) inşa edildi.
  - Her kartın başında admin sıra numarası (`#{index + 1}`) rozeti yerleştirildi.
  - Blog başlığı belirgin ve kalın `h2` (`var(--text-primary)`) olarak kartın merkezine oturtuldu.
  - Link yapısı `/blog/{post.slug}` olarak kibar bir alt bağlantı haline getirildi.
  - Kanal rozeti, yayın durumu (Yayında/Taslak), video rozeti, çeviri dilleri (TR/EN/AR), okuma sayısı ve yayın tarihi kart üzerine yerleştirildi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 14:50] - Blog Yazıları D1 Tohumlama, Dinamik API & Responsive Video Oynatıcı
- `MSKLabsDesk/backend/migrations/0006_seed_blog_posts.sql` & `webMSKLabs/migrations/0015_seed_blog_posts.sql`:
  - 5 adet zengin makale D1 veritabanı `blog_posts` tablosuna 3 dilli metinleriyle aktarıldı.
- `MSKLabsDesk/backend/src/routes/cmsPublic.ts`:
  - `/api/v1/posts` uç noktası SELECT sorgusu çok dilli (`title_tr/en/ar`, `summary_tr/en/ar`, `content_tr/en/ar`) alanları içerecek biçimde genişletildi.
- `webMSKLabs/blog/blog.html`:
  - `#readerView` içerisine 16:9 oranlı responsive `#postVideoWrapper` ve iframe oynatıcı entegre edildi.
- `webMSKLabs/blog/blog.js`:
  - `loadRemotePosts()` fonksiyonu eklenerek `/api/v1/posts` ile canlı veritabanı senkronizasyonu sağlandı.
  - `getYouTubeEmbedUrl()` ile YouTube videolarını gizlilik odaklı (youtube-nocookie) embed formatına çeviren parser eklendi.
  - `openPost()` ve `showList()` fonksiyonlarına video iframe yönetimi ve temizliği entegre edildi.
  - VLOG kanalı ve slug yönlendirme uyumlulukları tamamlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 13:25] - Mobil Sandviç (Drawer) Navigasyon Menüsü ve Tüm Modüllere Erişim
- `frontend/src/components/layout/MobileDrawer.tsx`:
  - Masaüstü kenar çubuğundaki (`Sidebar.tsx`) 10 modülün tamamını içeren tam ekran animasyonlu mobil sandviç çekmece bileşeni oluşturuldu.
- `frontend/src/components/layout/Topbar.tsx`:
  - Mobil görünümde (`<768px`) sol başlık yanında görünen `☰` sandviç açma butonu eklendi.
  - Başlıkta modül kimliği yerine Türkçe okunabilir etiketler tanımlandı.
- `frontend/src/components/layout/MobileBottomNav.tsx`:
  - Alt gezinme barına 5. buton olarak tek tıkla çekmeceyi açan `Menü ☰` butonu entegre edildi.
- `frontend/src/components/layout/AppShell.tsx`:
  - Çekmece durumu (`isMobileMenuOpen`) Topbar, MobileBottomNav ve MobileDrawer ile bağlandı.
- `frontend/src/index.css`:
  - `.mobile-hamburger-btn` ve `@keyframes slideRight` animasyon kuralları eklendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 13:20] - VLOG Kanalı (Varsayılan Pasif), Video URL ve Kanal Yönetimi Entegrasyonu
- `AGENTS.md`:
  - 6. Madde eklendi: Nesnel Mühendislik ve Dürüst İstişare İlkesi (Övgü ve Pohpohlama Yasağı).
- `backend/migrations/0005_vlog_and_video_url.sql`:
  - `blog_posts` tablosuna `video_url` alanı eklendi.
  - `blog_channels` tablosuna varsayılan pasif (`is_active = 0`) `ch_vlog` kanalı eklendi.
- `backend/src/routes/cmsPosts.ts`:
  - Yeni yazı ekleme (`POST`) ve güncelleme (`PUT`) sorgularına `video_url` desteği eklendi.
- `backend/src/routes/cmsPublic.ts`:
  - `/api/v1/posts` genel listeleme sorgusuna `p.video_url` dahil edildi.
- `backend/src/routes/cmsChannels.ts`:
  - Kanal güncelleme sorgusu `COALESCE` ile kısmi güncellemelere karşı korumalı hale getirildi.
- `frontend/src/types/index.ts`:
  - `BlogPost` arayüzüne `video_url?: string;`, `BlogChannel` arayüzüne `is_active?: boolean | number;` eklendi.
- `frontend/src/views/ChannelsView.tsx`:
  - Kanal kartlarına anlık Aktif/Pasif değiştirme butonu (`handleToggleActive`) ve `Video` ikonu entegre edildi.
  - Yeni kanal oluşturma modalına ikon seçimi ve başlangıç durumu seçeneği eklendi.
- `frontend/src/components/posts/PostEditorModal.tsx`:
  - Form alanlarına Kapak Görseli, Video / YouTube URL ve Yayın Durumu eklendi.
  - TR, EN, AR sekmelerine Kısa Özet/SEO açıklaması metin kutuları eklendi.
- `frontend/src/views/PostsView.tsx`:
  - Form state'i ve editör açılışları `video_url` ile bağlandı.
- `frontend/src/components/posts/PostList.tsx`:
  - Video bağlantısına sahip blog gönderileri için başlık yanına `🎥 Video` rozeti eklendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 11:45] - Gelecek Vizyonu, Ürünleştirme ve Büyüme Stratejisi Dokümantasyonu
- `GELECEK_VIZYONU_VE_STRATEJI.md`:
  - Yüzsüz (Faceless) video/vlog modeli ("Kodsuz Mimarlık & Dijital Akıl"), sıfır maliyetli huni mimarisi ve gelir modelleri detaylandırıldı.
  - Prototip Çekirdek (White-Label Boilerplate) ürünleştirme, tek dosyadan markalama (`site.config.json`), demo veri seti (`seed_demo.sql`) ve modül aç/kapa (Feature Flags) mimarisi modellendi.
  - İleriki aşama için Sadık Müşteri Yapılı E-Ticaret Platformu vizyonu kaydedildi.
- `DECISIONS.md`:
  - 5. Karar olarak Gelecek Vizyonu ve Stratejik Planlar dokümana bağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 10:25] - E-Posta Doğrulama (DNS MX Kontrolü), Uyarı Balonu ve Cevap Kilitleme
- `backend/migrations/0004_ticket_email_validation.sql`:
  - `messages` tablosuna `email_status` kolonu eklendi.
- `backend/src/utils/emailValidation.ts`:
  - Cloudflare DoH `1.1.1.1` üzerinden anlık MX kayıt denetimi ve disposable domain filtresi oluşturuldu.
- `backend/src/routes/support.ts`:
  - Destek talebi gönderilirken e-posta geçerliliği denetlendi; geçersizse `email_status = 'invalid'` olarak kaydedilip onay e-postası gereksiz gönderilmedi ve yanıtta `email_valid: false` döndürüldü.
- `backend/src/routes/adminTickets.ts`:
  - Geçersiz veya bounce olmuş e-posta adreslerine yanıt gönderimi backend düzeyinde 400 ile engellendi.
- `frontend/src/types/index.ts`:
  - `Ticket` tipine `email_status` alanı eklendi.
- `frontend/src/components/TicketDetailModal.tsx`:
  - E-posta adresinin yanında `⚠️ E-Posta Doğrulanamadı (Geçersiz)` rozeti eklendi.
  - E-posta geçersiz olduğunda cevap kutusu kapatılarak bilgilendirme notu gösterildi.
- `frontend/src/views/TicketsView.tsx`:
  - Liste kartlarında e-posta yanına geçersiz rozeti eklendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 09:50] - Varsayılan "Yeni" Talep Filtresi ve Modalın Tekrar Açılması Hatasının Giderilmesi
- `frontend/src/views/TicketsView.tsx`:
  - `statusFilter` varsayılan değeri `'new'` yapıldı.
  - Açılır listede `🆕 Yeni` seçeneği en üste taşındı.
  - `<TicketDetailModal>` bileşenine `onStatusChangeSuccess={onRefresh}` prop'u sağlandı.
- `frontend/src/components/TicketDetailModal.tsx`:
  - `onStatusChangeSuccess` callback'i tanımlandı.
  - Durum güncellemelerinde (`handleStatusChange`), asenkron detay çağrısı yapan `onRefresh` yerine ana tabloyu yenileyen `onStatusChangeSuccess` tetiklenerek kapanan modalın tekrar açılmasına yol açan yarış durumu giderildi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [14.10.2026 - 09:35] - Destek Paneli Durum Butonlarının İyileştirilmesi, Modal Kapanma ve Kupon Modülünün Kaldırılması
- `frontend/src/components/TicketDetailModal.tsx`:
  - "Okundu İşaretle" -> "Okundu", "Çözüldü İşaretle" -> "Çözüldü", "Reddet" -> "Reddet" olarak sadeleştirildi.
  - Durum güncellendiğinde `onClose()` çağrılarak okuma panelinin doğrudan kapanması sağlandı.
  - "Kupon Tanımla" butonu ve `Gift` ikonu kaldırıldı.
- `frontend/src/views/TicketsView.tsx`:
  - `onOpenCoupon` arayüz prop'ları ve modal aktarımı temizlendi.
- `frontend/src/App.tsx`:
  - `CouponModal` bileşeni, durumu ve açılış yöneticisi kaldırıldı.
- `frontend/src/context/AuthContext.tsx`:
  - `login()` ve `logout()` fonksiyonlarına senkron `localStorage` kaydı eklendi (oturum yarış durumu giderildi).
- `frontend/src/views/CommentsView.tsx` & `CommentDetailModal.tsx` & `types/index.ts`:
  - `unverified` (✉️ E-Posta Onayı Bekleyenler) filtresi ve rozeti eklendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 16:55] - Çift Aşamalı E-Posta Doğrulaması & Robot Koruması (Matematik Testi + Bal Küpü)
- `backend/migrations/0003_comment_verification.sql`:
  - `comments` tablosuna `verification_token` ve `verified_at` kolonları eklendi.
- `backend/src/routes/comments.ts`:
  - Yorum oluşturulduğunda `status = 'unverified'` olarak kaydedilmesi sağlandı.
  - E-posta doğrulama linki oluşturularak onay bağlantısı iletildi.
  - `handleVerifyComment` uç noktası ile onaylanan yorumların `pending` statüsüne geçişi, iptal edilenlerin `cancelled` olması ve kullanıcıya şık HTML bilgilendirme ekranı sunulması sağlandı.
  - Bal küpü (honeypot) ve dinamik matematik doğrulaması entegre edildi.
- `backend/src/routes/support.ts`:
  - Destek talepleri için bal küpü ve matematik doğrulaması eklendi.
- `backend/src/index.ts`:
  - `GET /api/comments/verify` rotası bağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 16:25] - Onaylanan/Reddedilen Yorum Listeleme Hatasının Giderilmesi
- `backend/src/routes/adminComments.ts`:
  - `handleAdminGetComments` fonksiyonundaki varsayılan `status = 'pending'` kısıtlaması kaldırıldı; parametresiz veya `status=all` durumunda tüm yorumların getirilmesi sağlandı.
- `frontend/src/views/CommentsView.tsx`:
  - Yorum listesi boş olduğunda gösterilen genel `Yükleniyor...` metni yerine filtre durumuna duyarlı bilgilendirme kartı eklendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 16:18] - Durum Filtrelerinin Başlık Yanına Açılır Liste Yapılması & Blog Konu Başlığı Çözümlemesi
- `frontend/src/utils/blogMeta.ts`:
  - `bizce-4`, `guncel-5` vb. sistem id/slug'ları yerine gerçek blog başlıklarını (`BİZCE / Neden Ücretsiz?`, `GÜNCEL / Filistin - Konyaspor Maçı` vb.) çözümleyen merkezi yardımcı modül oluşturuldu (44 satır).
- `frontend/src/views/CommentsView.tsx`:
  - Yatay buton sekmeleri (2. satır) kaldırılarak başlık ve sayaç rozetinin hemen sağına açılır liste (`<select>`) yerleştirildi.
- `frontend/src/views/TicketsView.tsx`:
  - Durum filtresi 2. satırdan 1. satıra, başlığın sağına ve kategori filtresinin yanına taşındı. 2. satır tam genişlikli hızlı arama alanına tahsis edildi.
- `frontend/src/components/CommentDetailModal.tsx`:
  - `blogMeta.ts` modülüne bağlanarak dosya boyutu 160 satıra düşürüldü.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 16:05] - Yorum İncele Butonu, Çift Tıklama Detay Modalı ve Sadeleştirilmiş Butonlar
- `frontend/src/components/CommentDetailModal.tsx`:
  - Yorum detayını, yazar bilgilerini, onay/ret aksiyonlarını ve metin boyutlandırma araçlarını içeren yeni modüler modal bileşeni oluşturuldu (178 satır).
- `frontend/src/views/CommentsView.tsx`:
  - Kartlara hem mobilde hem masaüstünde görünen `Eye` ikonlu "İncele" butonu eklendi.
  - Masaüstünde karta çift tıklama (`onDoubleClick`) ile inceleme modalının açılması bağlandı.
  - "Yorumu Onayla" -> "Onayla" ve "Spam/Reddet" -> "Reddet" olarak kısaltıldı; buton metin ve ikonları belirgin siyah (`#000000`, `fontWeight: 700`) yapıldı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 15:55] - Blog Yorum Kartlarında Tür (Bizce/Güncel/Anıtlar) ve Yazı Konusu Rozeti
- `types/index.ts`:
  - `CommentItem` arayüzüne `post_type` ve `post_slug` alanları eklendi.
- `CommentsView.tsx`:
  - Kartın en üst satırına yorum kodu ve durum rozetinin hemen sağına `📰 BİZCE / Blog Konusu..` (veya `GÜNCEL / ...`, `ANILTILAR / ...`) formatında blog türü ve konusu rozeti eklendi.
  - Türler `getBlogTypeLabel` ve konular `formatBlogSlug` ile formatlandı; dar ekranlarda `maxWidth: 280px` ve ellipsis ile taşması önlendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 15:48] - Blog Yorum Kartlarının Destek Kartları Formatına Dönüştürülmesi
- `CommentsView.tsx`:
  - Kart dolguları ve yapıları `glass-card glass-card-hover` altında `padding: 4px 14px`, `borderRadius: 8px` olarak destek kartları standardına dönüştürüldü.
  - 1. Satır: Yorum Kodu (`#CMT-...`), Durum Rozeti (`⏳ Bekliyor` / `✅ Onaylandı` / `❌ Reddedildi`) ve Blog Yazısı Rozeti (`📰 {post_id}`) sol tarafa; formatlanmış Tarih (`Clock` ikonu) sağ tarafa yerleştirildi.
  - 2. Satır: Yazar Adı & E-postası (Sol), 2 satırlık masaüstü yorum önizlemesi (Orta) ve kompakt Onayla/Reddet aksiyon butonları (Sağ) kilitlendi.
  - 3. Satır: Mobilde kart altına tam genişlikte (`width: 100%`) 2 satırla sınırlandırılmış (`max-height: 2.8em`, `-webkit-line-clamp: 2`) önizleme balonu eklendi.
  - Rozetlerde koyu temada beyaz, açık temada siyah metin sunan `.ticket-badge` sınıfı kullanıldı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 15:35] - Mobilde 2 Satır Mesaj Kısıtlamasının Düzeltilmesi
- `index.css`:
  - `.visible-mobile` sınıfının `display: block !important` ile line-clamp'in `-webkit-box` özelliğini ezmesi engellendi.
  - `.ticket-message-preview.visible-mobile { display: -webkit-box !important; }` tanımlandı.
  - `.ticket-message-preview` sınıfına `max-height: 2.8em` ve `line-height: 1.35` eklenerek tam 2 satır tavanı getirildi.
- `TicketsView.tsx`:
  - Mobil önizleme kutusuna inline `maxHeight: '2.8em'`, `lineHeight: 1.35`, `WebkitLineClamp: 2`, `WebkitBoxOrient: 'vertical'` eklenerek uzun mesajların kesinlikle 2 satırda kesilmesi sağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 15:25] - Koyu Temada Rozet Yazılarının Beyaz Yapılması & Mobilde 2 Satır Mesaj Önizlemesi
- `index.css`:
  - `.badge` ve tüm durum/kategori rozetlerinde koyu temadaki metin rengi beyaz (`#FFFFFF`) yapıldı.
  - Açık mod için `[data-theme="light"]` altında siyah renk (`#000000 !important`) korundu.
  - `.ticket-message-preview` sınıfı oluşturularak her iki tema için dinamik renkler bağlandı.
  - `@media (max-width: 767px)` için `.visible-mobile` kuralı eklendi; masaüstünde gizlenip mobilde kart altında görünmesi sağlandı.
- `TicketsView.tsx`:
  - `getCategoryBadge` içindeki ve bilet kartı rozetlerindeki inline `#000000` renkleri kaldırılarak `.ticket-badge` sınıfına geçirildi.
  - Bilet kartının altına mobil ekranlar için tam genişlikte (`width: 100%`) 2 satırlık açıklama önizleme kutusu (`.visible-mobile .ticket-message-preview`) eklendi.
- `TicketDetailModal.tsx`:
  - Kategori rozetlerindeki sert `#000000` rengi kaldırılarak `.ticket-badge` sınıfı uygulandı; koyu temada beyaz, açık temada siyah görünüm sağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 15:10] - Destek Kartlarında Tarih Üst Satıra, İncele Butonu Alt Satıra & Başlık Sarma Düzeni
- `TicketsView.tsx`:
  - Tarih ve İncele butonu iki ayrı satıra bölündü:
    - 1. Satır: Bilet No + Durum Rozeti + Kategori Rozeti (Sol) & Tarih (Sağda kilitli).
    - 2. Satır: Konu & Gönderen (Sol) + Masaüstü mesaj önizleme (Orta) + İncele butonu (Sağda kilitli).
  - Konu başlığı (`ticket.subject`) için `-webkit-line-clamp: 2` ve `word-break: break-word` uygulanarak mobilde uzun başlıklarda ikinci satıra temiz taşması sağlandı; butonun ve tarihin konumu sabitlendi.
- `index.css`:
  - `.ticket-subject-col` mobil kuralı `flex: 1 1 auto !important; width: auto !important; min-width: 0 !important;` olarak güncellendi; İncele butonuyla aynı satırda yan yana uyum sağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 15:02] - Mobilde Bilet Açıklamasını Gizleme & Çift Tıklama ile Detay Açma
- `TicketsView.tsx`:
  - Kart üzerindeki açıklama önizlemesi (`💬 ...`) `.hidden-mobile` sınıfına bağlandı; mobilde (<768px) gizlenerek kartın dikeyde sıkışması ve taşması engellendi, yalnızca başlık ve gönderen sunuldu.
  - Kart konteynerine `onDoubleClick={() => handleOpenDetail(ticket.id)}` eklendi; hem mobilde hem masaüstünde karta çift tıklanarak mesaj detay modalının açılması sağlandı.
- `index.css`:
  - `.ticket-subject-col` sınıfı tanımlandı: masaüstünde 270px sol sabit hizayı korurken, mobilde açıklama gizlendiğinde kart genişliğine (`100%`) yayılarak mükemmel okunabilirlik sunuldu.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 14:55] - Mobil Yatay Taşma & Kesilme Düzenlemeleri ve Blog Yorum Hatası Çözümü
- `backend/src/routes/comments.ts` & `backend/src/index.ts`:
  - Hem `/api/comments` hem `/api/v1/comments` uç noktaları GET ve POST metodlarıyla tam uyumlu hale getirildi.
  - Yorum alanları (`post_slug`/`postSlug`, `post_type`/`postType`, `author_name`/`authorName`, `author_email`/`authorEmail`, `content`/`comment_text`) hem snake_case hem camelCase desteğiyle esnetildi.
- `webMSKLabs/blog/comments.js` & `webMSKLabs/vite.config.ts`:
  - Yorum gönderme fonksiyonu `SITE_CONFIG.apiUrl` üzerinden bağlandı; yerel ortamda port 8787'ye, canlıda Worker API'ye kesintisiz erişim sağlandı.
  - Vite dev sunucusuna `/api` proxy yönlendirmesi eklendi.
- `DashboardView.tsx` & `index.css`:
  - `minmax(320px, 1fr)` ve `minmax(240px, 1fr)` inline ızgara değerleri yerine responsive `.dashboard-metrics-grid` ve `.dashboard-panels-grid` sınıfları tanımlandı.
  - Mobilde paneller 1 sütuna çekildi, `minWidth: 0`, `overflow: hidden`, `wordBreak: break-word` ile panellerin sağdan kesilmesi tamamen giderildi.
- `TicketsView.tsx`:
  - Bilet kartının üst satırına `flexWrap: 'wrap'`, `rowGap: '4px'`, `marginLeft: 'auto'` eklenerek dar ekranlarda Tarih + İncele butonunun ekran dışına taşması önlendi.
  - Kart içerik satırında sol sütun `width: '270px', maxWidth: '100%', flexShrink: 0` olarak sabitlendi; ortadaki açıklama (mesaj önizleme) kutusu tüm kartlarda soldan aynı dikey hizaya kilitlendi, sağdaki alan `flex: 1, minWidth: 0` ile esnetildi.
  - Arama, durum filtresi ve AI analiz butonları mobil ekran genişliklerine uyarlandı.
- `Topbar.tsx` & `AppShell.tsx`:
  - Arama butonu metni ve kullanıcı adı mobilde `.hidden-mobile` ile gizlendi.
  - Sayfa dolgusu CSS üzerinden desktop `20px`, mobil `10px` yan ve `76px` alt dolgu olarak düzenlendi.
- `SubscribersView.tsx` & `CommentsView.tsx`:
  - Tablo ve kartlara yatay kaydırma (`.table-responsive`) ve `flexWrap: 'wrap'` korumaları eklendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [13.10.2026 - 12:05] - Destek Kartları 2 Satırlı Düzen, Yazı Boyutu Kontrolleri ve Renk Ergonomisi
- `TicketDetailModal.tsx` & `index.css`:
  - Açık modda (`[data-theme="light"]`) gelen mesaj kutusu açık gri zemin (`#F1F5F9`) ve net siyah metin (`#000000`) yapılarak okunabilirlik sağlandı; koyu mod orijinal haliyle korundu.
  - Gelen mesaj başlığının hemen 30px sağına kibar `ZoomOut`, `RotateCcw` ve `ZoomIn` butonları konularak mesaj metninin boyutu dinamik yönetilebilir hale getirildi.
  - Gönderen adı ve yanıt geçmişi yazıları tema duyarlı hale getirildi.
- `TicketsView.tsx` & `index.css`:
  - Mesaj kartlarındaki tüm durum, kategori ve okunma rozeti metinleri siyah (`#000000`, `fontWeight: 700`) yapıldı.
  - Kartlarda yan yana iki kez "Yeni" yazması karmaşası `getUnifiedStatusBadge` ile giderildi; (`🔔 Yeni`, `👁️ Açıldı`, `İşlemde`, `Çözüldü`, `Reddedildi`) tek bir rozet altında birleştirildi.
  - Bilet numarası dar monospace fonta ve 84px sabit genişliğe alındı; `nowrap` ile tek satıra kilitlendi.
  - Tarih ve İncele butonları kartın üst başlık satırının sağına kilitlendi. Sayfa daraltıldığında alt satıra düşmesi önlendi; kart dikeyde ~50px ultra-kompakt 2 temiz satıra ayrıldı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 16:50] - Destek Talepleri Kategori Açılır Listesi (Dropdown) & Başlık Hizalaması
- `TicketsView.tsx`:
  - Mobilde yatayda kayan ve taşan 6 adet konu filtresi butonu yerine açılır liste (`<select>`) kurgulandı.
  - Listenin en üstünde varsayılan olarak `📋 Tüm Konular (${tickets.length})` seçeneği yer aldı; altında `🐛 Hata Bildirimleri`, `✨ Özellik Talepleri`, `❤️ Teşekkür / Övgü`, `💡 Yeni Fikirler`, `✉️ E-Postalar` kendi sayaçlarıyla dinamik olarak sunuldu.
  - Açılır liste doğrudan **Destek Talepleri** başlığı ve talep sayacı rozetinin yanına yerleştirilerek üst panel 3 satırdan 2 satıra indirildi.
  - İkinci satır sadece arama kutusu ve durum açılır listesine tahsis edilerek ferah ve dikeyde minimal bir yapı elde edildi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 16:34] - Destek Talepleri ve Blog Yorumları Sayfa İçi Anlık Yenileme (Refresh) Butonu
- `TicketsView.tsx`: Sağ üst kontrol alanına `🔄 Yenile` butonu eklendi. Tüm tarayıcı sayfasını yeniden yüklemeden (`SPA`), yalnızca mesaj listesini API üzerinden anlık sorgular. Tıklandığında dönen ikon animasyonu (`.spin`) ile görsel geri bildirim sunar.
- `CommentsView.tsx`: Destek paneline uyumlu modern, sticky ve ultra-kompakt başlık yapısına geçirildi; sağ üst köşeye aynı sayfa içi `🔄 Yenile` butonu eklendi.
- `index.css`: Buton ikonunun dönmesi için `@keyframes spin` ve `.spin` animasyon sınıfı tanımlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 16:28] - Destek Kontrol Paneli Ultra-Kompakt Dönüşümü, Topbar İnceltme ve Sticky Sabit Başlık
- `Topbar.tsx`: En üstteki yönetici çubuğu `padding: 5px 20px`, `minHeight: 41px` ve `position: sticky; top: 0; zIndex: 30;` ile zarif ve ince bir şerit haline getirildi; butonlar ~28px yüksekliğe çekildi.
- `TicketsView.tsx`:
  - Destek & Talepler başlık, AI butonu, konu etiketleri, arama kutusu ve durum açılır listesi 3 sıkıştırılmış satırda birleştirilerek dikey boşluklar (padding/margin) 1-2px seviyesine indirildi.
  - Kontrol paneli `position: sticky; top: 41px; zIndex: 20;` ile Topbar'ın altına yapıştırıldı; arka planına blur ve gölge verildi.
  - Kullanıcı yüzlerce bilet arasında aşağı doğru kaydırma yaptıkça bilet kartlarının bu sabit başlığın altından yukarıya doğru akması sağlandı.
- `AppShell.tsx`: Sayfa içeriği üst boşluğu Topbar'a kusursuz yapışması için `padding: 10px 20px 24px 20px` olarak düzenlendi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 16:25] - Bilet Yanıtı Açılır/Kapanır Yapısı, Çok Dilli Anlık Türkçe Çeviri ve Bilet Kartı Yükseklik Kilidi
- `TicketsView.tsx`: Kartın alt-ortasındaki mavi AI açıklama kutucuğu tamamen kaldırıldı, kart eskisi gibi tertemiz hale getirildi. Kullanıcı mesajı önizlemesi `WebkitLineClamp: 4`, `lineHeight: 1.35` ve `maxHeight: 74px` olarak ayarlandı; kart dikeyde kesinlikle büyümeden sabit yükseklikte 4 satır metin gösterecek şekilde kilitlendi.
- `TicketDetailModal.tsx`:
  - Yanıt gönderildiğinde formun boş açık kalarak ardışık mail gönderme yanılgısı yaratması engellendi. Yanıt iletildiğinde yeşil başarı bildirimi (`✅ Bu talebe yanıt başarıyla iletildi`) gösterilerek form otomatik daraltıldı; ihtiyaç halinde açılabilmesi için `✉️ Ek Yanıt / Takip Mesajı Yaz` butonu eklendi.
  - Yabancı dildeki (İngilizce/Arapça vb.) bilet içerikleri için sağ üst köşeye tek tıkla çalışan `🌐 Türkçe'ye Çevir` / `↩️ Orijinal Metin` geçiş butonu eklendi. Modal ve kart yapısı/şekli bozulmadan hem başlık hem mesaj gövdesi doğal Türkçe'ye çevrilebilir hale getirildi.
- `backend/src/utils/ai.ts` & `backend/src/routes/adminTickets.ts`: `POST /api/admin/tickets/:id/translate` endpoint'i yazıldı. Canlı ortamda Gemini 1.5 Flash ile, yerel geliştirme ortamında akıllı kural motoruyla (Zero-Cost ve API anahtarsız) kesintisiz çeviri sağlandı.
- `backend/src/utils/email.ts`: Yerel geliştirme ortamında e-posta kotası tüketmemek ve spam önlemek için çalışan simülasyon modu doğrulandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 11:39] - Admin Arayüzü İlk Aşamadan Kontrollü Düzeltmeye Başlıyoruz
- `admin_icerigi.md`: 1. Aşama (Ana Gösterge Paneli / Dashboard) test kutuları işlemde (`[-]`) olarak işaretlendi.
- Admin arayüzünün ilk aşamadan (Özet Ekranı) başlayarak adım adım ve kontrollü olarak denetlenmesi ve doğal Türkçe ifadelere dönüştürülmesi süreci başlatıldı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 11:25] - Özet Ekranı ve Destek Talepleri Doğal Türkçe Arayüz Dönüşümü
- `createMergedDictionary` ve `I18nContext.tsx`: Sözlük birleştirmede namespace nesnelerini string ile ezen çakışma giderildi; dot-notation araması önceliklendirilerek ham kod anahtarlarının ekrana düşmesi engellendi.
- `DashboardView.tsx`: Ham anahtarlar yerine "Genel Bakış & Hızlı İstatistikler", "Bekleyen Destek Talepleri", "Kayıtlı E-Bülten Aboneleri" gibi net Türkçe başlıklar bağlandı. Bilet kartlarındaki statü rozetleri Türkçe'ye dönüştürüldü.
- `TicketsView.tsx` & `TicketDetailModal.tsx`: Filtre dropdown'u ve bilet detay penceresi "Tüm Talepler", "Yeni / İncelenmeyi Bekleyen", "İşlemde / İnceleniyor", "Çözüldü / Yanıtlandı", "Kapatıldı / Reddedildi" ifadelerine dönüştürüldü.
- `translations.ts` Modülerleştirme: Dosya `types.ts`, `locales/tr.ts`, `locales/en.ts`, `locales/ar.ts` olarak 4 modüler parçaya bölündü; satır sayısı 645'ten dosya başına ~140 satıra indirildi (450 satır kuralı).
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 11:08] - Sol Menü Yönetici Kutusu & Responsive Mobil Menü İyileştirmesi
- `MobileBottomNav.tsx` ve `index.css`: Mobil alt menünün masaüstü ekranda gereksiz yere sol panelin altını kapatması sorunu giderildi; masaüstü ekranda (`>= 768px`) çubuk gizlendi (`display: none !important`), mobil telefon boyutunda (`< 768px`) devreye girecek şekilde yapılandırıldı.
- `Sidebar.tsx`: Sol menünün en altındaki Yönetici kutusuna (`User Footer`) `marginTop: 'auto'` ve `marginBottom: '6px'` eklenerek 24px alt boşlukla kusursuz görünüm sağlandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 10:55] - Açık/Koyu Tema Geçişi & Admin Paneli Türkçe Modu (Dil Seçici Pasif)
- **Tema Entegrasyonu (`ThemeContext.tsx`):** Kullanıcının web arayüzünde olduğu gibi koyu/açık temayı anlık değiştirebilmesi için `user_theme` (localStorage) senkronlu tema yönetim sistemi kodlandı.
- **CSS Tokenları & Arayüz Desteği (`tokens.css`, `index.css`):** Aydınlık mod için `[data-theme="light"]` değişkenleri, kart, modal ve form girdi stilleri tanımlandı.
- **Güneş/Ay İkon Butonları:** `Topbar.tsx` (bildirimlerin yanında), `Sidebar.tsx` (kullanıcı kutusunda), `LoginView.tsx` (sağ üst köşede) ve `SettingsView.tsx` ekranlarına dinamik `Sun`/`Moon` ikonu eklendi.
- **Admin Paneli Türkçe Yapılandırması:** Dil altyapısı (TR/EN/AR sözlükleri ve public web CMS çeviri yetenekleri) silinmeden korunarak, admin paneli arayüz dili 'tr' olarak sabitlendi ve sol menüdeki dil seçici buton grubu görünmez/pasif (`display: 'none'`) hale getirildi.
- **Kural Güncellemesi:** `AGENTS.md` içerisine Dil ve Arayüz Kuralı (Madde 5) kaydedildi.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 10:32] - Yönetici Kullanım Haritası (`admin_icerigi.md`) Test Kontrol Kutuları & Yeni Modüller
- `admin_icerigi.md` dokümanına gelen e-posta destek köprüsü ve kamusal blog yorum arayüzü fonksiyonları eklendi.
- Görsel test sürecinde adım adım takip edilmek üzere tüm modül ve alt fonksiyonlara durum kutucukları (`[ ]`, `[-]`, `[x]`) entegre edildi.
- `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 10:25] - INT-COM-001 Blog Yorum Arayüzü & COM-INBOUND-001 Email Destek Köprüsü Tamamlandı
- `INT-COM-001`: `webMSKLabs/blog/blog.html` içerisine duyarlı yorum formu ve onaylı yorum akışı (#commentsSection) entegre edildi. `blog/comments.js` modülü kodlandı; TR/EN/AR localization, honeypot anti-bot koruması, API köprüsü (`POST/GET /api/v1/comments`) ve XSS güvenliği sağlandı (`tests/int_com001.test.ts` 5/5 PASS).
- `COM-INBOUND-001`: Cloudflare Email Routing gelen e-posta destek bileti köprüsü (`destek@msklabs.org`) Workers `email(message, env, ctx)` handler ve `emailInboundService.ts` servisiyle tamamlandı. D1 `messages` tablosuna `category = 'email'` ile kaydedilmesi sağlandı. Admin paneli `TicketsView.tsx` ve `TicketDetailModal.tsx` üzerinde ✉️ E-Posta rozeti eklendi (`tests/com_inbound001.test.ts` 7/7 PASS).
- 61 test dosyası, 604 Vitest testi %100 PASS; 88 kaynak dosyada 450 satır sınırı ve $0 maliyet ilkesi korundu.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu.

## [12.10.2026 - 09:54] - Yönetici Kullanım & Fonksiyon Haritası (`admin_icerigi.md`) Dokümantasyonu
- Yazılım/kodlama terimlerinden arındırılmış, son kullanıcı yöneticisinin gözünden panel ekranlarını ve yapılabilecek tüm ayarları detaylandıran `admin_icerigi.md` oluşturuldu.
- Destek Biletleri (AI analizi, kupon tanımlama), Blog & TipTap Editör, Mobil/Web Uygulama Kataloğu (sürüm ve mağaza linkleri), AdSense Reklam Yönetimi (boyut, yapışkanlık, margin), Yorum Moderasyonu, Sesli Makale (TTS) ve Sistem Ayarları kapsamlı şekilde belgelendi.
- `DevAdmin` dalında çalışıldı ve `main` korundu.

## [09.10.2026 - 16:06] - Bölüm 22 (Coverage Check Summary) Güncellemesi & Tamamlama Commit/Push
- `tasks.md` içerisindeki **22. COVERAGE CHECK SUMMARY** altında listelenen 22 kritik mimari ve operasyonel denetim alanının tamamı `[*]` durumuna güncellendi.
- `MSKLabsDesk` deposundaki değişiklikler `DevAdmin` dalına commit edilerek `origin/DevAdmin` üzerine push yapıldı.

## [09.10.2026 - 16:00] - Bölüm 20 (Post-Launch Operations & Maintenance) Derin Denetim ve Proje Denetimi Kapanışı 🎉
- `OPS-001` - `OPS-003` kapsayan 7 boyutlu Production Monitoring & Health Review süreci (`API-008`, `OBS-002`, `OBS-003`, `PERF-001`, `PRIV-001`), 7 adımlı kontrollü Bağımlılık & Güvenlik Güncelleme Yaşam Döngüsü (`package.json`, Cloudflare Workers / Gemini SDK, `REL-HOTFIX-001` acil hotfix entegrasyonu), 8 adımlı Periyodik Disaster Recovery Restore Tatbikatı (`DR-001`, `DR-002`, izole test veritabanı ilkesi, RPO/RTO ölçümü) ve $0/Ay Cost Guard ilkesine uyum derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 20 ve tüm projenin (Bölüm 1 - Bölüm 20) görev kutucukları `[*]` durumuna başarıyla güncellendi.
- `tests/test_section20.test.ts` (4/4 PASS) ve Vitest test suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- 87 kaynak dosya 450 satır kuralı (`AGENTS.md`) yönünden %100 uyumlu doğrulandı.
- Yalnızca `DevAdmin` dalında çalışıldı, `main` korundu ve `git push` atılmadı.

## [09.10.2026 - 15:57] - Bölüm 19 (Production Readiness & Go-Live Checklist) Derin Denetim ve Doğrulama
- `GO-001` kapsayan 16 ana kontrol grubuna dayalı Go-Live doğrulama kapısı (`scripts/go_live_evaluator.ts`), ölçülebilir `GO`, `CONDITIONAL GO` ve `NO-GO` karar mekanizmaları, 9 tetikleyici NO-GO riski (secret sızıntısı, auth/RBAC zafiyeti, DB bozulması, DR tatbikat hatası `DR-002`, health check çökmesi `API-008`, 10 katmanlı verification başarısızlığı `REL-DEP-001`, private veri sızması, stale ses ve CI/CD başarısızlığı `TEST-003`), sürüm kayıt şablonu, `OBS-002` audit log entegrasyonu ve $0/Ay Cost Guard ilkesine tam uyum derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 19 kutucukları `[*]` durumuna güncellendi.
- `tests/test_section19.test.ts` (6/6 PASS) ve Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.

## [09.10.2026 - 15:52] - Bölüm 18 (webMSKLabs Integration) Derin Denetim ve Doğrulama
- `INT-001` - `INT-TTS-001` kapsayan entegrasyon dokümantasyon rehberleri (`webMSKLabs_cms_integration.md`, `webMSKLabs_integration_guide.md`), Tek Kaynak Kaydı (Source of Truth) matrisi, Public API (`/api/v1/posts`) vs Admin API (`/api/v1/admin/*`) güvenlik ve yetki sınırları, webMSKLabs salt-okunur (read-only discovery) incelemesi, 7 alanlı Uyumluluk Matrisi (Compatibility Matrix), Tahrip Etmeme Kuralı (Non-destructive Rule), Integration Gate kısıtları, webMSKLabs tarafındaki 7/7 faz 39/39 adım TTS MP3 motor uygulaması (`tasks_tts_mp3_engine.md`), revizyon uyumluluk kuralı (`articleVersion > audioVersion` → `STALE` gizleme), HTTP 206 Partial Content Range Request ve TR/EN/AR dil eşleşmesi derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 18 kutucukları `[*]` durumuna güncellendi.
- `tests/test_section18.test.ts` (6/6 PASS) ve Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.

## [09.10.2026 - 15:48] - Bölüm 17 (Privacy, Data Governance & Compliance) Derin Denetim ve Doğrulama
- `PRIV-001` kapsayan `backend/src/utils/privacy.ts` veri gizliliği ve uyum modülü, 9 kategorili Veri Envanteri & Sınıflandırma Matrisi (Kimlik, Destek Biletleri, Yorumlar, Newsletter, IP Metadata, Audit Logları, AI/TTS Metadata, Medya/R2 Varlıkları, DR Yedekleri), PII/Secret Maskeleme (parola, JWT, API Key loglara ve AI prompt'larına yazılmama garantisi), Soft/Hard Delete vs Anonimleştirme (`ANONYMOUS_USER`, `anon_hash@deleted`), Legal Hold (`INC-001`) muafiyeti, Newsletter Unsubscribe (`COM-001`) `OPT_OUT` workflow'u, DR veri saklama ömrü (`DR-001`/`DR-002`) ile canlı silme ayrımı, KVKK (TR) vs GDPR (AB) kapsam ayrımı ve $0/Ay Cost Guard kuralı derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 17 kutucukları `[*]` durumuna güncellendi.
- `tests/test_section17.test.ts` (6/6 PASS) ve Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.

## [09.10.2026 - 15:42] - Bölüm 16 (Release, Environment & Deployment Management) Derin Denetim ve Doğrulama
- `REL-ENV-001` - `REL-HOTFIX-001` kapsayan Dev, Staging ve Production ortam ayrımları (`.dev.vars`, `d1_desk_staging`, `r2_desk_staging`), Wrong-Env Guard, Public/Env Config ve Secret sınırları, 10 katmanlı Deployment Verification (`scripts/verify_deployment.ts`), Cloudflare Worker rollbacks (`scripts/rollback_helper.ts`), DB migration forward-fix ve acil hotfix prosedürü derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 16 kutucukları `[*]` durumuna güncellendi.
- `tests/test_section16.test.ts` (8/8 PASS) ve Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `TEST-001` - `TEST-003` kapsayan Google Sheets ve Apps kataloğu veri aktarım betikleri (`import_google_sheets.ts`, `import_apps_catalog.ts`), `--dry-run` bayrağı, `UPSERT` idempotency kontrolleri, Vitest unit test altyapısı (`tests/test_section15.test.ts`), mock/stub izolasyonu (canlı secret ve canlı veritabanı yasağı), GitHub Actions CI/CD hattı (`.github/workflows/ci.yml`), 5 adımlı kalite kapıları (1. Typecheck `tsc`, 2. Line Limit `check_line_limit.ts`, 3. i18n Keys `check_i18n_keys.ts`, 4. Vitest `vitest run`, 5. Build `npm run build`) ve $0 maliyet ilkesine uyum derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 15 kutucukları `[*]` durumuna güncellendi.
- `tests/test_section15.test.ts` (5/5 PASS) ve Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `DR-001` ve `DR-002` kapsayan haftalık otomatik D1 yedekleme otomasyonu (`.github/workflows/d1_backup.yml`), `d1_backup_helper.ts` (SHA-256 checksum & 0-byte bütünlük denetimi), R2 private storage saklama güvenliği, `d1_restore_helper.ts` izole test ortamına geri yükleme tatbikatı (`tests/dr_section14.test.ts`), RPO/RTO ölçüm prosedürleri ve `OBS-002`/`COM-001` alarm entegrasyonu derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 14 kutucukları `[*]` durumuna güncellendi.
- `tests/dr_section14.test.ts` (5/5 PASS) ve Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `PERF-001` ve `PERF-002` kapsayan Cloudflare Edge Cache optimizasyonu (`public` vs `no-store, private` sınırları), ETag / HTTP 304 conditional request'ler (`CMS-005`), D1 SQLite bileşik indeksleri (`idx_messages_ticket_id_created`, `idx_tickets_status_updated`), cursor pagination (`WHERE created_at < ? AND id < ?`), payload projeksiyonu (`SELECT *` yasağı), non-blocking background queue izolasyonu (`COM-003`) ve aylık 50k+ mesaj kapasite benchmark'ı (100 örneklem: p95 < 150ms) derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 13 kutucukları `[*]` durumuna güncellendi.
- `tests/perf_section13.test.ts` (7/7 PASS) ve Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `INC-001` kapsayan 7 adımlı Incident Response yaşam döngüsü (`Detect` → `Triage` → `Contain` → `Eradicate` → `Recover` → `Verify` → `Post-Incident Review`), severity seviyeleri (Critical, High, Medium, Low), Secret Rotation prosedürü (`Revoke` → `Replace` → `Deploy` → `Verify` → `Invalidate`), acil durum oturum/erişim iptali (Session & Access Revocation), kanıt koruma (Evidence Protection - log immutability) ve `ADMIN_ALERT` uyarısı derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 12 kutucukları `[*]` durumuna güncellendi.
- Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `OBS-001` - `OBS-003` kapsayan bilet durum audit geçmişi (`message_events`), D1 `system_logs` (hata/sistem) ve `audit_logs` (yönetici işlemleri) mimarisi, PII ve hassas veri (parola/token/secret) gizleme süzgeci, correlation ID takibi, `/api/v1/health` ve `/api/v1/readiness` (D1/R2 503 status) sağlık uç noktaları, Cloudflare KV 5dk cooldown alert deduplication ve sıfır maliyetli e-posta uyarısı (`COM-001`) derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 11 kutucukları `[*]` durumuna güncellendi.
- Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `ADS-001` ve `ADS-002` kapsayan AdSense ayar & preset paneli (10 standart AdSense preset boyutu: 728x90, 300x250, 336x280, 320x50, 300x600, 160x600, 970x90, 970x250, 320x100, Responsive), Zod regex (`^ca-pub-\d+$`) script injection engellemesi, ham JS yasağı, `AdPreviewModal.tsx` sandboxed iframe / mock creative izolasyonu, `DRAFT` vs `PRODUCTION` ayrımı, `SUPER_ADMIN` / `settings.manage` RBAC kısıtı, harici ücretli SaaS/Stripe bağımlılıksız $0/Ay kuralı ve `OBS-002` audit kaydı derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 10 kutucukları `[*]` durumuna güncellendi.
- Vitest suite genelinde 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `I18N-001` - `I18N-004` kapsayan TR/EN/AR sözlükleri, Arapça RTL (`dir="rtl"`), 11 admin ekranının `t()` motoruna bağlanması, `check_i18n_keys.ts` CI doğrulama betiği, provider-agnostic çeviri motoru (`GeminiProvider`/`FallbackProvider`), `TranslationAuditModal.tsx` HITL onay akışı, placeholder (`{{name}}` Zod `PLACEHOLDER_MISMATCH`) koruması, glossary ihlal uyarısı ve $0/Ay Cost Guard denetlendi.
- `tasks.md` üzerinde Bölüm 9 kutucukları `[*]` durumuna güncellendi.
- `tests/section9_i18n_seo.test.ts` (10/10 PASS) ve workspace genelinde 59 test dosyası, 592 Vitest testi %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.

## [09.10.2026 - 15:24] - Bölüm 8 (CMS, Content, Editor & Media) Derin Denetim ve Doğrulama
- `CMS-001` - `CMS-008` ve `CMS-TTS-001` kapsayan blog kanalları, makale yaşam döngüsü (`DRAFT` → `PUBLISHED` → `ARCHIVED`), TipTap zengin editör (`sanitizeHTML`, URL safety, 3000ms debounced autosave, optimistic locking), Cloudflare R2 medya yönetimi (UUID, MIME type validation), modüler Layout Builder (Zod schemas, `PostPreviewModal.tsx`), revizyon geçmişi (`post_revisions` restore), UTC zamanlanmış yayın cron motoru ve TTS audio CMS mimarisi (`article_version == audio_version`) derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 8 kutucukları `[*]` durumuna güncellendi.
- Vitest CMS suite'i (80 CMS testi) ve workspace geneli (59 test dosyası, 592 test) %100 PASS doğrulandı. Frontend `npm run build` 11.44s sürede `dist/sw.js` üretti.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.
- `UI-001` - `UI-006` kapsayan HSL tasarım token'ları, LoginView, DashboardView metrik kartları, TicketsView, CommentsView (AI/TTS onay akışları), BroadcastView (canlı HTML önizleme), `PostsView.tsx` refactoring (<300 satır modülerleştirme), WCAG 2.2 AA a11y, i18n AR RTL yön aynalama ve PWA Service Worker entegrasyonu derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 7 kutucukları `[*]` durumuna güncellendi.
- Frontend derlemesi (`npm run build`) 0 hata ile `dist/sw.js` üretti. Vitest suite 59 test dosyası, 592 test %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.

## [09.10.2026 - 15:17] - Bölüm 6 (Communication, Email, Queue & Push) Derin Denetim ve Doğrulama
- `COM-001` - `COM-004` kapsayan HTML e-posta şablonları (`escapeHTML`), Resend driver'ı (SPF/DKIM, Header Injection koruması, MOCK_SEND), D1 Cron Worker atomic claiming (`email_queue` state machine) ve VAPID Web Push (410 Gone otomatik temizleme) derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 6 kutucukları `[*]` durumuna güncellendi.
- Vitest test suite (4 İletişim test dosyası, 22 test ve toplam 59 test dosyası, 592 test) %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.

## [09.10.2026 - 15:12] - Bölüm 5 (AI Platform & Gemini Entegrasyonu) Derin Denetim ve Doğrulama
- `AI-001` - `AI-006`, `AI-TTS-001`, `AI-TTS-002` kapsayan Gemini API entegrasyonu, prompt injection koruması, Zod structured output, HITL onay akışları, $0/Ay Cost Guard ve KV önbellekleme derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 5 kutucukları `[*]` durumuna güncellendi.
- Vitest test suite (5 AI test dosyası, 81 test ve toplam 59 test dosyası, 592 test) %100 PASS doğrulandı.
- Satır kuralı (<= 450 satır) ve `DevAdmin` dalında kalma protokolü korundu.

## [09.10.2026 - 15:08] - Bölüm 4 (Core Backend & API Platform) Derin Denetim ve Doğrulama
- `API-001` - `API-010` ve `API-TTS-001` kapsayan tüm API uç noktaları, middleware'ler (envelope, idempotency, rate limiting) ve validasyonlar derinlemesine denetlendi.
- `tasks.md` üzerinde Bölüm 4 kutucukları `[*]` olarak güncellendi.
- Vitest test suite (11 ilgili test dosyası, 145 test ve toplam 59 test dosyası, 592 test) %100 PASS doğrulandı.
- Satır sınırı kuralı (<= 450 satır) kontrol edildi (87/87 dosya uygun). `DevAdmin` dalında çalışıldı, `git push` atılmadı.

## [09.10.2026 - 14:30] - Bölüm 13 - 20 Görevleri, Test Suite Entegrasyonları ve Dokümantasyon Güncellemeleri
- `PERF-001` - `PERF-002` (Performans & Edge Cache, D1 SQL İndeksleri, 50k mesaj benchmark).
- `DR-001` - `DR-002` (D1 Otomatik Backup/Restore Helper Script'leri, `.github/workflows/d1_backup.yml`).
- `TEST-001` - `TEST-003` (Data import script'leri, `check_line_limit.ts`, `check_i18n_keys.ts`, CI pipeline).
- `REL-ENV-001` - `REL-HOTFIX-001` (Ortam güvenliği guard'ları, 10 katmanlı deployment verifier, rollback & hotfix helper'ları).
- `PRIV-001` (9 kategorili PII/Secret maskeleme, retention purge & Legal Hold guard).
- `INT-001` - `INT-TTS-001` (Source of Truth matrisi, non-destructive guard, TTS audio sync invariants).
- `GO-001` (16 kapılı Go/No-Go evaluator engine, release audit logger).
- `OPS-001` - `OPS-003` (7 boyutlu health review, 7 adımlı dependency lifecycle, 8 adımlı DR restore drill).
- `publicRoutes.ts` modülerleştirilerek `publicCmsRoutes.ts` ayrıştırıldı (<= 450 satır kuralı sağlandı).
- Vitest test suite: 59 test dosyası, 592 test %100 PASS. `tasks.md`, `PROGRESS.md` ve `CHANGELOG.md` güncellendi.

## [05.10.2026 - 16:42] - Master Task Dokümanı Denetimi ve Uyumlaştırması (Aşama 22A - 22C)
- `tasks.md` master task dokümanında 22A (Analiz), 22B (Cerrahi Müdahale) ve 22C (Final Coverage) denetimleri uygulandı.
- `## N.` duplicate section başlıkları benzersiz hale getirildi; özet listeler `###` seviyesine çekildi.
- `blog_posts.status` CHECK kısıtı CMS lifecycle durumları ile eşitlendi.
- `messages` ↔ `replies` ilişkisi, `comments.post_slug`, `coupons` (max_uses, current_uses, discount_percent), `broadcasts` ve `post_revisions.snapshot_json` veri modelleri DB ve API spesifikasyonları arasında tam uyumlu hale getirildi.
- `SEC-AUDIT-001` referansları `SEC-REQ-001` olarak düzeltildi.
- Doküman `READY FOR IMPLEMENTATION` kararıyla kodlamaya hazır ilan edildi.

## [02.10.2026 - 16:42] - Tüm Proje Geliştirmesi Eksiksiz Tamamlandı (Test Aşamasına Geçildi)
- Projenin 10 ana aşaması (Destek Biletleri, Yorum Yönetimi, Bülten Kuyruğu, Gemini AI, PWA Panel, Push Bildirimleri, Web SDK, 3 Dilli Altyapı ve Dynamic Headless CMS) eksiksiz olarak tamamlandı.
- `tasks.md`, `PROGRESS.md` ve `CHANGELOG.md` güncellendi.
- Kod tabanı test aşamasına hazırdır.

## [02.10.2026 - 16:38] - Dynamic Headless Admin CMS (Aşama 10)
- `backend/migrations/0002_cms_schema.sql` oluşturuldu ve D1 veritabanına uygulandı (`blog_channels`, `blog_posts`, `apps`, `app_versions`, `site_templates`, `media_assets`).
- `backend/src/routes/cmsChannels.ts`, `cmsPosts.ts`, `cmsApps.ts`, `cmsTemplates.ts`, `cmsPublic.ts` modülleri yazıldı.
- `backend/src/utils/ai.ts` modülüne `translatePostWithAI` (Gemini AI ile EN ve AR oto-çeviri) eklendi.
- Frontend views oluşturuldu: `ChannelsView.tsx`, `PostsView.tsx` (AI Çevirili Editör), `AppsCMSView.tsx`, `TemplatesView.tsx`.
- `scripts/import_apps_catalog.js` aktarım betiği ve `webMSKLabs_cms_integration.md` rehberi hazırlandı.
- Frontend ve Backend 0 hata ile başarıyla derlendi.

## [02.10.2026 - 16:25] - Çoklu Dil (TR, EN, AR) Entegrasyonu & RTL Desteği (Aşama 9)
- `frontend/src/i18n/translations.ts` 3 dilli sözlük modülü oluşturuldu (TR, EN, AR).
- `frontend/src/context/I18nContext.tsx` dil yönetimi ve localStorage kalıcılığı sağlandı.
- `frontend/src/components/Sidebar.tsx` bileşenine 🇹🇷 TR / 🇬🇧 EN / 🇸🇦 AR dil seçici eklendi.
- `frontend/src/index.css` dosyasına Cairo Arapça yazı tipi ve `<html dir="rtl">` stilleri eklendi.
- `backend/src/utils/emailTemplates.ts` 3 dilli ve RTL uyumlu HTML e-posta şablonları eklendi.
- Frontend ve Backend 0 hata ile derlendi.

## [02.10.2026 - 16:15] - Dynamic Headless Admin CMS & Çoklu Dil (TR/EN/AR) Planlaması
- `tasks.md` dosyası güncellendi: Aşama 9 (Çoklu Dil i18n & RTL) ve Aşama 10 (Dynamic Headless Admin CMS: Dinamik Blog Kanalları, Uygulama Kataloğu, Medya & Şablon Yönetimi) detaylı mikro-görevler halinde eklendi.
- `PROGRESS.md` güncellendi.
- PWA arayüzü ve entegrasyon SDK'sı hazırlandı.

## [02.10.2026 - 11:05] - Admin Yönetim API Endpoints & Kimlik Doğrulama (Bölüm 3 & 5)
- `backend/src/utils/auth.ts` oturum tokenı ve şifreleme modülü eklendi.
- `backend/src/routes/adminAuth.ts` yönetici girişi ve auto-seed hesabı eklendi.
- `backend/src/routes/adminTickets.ts` bilet listeleme, detay görme, yanıt verme (e-posta gönderimi dahil) ve durum değiştirme eklendi.
- `backend/src/routes/adminComments.ts` blog yorum moderasyon API'leri eklendi.
- `backend/src/routes/adminBroadcast.ts` segmentasyon bazlı bülten gönderim API'leri eklendi.
- TypeScript derleme doğrulaması yapıldı (0 hata).

## [02.10.2026 - 10:51] - Yapay Zeka Entegrasyonu (Gemini API - Bölüm 4)
- `backend/src/utils/ai.ts` modülü oluşturuldu.

## [06.11.2026 - 16:00] - Sistem Temizleme, Hata Düzeltme ve Mimari Senkronizasyon (Bölüm 20)
- `backend/src/routes/adminInboxUnified.ts`: TS2322 derleme hatası açık string dönüşümü ile giderildi.
- `frontend/src/components/modals/AdPreviewModal.tsx` ve `frontend/src/utils/langHelpers.ts`: Ölü frontend kodları silindi.
- `webMSKLabs/download.html`: Kırık `media/gcpiluyari/icon.png` görseli pil emojisi (`🔋`) ile düzeltildi.
- `webMSKLabs/blog/comments.js`: Yorum gönderme ve listeleme API çağrıları merkezi backend'e bağlandı.
- `webMSKLabs/vite.config.ts`: PWA manifest'i vitrin web sitesi standardına uyarlandı.
- `webMSKLabs/sitemap.xml` & `public/sitemap.xml`: Ölü sitemap bağlantıları temizlendi, `cookies.html`, `kvkk.html` ve `app.html` eklendi.
- `webMSKLabs/blog/guncel.html` & `blog/anilts.html`: Fiziksel statik yönlendirme köprüleri oluşturuldu.
- `webMSKLabs/admin/`: Eski vanilla `admin.js` ve `modules/` klasörü `.archive/` altına alındı, `index.html` ikon yolları onarıldı.
- `webMSKLabs/functions/`: Eski Cloudflare Pages Functions `.archive/` altına taşındı.
- `webMSKLabs/wrangler.toml`: `migrations_dir` devre dışı bırakılarak D1 migration otoritesi `MSKLabsDesk` altında tekilleştirildi.
- Testler: `MSKLabsDesk` tüm entegrasyon testleri PASS; `webMSKLabs` 61 test dosyasında 605 testin tamamı (%100) PASS.
