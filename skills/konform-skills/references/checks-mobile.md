# Mobile app checks

Run when the repository contains a mobile app (section 1), next to the Mauritius checks, which apply to apps as they do to websites. **Reviewed: 24 December 2026.** Store rules change often: check the linked page before calling something a release blocker.

**Store policy is not law.** Store rules are contracts with Apple and Google: breaking one risks rejection or removal, not a fine. The **Type** column says what each check is. Label **P** findings "Store policy" in the report and never cite them as a legal breach. One fact can be both: a missing privacy notice breaks the store rule and DPA 2017 s.23, so report it once under the MU-DPA ID and add the MOB ID.

- **L** = legal requirement (the law is named) · **P** = store policy · **B** = security good practice supporting DPA s.31

## 1. Detect the stack

| Stack | Detect by | Permissions and purpose strings | Apple privacy manifest |
|---|---|---|---|
| Expo | `app.json` or `app.config.*` with `expo` | `expo.android.permissions`, `expo.android.blockedPermissions`, `expo.ios.infoPlist`, plugin options | `expo.ios.privacyManifests` |
| React Native | `react-native` in `package.json`, `ios/`, `android/` | `android/app/src/main/AndroidManifest.xml`, `ios/*/Info.plist` | `ios/**/PrivacyInfo.xcprivacy` |
| Flutter | `pubspec.yaml` | same native files | `ios/Runner/PrivacyInfo.xcprivacy` |
| Capacitor / Ionic | `capacitor.config.*` | same native files | `ios/App/**/PrivacyInfo.xcprivacy` |
| Native Android | `build.gradle(.kts)`, `AndroidManifest.xml` | manifest | - |
| Native iOS | `*.xcodeproj`, `Package.swift`, `Podfile` | `Info.plist` | `PrivacyInfo.xcprivacy` |

Libraries add permissions when manifests are merged, so the source manifest can be incomplete: mark the **final** permission list MANUAL. A web app wrapped in a WebView needs both the website checks and these.

```text
uses-permission|blockedPermissions|UsageDescription|NSPrivacy|requestTrackingPermission|ATTrackingManager
usesCleartextTraffic|cleartextTrafficPermitted|NSAllowsArbitraryLoads|allowBackup|dataExtractionRules|fullBackupContent
AsyncStorage|shared_preferences|SharedPreferences|@capacitor/preferences|UserDefaults|expo-secure-store|flutter_secure_storage|react-native-keychain
targetSdk|compileSdk|AD_ID|POST_NOTIFICATIONS|webContentsDebuggingEnabled|agesignals|DeclaredAgeRange
```

## 2. Privacy and consent

