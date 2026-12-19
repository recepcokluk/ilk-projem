# ilk-projem
İlk deneme projem

## Hesap HM-03 · Bilimsel hesap makinesi ve döviz çevirici

[Hesap’ı aç](https://recepcokluk.github.io/ilk-projem/)

### Telefona veya bilgisayara yükleme

Uygulamayı ilk kez internete bağlıyken aç. Üstteki **Yükle** düğmesine bas. Tarayıcı kurulum penceresini veya cihazına uygun adımları gösterir.

- **Android** · Chrome’da **⋮ → Yükle ve kısayol oluştur → Yükle** yolunu izle. Bazı cihazlarda bu seçenek **Ana ekrana ekle** olarak görünür.
- **iPhone veya iPad** · Safari’de **Paylaş → Ana Ekrana Ekle** yolunu izle. Varsa **Web Uygulaması Olarak Aç** seçeneğini etkinleştirip **Ekle**’ye dokun.
- **Bilgisayar** · Chrome veya Edge’de adres çubuğundaki yükleme simgesini de kullanabilirsin.

İlk yükleme tamamlandığında temel ve bilimsel hesaplar internet olmadan da çalışır. Kayıtlı kurlar varsa çevirici bunları tarihiyle gösterir. Yeni kurları almak için internet gerekir. Tarayıcı verilerini silersen uygulamayı yeniden çevrimiçi açmalısın.

### Kullanım

Bilgisayarda bilimsel tuşlar solda. Telefonda önce sayıyı yaz, sonra **Bilimsel** düğmesine dokunup işlemi seç. Sağ üstteki ay simgesiyle gece moduna geçebilirsin.

### Döviz çevirme

1. [Hesap makinesini aç](https://recepcokluk.github.io/ilk-projem/). Ekrana bir sayı yazıp **Döviz** düğmesine bas. Tutarı açılan pencerede de değiştirebilirsin.
2. Kaynak ve hedef para birimlerini seç. İlk açılışta ABD dolarından Türk lirasına çeviri yapılır. Ortadaki çift ok, para birimlerinin yerini değiştirir.
3. Tutarı Türkçe sayı biçimiyle yazabilirsin (örneğin `1.234,56`). Sonuç otomatik hesaplanır. **Sonucu kullan** ile tutarı hesap makinesine aktarabilir ve işlem geçmişinden yeniden seçebilirsin.

USD, TRY, EUR, GBP, CHF, CAD, AUD, JPY, CNY, DKK, NOK, SEK ve PLN desteklenir.

#### Kur bilgisi

- [Frankfurter](https://frankfurter.dev/) üzerinden [Avrupa Merkez Bankası (ECB) referans kurları](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) alınır. Kurlar bilgilendirme amaçlıdır. Bankaların anlık alış ve satış fiyatları farklı olabilir.
- Çevirici kur tarihini gösterir. **Yenile** ile son yayımlanan tabloyu isteyebilirsin. Bağlantı kesilirse tarayıcıda saklanan son tablo **Kayıtlı kur** ibaresiyle gösterilir.
- Kur servisine yalnızca genel kur tablosu için istek gider. Tutar ve hesaplama geçmişi cihazında kalır.

### Denemek için

| İşlem | Sırayla basılacak tuşlar | Sonuç |
|---|---|---|
| 144’ün karekökü | `144` → `√x` | 12 |
| 2’nin 8. kuvveti | `2` → `xʸ` → `8` → `=` | 256 |
| 30 derecenin sinüsü | `30` → `DEG` → `sin` | 0,5 |
| 5 faktöriyel | `5` → `x!` | 120 |
| 200’e %15 ekleme | `200` → `+` → `15` → `%` → `=` | 230 |
| Hafızaya 12 ekleyip 3 çıkarma | `MC` → `12` → `M+` → `3` → `M−` → `MR` | 9 |

**DEG** derece, **RAD** radyan kullanır. Zincirleme işlemler tuşlama sırasıyla hesaplanır. Örneğin `2 + 3 × 4 =` işlemi 20 verir.

### Hafıza ve geçmiş

- **M+** ekrandaki sayıyı hafızaya ekler. **M−** hafızadan çıkarır.
- **MR** hafızadaki sayıyı ekrana getirir. **MC** hafızayı sıfırlar.
- **AC** mevcut işlemi temizler. Hafızadaki sayı korunur.
- **Geçmiş** son 50 işlemi gösterir. Bir sonuca dokunarak o sayıyla devam edebilirsin.

Sayfayı yenilediğinde işlem geçmişi ve hafıza temizlenir. Tarayıcın izin verirse tema tercihin cihazında saklanır.

### Klavye

Sayıları ve `+`, `-`, `*`, `/`, `^`, `%` tuşlarını kullanabilirsin. Ondalık sayılar için virgül veya nokta kabul edilir. **Enter** sonucu gösterir, **Backspace** son rakamı siler, **Esc** açık paneli kapatır veya mevcut işlemi temizler.
