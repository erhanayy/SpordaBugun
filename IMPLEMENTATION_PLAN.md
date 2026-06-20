# SpordaBugün - Sistem Analizi ve Mimari Geliştirme Planı

"SpordaBugun" SaaS uygulamasının gereksinimlerini dikkatle inceledim. Sistem, tıpkı `BurstaBugun` gibi çoklu kiracı (Multi-Tenant) yapısında, ancak hiyerarşik raporlama (Parent-Child) ve B2B/B2C2B gibi daha gelişmiş abonelik senaryolarını barındıran güçlü bir yapıya sahip.

Aşağıda kurulacak veritabanı şemasının (Schema) genel taslağını, mimari yaklaşımı ve kodlama adımlarını bulabilirsiniz. Lütfen "Açık Sorular" bölümüne göz atın.

## Açık Sorular (Kritik)

> [!IMPORTANT]
> Geliştirmeye başlamadan önce projenin temellerini netleştirmek için aşağıdaki soruları yanıtlamanızı rica ediyorum:

1. **Mobil Uygulama Mimarisi (OTA Updates):** "Her deployment'ta uygulamayı markete göndermemeliyiz" kuralını sağlamak için en iyi yöntem projeyi Next.js PWA (Progressive Web App) standartlarında yazıp, mobil mağazalar için **Capacitor.js** ile sarmalamaktır (Web-View Wrapper). Bu sayede biz web kodunu güncellediğimiz an, mobil uygulama içindeki arayüz de anında güncellenir. Bu mimari yaklaşımı onaylıyor musunuz?
2. **Hiyerarşik Yapı (Parent Okul):** "Fenerbahçe Spor Okulları" (Parent) sadece alt şubelerin raporlarını gören şemsiye (umbrella) bir hesap mı olacak, yoksa Parent hesabın kendi içinde de öğrencileri/idmanları olabilir mi?
3. **Medya Yüklemeleri (1 GB Video):** 1 GB'lık video yükleme kapasitesi sunucuyu (Cloud Run) çok yoracaktır. Videoların doğrudan Google Cloud Storage (Bucket) üzerine yüklenmesi için "Signed URL" (İmzalı Link) altyapısı kurmamı ister misiniz?
4. **Proje Dizini:** Projeyi masaüstünüzde `/Users/erhanayyildiz/Desktop/Work/SpordaBugun` dizininde, Next.js 14/15, TailwindCSS, Drizzle ORM (PostgreSQL) stack'i ile başlatıyorum, doğru mudur?

---

## Önerilen Veritabanı Şeması (Drizzle ORM Taslağı)

Gereksinimlerinize dayanarak kurulacak temel veritabanı mimarisi şu şekilde olacaktır:

### 1. Sistem ve Kurum (Tenant) Yönetimi
- **`system_parameters`**: Dönemler (2026 İlkbahar), Sınıf Tipleri (U6, U15), Spor Branşları (Futbol, Basketbol).
- **`tenants`**: Şubeler (Sarıyer Şubesi vb.). `parentId` alanı ile hiyerarşi sağlanacak.
- **`tenant_settings`**: İş modeli (B2B veya B2C2B), B2B ödeme bitiş tarihi vb.

### 2. Kullanıcılar ve İlişkiler (RBAC)
- **`users`**: Role (SUPERADMIN, ADMIN, HOCA, VELI, SPORCU), TenantId, Email, Password, Name.
- **`students`**: Sporcu detay tablosu (Doğum tarihi, Branş, vs.)
- **`student_parents`**: Many-to-Many köprü tablosu. Alanlar: `studentId`, `parentId`, `relationType` (Anne, Baba, Dayı vb.).
- **`parent_subscriptions`**: B2C2B modelinde veli ödemelerini takip eden tablo. (Ödeme yapıldığında `studentId` bazında tüm ilişkili velilere erişim verilecek).

### 3. Operasyonel Tablolar (Sınıf, İdman, Yoklama)
- **`classes`**: Tenant bazlı sınıflar (`tenantId`, `periodId`, `classTypeId`, `name`).
- **`class_students`**: Öğrencinin o dönemki sınıf kaydı. (Aynı `periodId` ve `studentId` için Unique Index ile tek sınıf kısıtı).
- **`training_templates`**: Şube bazlı antrenman metrikleri (Örn: Pas, Şut).
- **`training_sessions`**: Takvim üzerindeki idman kaydı (`date`, `classId`, `templateId`, `coachId`).
- **`attendances`**: Yoklama durumu (`sessionId`, `studentId`, `status`: Geldi/Gelmedi/Mazeretli).
- **`evaluations`**: Değerlendirme (`sessionId`, `studentId`, `coachId`, `note`).
- **`evaluation_metrics`**: 1-5 arası puanlar (`evaluationId`, `metricId`, `score`).
- **`training_media`**: Yüklenen foto/videolar (`sessionId`, `url`, `type`, `size`).

---

## Geliştirme Aşamaları (Roadmap)

### Aşama 1: Kurulum ve Veritabanı Mimarisi
- `SpordaBugun` Next.js projesinin başlatılması.
- Drizzle ORM şemalarının (yukarıdaki tabloların) katı kısıtlamalar (Unique Indexes, Foreign Keys) ile yazılması.
- PostgreSQL bağlantısının yapılması ve şemanın push edilmesi.

### Aşama 2: Authentication ve Tenant İzolasyonu
- Rol bazlı giriş sistemi, yetkilendirmeler ve zorunlu KVKK Sözleşme onay popup'ının yapılması.
- Middleware ile tenant izolasyonu (Her kullanıcının sadece kendi `tenantId`'sine ait veriyi görmesi).

### Aşama 3: Core Operasyon (Takvim ve İdman)
- Yönetici ekranları (Sınıf açma, Öğrenci atama, Dönem yönetimi).
- Hoca ekranı: Takvim, Yoklama Alma, UI/UX kurallarına uygun tek butonlu Puanlama ve Not girme ekranı.

### Aşama 4: Hiyerarşi, Raporlar ve Paywall
- Parent okul için konsolide Dashboard.
- Veliler için B2B / B2C2B ödeme duvarı kontrolleri.

## Doğrulama Planı
- İlk kurulum sonrası tüm API'lerin ve rol erişimlerinin birim (unit) testleri ile değil, manuel tarayıcı oturumlarıyla izole olarak test edilmesi.
- Capacitor wrapper oluşturularak mobil cihaz (iOS/Android simülatör) görünümünün ve performansının doğrulanması.