| ID | Check | Look for | Fails if | Type | Severity |
|---|---|---|---|---|---|
| MOB-01 | Privacy notice reachable in the app | Settings, about and sign-up screens; store metadata (`fastlane/metadata`) | No link inside the app. The store listing field is MANUAL | L (DPA s.23) + P [A][G1] | High |
| MOB-02 | Account deletion in the app | If accounts can be created: `deleteAccount`, `deleteUser` and a screen that reaches it | Deletion cannot be started in the app, or only deactivation is offered | P [A2][G2]; supports DPA s.39 | High |
| MOB-03 | Deletion link on the web | A public deletion page | Missing, or it sends people back to the app. Google Play asks for it **even if** in-app deletion exists. The Data safety form entry is MANUAL | P [G2] | High |
| MOB-04 | iOS purpose strings | `NS*UsageDescription` | A protected API is used without one; vague text ("needs camera"); library boilerplate left in | P [A] | High |
| MOB-05 | Only the permissions needed | Each permission against a feature | A permission with no feature behind it; full photo or contact access where a picker works | L (DPA s.21(c), MU-DPA-08) + P [G3] | Medium (High for location, contacts, microphone, SMS) |
| MOB-06 | Apple privacy manifest | `PrivacyInfo.xcprivacy`: `NSPrivacyTracking`, `NSPrivacyTrackingDomains`, `NSPrivacyCollectedDataTypes`, `NSPrivacyAccessedAPITypes` | Missing or empty although a required-reason API is used (file timestamps, boot time, disk space, active keyboards, `UserDefaults`) | P [A5] | High |
| MOB-07 | Manifests of bundled SDKs | `Podfile.lock`, `Package.resolved` against Apple's list | A listed SDK in a version with no manifest | P [A6] | Medium |
| MOB-08 | App Tracking Transparency | Ad or attribution SDKs, `NSUserTrackingUsageDescription`, `ATTrackingManager`, `expo-tracking-transparency` | Tracking across other companies' apps or sites without the prompt; the SDK starts before the answer; a hashed e-mail used after refusal; features tied to acceptance. **A consent banner does not replace this prompt, and the prompt does not replace legal consent** | P [A3] | High |
| MOB-09 | Android advertising ID | `com.google.android.gms.permission.AD_ID` | An ads SDK is present but the permission is undeclared; no ads but an SDK merges it in (remove it with `tools:node="remove"`); present in a children-only app | P [G4] | Medium (High for children) |
| MOB-10 | Store labels match the code | Every SDK that sends data | The forms are MANUAL: give the owner a table (SDK, data, purpose, linked to the user, used for tracking) to compare with Google's Data safety form and Apple's privacy label. Fail only on a known mismatch | P [G8][A7] | High |
| MOB-11 | Disclosure before sensitive access | The screen shown before background location, contacts, SMS or installed-apps requests | No in-app explanation and affirmative consent just before the system prompt; explained only in the policy | P [G1]; supports DPA s.23 | High |
| MOB-12 | SDKs wait for consent | Analytics and ads start-up in `App.tsx`, `main.dart`, `Application.onCreate`, `AppDelegate` | A non-essential SDK starts at launch, before a choice. An operating-system permission is not consent to analytics | L (MU-DPA-05, EU-COOK-01) + P [A] | High |
| MOB-17 | Push notifications | `POST_NOTIFICATIONS`, `requestPermission`, message templates | Marketing push without explicit opt-in wording in the app and an in-app opt-out; sensitive data in the message; push required to use the app. **The system prompt alone is not marketing consent** | L (MU-DPA-10) + P [A] | High |
| MOB-19 | Children | Store category, child-directed content, ads and analytics SDKs | A children's app sends the advertising ID, asks for location, shows personalised ads, or has no parental consent flow; a mixed-audience app has no neutral age screen | L (DPA s.30, MU-DPA-06; US-03) + P [G6][A] | Critical (High for mixed audience) |
| MOB-20 | Age signals | `com.google.android.play.agesignals`, `DeclaredAgeRange`, `expo-age-range`; countries of distribution | Distributed where a law requires them (section 5) with no decision recorded. For a Mauritius-only app: N/A, no such Mauritian rule was found | L (foreign) [G7][A4] | Medium |

## 3. Security

| ID | Check | Look for | Fails if | Type | Severity |
|---|---|---|---|---|---|
| MOB-13 | Encrypted traffic | `usesCleartextTraffic="true"`, `cleartextTrafficPermitted="true"`, `NSAllowsArbitraryLoads`, Capacitor `cleartext` | Enabled for production builds (a debug-only or localhost exception is fine) | B | High (Critical if personal data travels over HTTP, as SEC-01) |
| MOB-14 | Tokens in secure storage | Tokens in `AsyncStorage`, `shared_preferences`, `@capacitor/preferences`, `UserDefaults` | Auth tokens or identity data in plain storage | B | High |
| MOB-15 | Android backups | `android:allowBackup` (default **true**), `dataExtractionRules` (Android 12+), `fullBackupContent` | Sensitive data not excluded. `allowBackup="false"` alone does not stop device-to-device transfer on some devices: set the rules too | B | Medium |
| MOB-16 | Secrets in the app | Keys in JS, Dart, `strings.xml`, plist; `EXPO_PUBLIC_*` | Secret keys shipped in the app: anyone can extract them. Publishable keys are fine | B (SEC-08) | Critical |
| MOB-24 | WebViews | `WebView`, Capacitor `allowNavigation`, `webContentsDebuggingEnabled`, `allowMixedContent` | Debugging or mixed content on in production; trackers in the WebView without consent | B + P [A3] | Medium |
| MOB-25 | Sign-in redirects and deep links | Custom URL schemes, PKCE | OAuth redirect to a custom scheme without PKCE; tokens in deep links | B | High |

**Fixes:** Keychain or Keystore storage through `expo-secure-store`, `react-native-keychain` or `flutter_secure_storage`; a network security config that denies cleartext; keep secrets on your server and call it from the app.

## 4. Store and payment rules

