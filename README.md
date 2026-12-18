# ilk-projem
İlk deneme projem

## Hesap HM-02 · Bilimsel hesap makinesi

[**index.html**](./index.html) dosyasını aç, sağ üstteki indirme simgesine tıkla ve indirdiğin dosyayı tarayıcıda aç. Hesap makinesi çevrimdışı çalışır.

Bilgisayarda bilimsel tuşlar solda. Telefonda önce sayıyı yaz, sonra **Bilimsel** düğmesine dokunup işlemi seç. Sağ üstteki ay simgesiyle gece moduna geçebilirsin.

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
