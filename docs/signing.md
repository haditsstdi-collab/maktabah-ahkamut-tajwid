# Tanda tangan rilis & GitHub Secrets

Google Play mewajibkan setiap `.aab` ditandatangani. Anda membuat **upload keystore** sekali di
komputer sendiri, lalu menyimpannya sebagai GitHub Secrets. Keystore dan password **tidak pernah**
masuk ke repo (`*.jks`, `*.keystore`, `key.properties` sudah ada di `.gitignore`).

> Simpan file keystore dan kedua password di tempat aman (mis. pengelola password + cadangan offline).
> Jika hilang, Anda harus meminta reset upload key ke Google Play Support.

## 1. Buat upload keystore (sekali saja)

`keytool` sudah termasuk di JDK (Java 17 atau lebih baru). Jalankan di folder **di luar** proyek:

```bash
keytool -genkeypair -v \
  -keystore upload-keystore.jks \
  -alias upload \
  -keyalg RSA -keysize 4096 \
  -validity 10000
```

Isi password keystore, lalu nama dan organisasi. Di Windows (PowerShell), tulis perintahnya dalam
satu baris tanpa `\`.

Cek isinya:

```bash
keytool -list -v -keystore upload-keystore.jks -alias upload
```

## 2. Ubah keystore menjadi teks base64

```bash
# macOS / Linux
base64 -i upload-keystore.jks | tr -d '\n' > keystore-base64.txt
# Windows PowerShell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("upload-keystore.jks")) | Out-File -Encoding ascii keystore-base64.txt
```

## 3. Isi GitHub Secrets

Di repo GitHub: **Settings → Secrets and variables → Actions → New repository secret**.

| Nama secret | Isi |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | seluruh isi `keystore-base64.txt` |
| `KEYSTORE_PASSWORD` | password keystore |
| `KEY_ALIAS` | `upload` (atau alias yang Anda pakai) |
| `KEY_PASSWORD` | password key (sama dengan password keystore jika tidak dibedakan) |
| `SUPABASE_URL` | opsional, URL proyek Supabase |
| `SUPABASE_ANON_KEY` | opsional, anon key (bukan service_role) |

Hapus `keystore-base64.txt` setelah disalin.

## 4. Menjalankan build

- **APK debug:** otomatis setiap push ke `main`. Unduh dari tab **Actions → run terbaru →
  Artifacts → app-debug**.
- **AAB rilis bertanda tangan:** push tag versi, misalnya:

  ```bash
  git tag v1.0.0
  git push origin v1.0.0
  ```

  Atau buka **Actions → Build Android → Run workflow** dan centang *Build juga app-release.aab*.
  Hasilnya ada di artifact **app-release-aab**.

## 5. Build rilis di komputer sendiri (opsional)

Salin `android/key.properties.example` menjadi `android/key.properties`, isi path dan password,
lalu:

```bash
npm run sync
cd android && ./gradlew bundleRelease
# hasil: android/app/build/outputs/bundle/release/app-release.aab
```

## 6. Versi berikutnya

Setiap upload ke Play Console butuh `versionCode` yang lebih besar. Sebelum rilis baru, ubah di
`android/app/build.gradle`, misalnya `versionCode 2` dan `versionName "1.0.1"`, lalu buat tag
`v1.0.1`.