| ID | Check | Look for | Fails if | Type | Severity |
|---|---|---|---|---|---|
| MOB-18 | Target SDK | `targetSdk`, Expo SDK, Xcode version in CI | Android: new apps and updates need API **36** since 31 August 2026. Apple: Xcode 26 with the iOS 26 SDK since 28 April 2026 | P [G5][A8] | High (blocks the next release) |
| MOB-21 | AI features | Model calls, chatbots | Google: no in-app way to report offensive AI output. Apple: personal data shared with a **third-party AI** without clear disclosure and explicit permission | P [G9][A]; with LLM-12 | High |
| MOB-22 | Payments | `react-native-iap`, `expo-iap`, `react-native-purchases`, StoreKit, Play Billing; or Stripe, MIPS, Peach | Digital content sold outside store billing where that is not allowed. **Hotel stays, deliveries, tours and other physical goods or services must not use store billing.** Exceptions exist for some countries; none was found for Mauritius | P [A][G10] | High |
| MOB-23 | Social login on iOS | Google or Facebook as the main login | No equivalent privacy-preserving login offered (exceptions exist); no way to revoke the connection | P [A] | Medium |

Google Play dates ahead: 27 January 2027 (contact access rules; the location button recommended for precise location), 25 August 2027 (declarations for local network and contact management).

## 5. Age signals by region

The developer decides whether these laws apply; both stores say so. A Mauritius-only release can ignore this table.

| Region | Situation in December 2026 |
|---|---|
| Brazil | Google Play: mandatory age information from January 2027 |
| Texas | Enforceable since June 2026 while the appeal continues (stay of 4 June 2026; the Supreme Court refused to lift it on 6 July 2026): use the store's age and consent signals, assign age ratings, delete the data after use |
| California | From 1 January 2027 |
| Alabama, Utah, Louisiana | Alabama from 1 January 2027, Utah from 6 May 2027, Louisiana from 1 July 2027. Store support is not ready yet: check [A4] and [G7] |
| Everywhere else | An age range is available only if the user or a parent shares it |

## 6. What to give the owner

Besides findings, add a table for MOB-10 (SDK, data collected, purpose, linked, tracking) and the MANUAL list: store listing privacy link, Data safety form, privacy label, final merged permissions, countries of distribution, store category and age rating.

## Sources

- [A] App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- [A2] Account deletion: https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion
- [A3] User privacy and data use: https://developer.apple.com/support/user-privacy-and-data-use/
- [A4] Age assurance: https://developer.apple.com/support/age-assurance
- [A5] Required-reason APIs: https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api
- [A6] Third-party SDK requirements: https://developer.apple.com/support/third-party-SDK-requirements/
- [A7] Privacy labels: https://developer.apple.com/app-store/app-privacy-details/
- [A8] Upcoming requirements: https://developer.apple.com/support/upcoming-requirements/
- [G1] User data policy: https://support.google.com/googleplay/android-developer/answer/10144311
- [G2] Account deletion: https://support.google.com/googleplay/android-developer/answer/13327111
- [G3] Permissions: https://support.google.com/googleplay/android-developer/answer/16558241
- [G4] Advertising ID: https://support.google.com/googleplay/android-developer/answer/6048248
- [G5] Target API level: https://support.google.com/googleplay/android-developer/answer/11926878
- [G6] Families: https://support.google.com/googleplay/android-developer/answer/9893335
- [G7] Regional protections: https://developer.android.com/distribute/age-appropriate-experiences/regional-protections
- US state laws: Texas https://www.ca5.uscourts.gov/opinions/pub/26/26-50001-CV0.pdf and https://www.supremecourt.gov/docket/docketfiles/html/public/25A1390.html ; Alabama HB 161 https://alaleg.gov/files/pdf/SearchableInstruments/2026RS/HB161-enr.pdf ; Utah HB 498 https://le.utah.gov/Session/2026/bills/enrolled/HB0498.pdf ; Louisiana HB 977 https://legis.la.gov/legis/ViewDocument.aspx?d=1471343
- [G8] Data safety: https://support.google.com/googleplay/android-developer/answer/10787469
- [G9] AI-generated content: https://support.google.com/googleplay/android-developer/answer/13985936
- [G10] Payments: https://support.google.com/googleplay/android-developer/answer/9858738
- OWASP MASVS: https://mas.owasp.org/MASVS/ ; Android backup: https://developer.android.com/identity/data/autobackup ; cleartext: https://developer.android.com/privacy-and-security/risks/cleartext-communications
