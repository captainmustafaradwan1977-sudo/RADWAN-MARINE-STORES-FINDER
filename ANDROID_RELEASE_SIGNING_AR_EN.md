# Secure Android Release Signing — RADWAN MARINE STORES FINDER
# إعداد توقيع إصدار Android بشكل آمن

This guide is required before running `.github/workflows/android-release.yml`.
هذا الدليل مطلوب قبل تشغيل سير عمل إصدار Android الموقّع.

## Important security rules | قواعد الأمان

- Create one permanent upload/release keystore and keep it for all future updates to this app.
- Make at least two encrypted offline backups of the keystore and its passwords.
- If the keystore is lost, future APK updates may not be accepted as updates to the installed app.
- Never commit the keystore, passwords, or their Base64 content to GitHub files.
- Never send the keystore or passwords in ChatGPT messages, email, or public support requests.
- The Base64 string is not encryption. It is only a transport encoding; store it only as a private GitHub Actions secret.
- Do not generate a new keystore for each release.

## Step 1 — Create a permanent keystore on your own computer

Install a trusted Java JDK (Java 21 is used by the build workflow). Open PowerShell, Terminal, or Command Prompt and run:

```bash
keytool -genkeypair -v -keystore radwan-release.jks -alias radwan-release -keyalg RSA -keysize 4096 -validity 10000
```

Choose strong unique passwords when prompted. Keep a secure record of:
- The keystore file `radwan-release.jks`
- Keystore password
- Alias: `radwan-release`
- Key password

Back up the JKS file to two separate secure offline locations. Do not upload the raw JKS to this repository.

## Step 2 — Encode the keystore as Base64 on your computer

Windows PowerShell:

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes(".\radwan-release.jks")) | Set-Clipboard
```

macOS / Linux:

```bash
base64 -w 0 radwan-release.jks
```

On macOS, if `-w 0` is unsupported, use `base64 radwan-release.jks | tr -d '\n'`.

Copy the complete output. Do not paste it into a repository file or chat.

## Step 3 — Add four GitHub Actions secrets

Open the repository:
https://github.com/captainmustafaradwan1977-sudo/RADWAN-MARINE-STORES-FINDER

Navigate:
**Settings → Secrets and variables → Actions → New repository secret**

Create exactly these four secrets:

| Secret name | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | Complete Base64 output from Step 2 |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEY_ALIAS` | `radwan-release` |
| `ANDROID_KEY_PASSWORD` | Password for the alias key |

Do not add these values to workflow YAML or ordinary repository variables.

## Step 4 — Run the signed release workflow

Navigate:
**Actions → Build signed Android Release APK → Run workflow**

The workflow will:
1. Run the core regression tests.
2. Check that all four secrets exist.
3. Decode the keystore into the temporary GitHub runner directory.
4. Check the keystore and alias with `keytool`.
5. Build the Android Release APK.
6. Verify the APK signature with `apksigner`.
7. Calculate a SHA-256 checksum and upload the APK artifact.
8. Remove the temporary keystore file from the runner.

A successful workflow is not a substitute for installing and testing the APK on a real device.

## Current state | الحالة الحالية

- A separate signed-release workflow has been added.
- The signed release cannot be built until the repository owner creates and adds the four secrets.
- The debug APK build remains the verified fallback and is not affected by this signing setup.
- No keystore or password is stored in this repository.
- The signed workflow has not yet completed successfully; do not treat a signed Release APK as available until the workflow and signature verification both pass.
