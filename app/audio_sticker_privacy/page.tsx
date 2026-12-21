import type { Metadata } from 'next'
import PrivacyLayout from '@/components/PrivacyLayout'
import s from '@/styles/privacy.module.css'

export const metadata: Metadata = {
  title: 'Audio Sticker — Privacy Policy & EULA | App Axis Lab',
}

export default function AudioStickerPrivacy() {
  return (
    <PrivacyLayout
      appName="Audio Sticker"
      subtitle="Privacy Policy & End User License Agreement"
      lastUpdated="Last updated: December 21, 2026"
    >
      <div className={s.card}>
        <div className={s.privacyContent}>

    <p>
      This page contains the <a href="#privacy">Privacy Policy</a> and <a href="#eula">End User License Agreement (EULA)</a> for Audio Sticker. By downloading, installing, or using the App, you agree to both documents.
    </p>

    <section id="privacy">
    <h1>Privacy Policy</h1>

    <h2>Scope</h2>
    <p>
      Welcome to Audio Sticker's Privacy Policy. Your privacy is important to us. This Privacy Policy explains how Audio Sticker ("we", "our", or "us") collects, uses, stores, and shares your information when you use our voice and audio sticker-making mobile application and related services (the "App" or "Services").
    </p>
    <p>
      If you do not agree with this Privacy Policy, please do not use our Services.
    </p>

    <h2>Overview</h2>
    <p>
      Audio Sticker lets you record or import a short audio clip, trim it, optionally apply a voice effect, save it as a "sticker" in your personal library, and share it with others (for example, in WhatsApp) through your device's native share sheet. Audio Sticker does <strong>not</strong> require you to create an account.
    </p>
    <div className={s.highlightBox}>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li><strong>No account or sign-up</strong> — Audio Sticker does not ask for your name, email address, or a password, and it does not create any account for you.</li>
        <li><strong>Your recordings and stickers stay on your device</strong> — audio you record or import, and the stickers you save, are stored locally in the App's own file storage and are never uploaded to our servers, because we do not operate a backend server for this data.</li>
        <li><strong>No ads.</strong> Audio Sticker does not show advertising and does not integrate any advertising SDK.</li>
        <li><strong>No analytics or crash-reporting SDK is currently integrated</strong> — the App does not send usage events, device identifiers, or crash reports to us or to any third party. If this changes in the future, we will update this policy before doing so.</li>
        <li><strong>Subscriptions are processed by Apple/Google and managed via RevenueCat</strong> — if you purchase a premium plan, billing is handled by the Apple App Store or Google Play, and your subscription status is synced through our subscription-management provider, RevenueCat. We do not see or store your payment card details.</li>
        <li><strong>We never sell your personal information.</strong></li>
      </ul>
    </div>

    <h2>1. The App &amp; How It Works</h2>
    <p>Audio Sticker is a utility app with one simple flow, used without an account:</p>
    <ul>
      <li><strong>Record or import</strong> — record a short clip with your microphone, or import an existing audio file from your device using the system file picker.</li>
      <li><strong>Trim &amp; preview</strong> — play back your clip and trim it to the part you want to keep.</li>
      <li><strong>Voice effects (optional)</strong> — apply a voice effect (such as a pitch change) before saving.</li>
      <li><strong>Save &amp; share</strong> — save the result as a "sticker" in your local library, and share it with other apps (such as WhatsApp) through your device's native share sheet.</li>
    </ul>
    <p>Free accounts may record up to 30 seconds per clip and save up to 10 stickers; a premium subscription raises the recording length to 60 seconds and removes the sticker-count limit. App preferences and your local premium status are stored only on your device.</p>

    <h2>2. Information We Collect</h2>

    <p><strong>2.1 Audio Recordings &amp; Stickers (stored only on your device)</strong></p>
    <p>The following is processed and stored on your device to power the App's core features and is never sent to our servers:</p>
    <ul>
      <li>Audio you record using your device's microphone</li>
      <li>Audio files you choose to import from your device's own file picker</li>
      <li>Trimmed clips, voice-effect selections, and the sticker names you give them</li>
      <li>The saved sticker files themselves, kept in the App's local file storage</li>
    </ul>
    <div className={s.highlightBox}>
      Recording, trimming, voice effects, and your sticker library all run entirely on your device. We do not operate a server that stores, transmits, or has access to any audio you record, import, or save in the App.
    </div>

    <p><strong>2.2 Microphone Access</strong></p>
    <p>Audio Sticker requests microphone permission so you can record audio clips. Recording only happens when you actively tap the record control in the App; audio is written to local storage on your device and is not transmitted anywhere by us.</p>

    <p><strong>2.3 File Import Access</strong></p>
    <p>When you choose to import an audio clip, the App uses your device's own system file/document picker. We only receive the specific file you select through that picker; we do not browse or access any other files on your device.</p>

    <p><strong>2.4 Purchase &amp; Subscription Data</strong></p>
    <p>If you purchase a premium plan, we use RevenueCat to manage subscription status, together with the Apple App Store or Google Play, which process billing. This involves:</p>
    <ul>
      <li>An anonymous subscriber identifier generated automatically by RevenueCat</li>
      <li>Purchase and subscription status (for example, which plan is active and its renewal date)</li>
      <li>A cached "premium" flag stored only in local on-device storage, used to avoid unnecessary look-ups; this flag never leaves your device</li>
    </ul>
    <p>We do not directly collect or store your payment card details — these are handled entirely by Apple or Google.</p>

    <p><strong>2.5 What We Do <em>Not</em> Collect</strong></p>
    <ul>
      <li>No account — no email address, phone number, real name, or password</li>
      <li>No GPS or location data — the App does not request any location permission</li>
      <li>No contacts list access</li>
      <li>No camera access or photos</li>
      <li>No advertising — the App shows no ads and includes no advertising SDK or advertising identifiers</li>
      <li>No analytics or crash-reporting SDK — we do not currently collect usage events, device identifiers, or crash logs</li>
      <li>No payment card details — purchases are billed entirely through the Apple App Store or Google Play</li>
    </ul>

    <p><strong>2.6 Device Data</strong></p>
    <p>Because the App does not integrate any advertising or analytics SDK, we do not collect device, app-version, or identifier data for those purposes. RevenueCat, used only to manage subscriptions, may process basic device and app information (such as device type, operating system version, and app version) as needed to administer your subscription; Apple and Google separately process whatever account and device information their own app stores and billing systems require in order to process a purchase. This is governed by their own privacy policies (see Section 9).</p>

    <h2>3. How We Use Your Information</h2>
    <p>We use the information described above to:</p>
    <ul>
      <li>Run the App's core features — recording, importing, trimming, voice effects, your sticker library, and sharing, entirely on your device</li>
      <li>Process and manage premium subscriptions through the Apple App Store, Google Play, and RevenueCat</li>
      <li>Maintain the security and integrity of the App</li>
      <li>Provide customer support when you contact us</li>
      <li>Comply with legal obligations</li>
    </ul>
    <p>We do <strong>not</strong> use the audio you record, import, trim, or save for advertising, profiling, or automated decision-making — that content never reaches us in the first place.</p>

    <h2>4. How We Share Your Information</h2>

    <p><strong>4.1 With Service Providers</strong></p>
    <p>Audio Sticker does not integrate any advertising or analytics SDK. The only service providers involved in operating the App are RevenueCat, together with the Apple App Store and Google Play, used solely to process and manage subscription billing. These providers process data only as needed to perform that service and are not permitted to use it for their own unrelated purposes.</p>

    <p><strong>4.2 Legal Requirements</strong></p>
    <p>We may disclose information if required by law, regulation, legal process, or governmental request, or when we believe disclosure is necessary to protect the rights, property, or safety of Audio Sticker, our users, or others.</p>

    <p><strong>4.3 Business Transfers</strong></p>
    <p>If Audio Sticker or App Axis Lab is involved in a merger, acquisition, reorganization, or sale of assets, data we hold may be transferred as part of that transaction. We will notify you of any material change in ownership or use of your personal information.</p>

    <p>We do <strong>not</strong> sell your personal information, and we never sell the audio recordings or stickers you create in the App — because that content is never sent to us.</p>

    <h2 id="permissions">5. Permissions</h2>
    <p>Audio Sticker may request the following device capabilities, depending on the feature you use:</p>
    <ul>
      <li><strong>Microphone:</strong> To record audio clips when you tap the record control. No recording happens in the background.</li>
      <li><strong>Files / document picker:</strong> To let you choose an existing audio file from your device to import as a sticker. We only access the specific file you select.</li>
      <li><strong>Notifications (if applicable):</strong> Used only for in-app alerts related to recording or saving; no notification content is sent to or through any server.</li>
    </ul>
    <div className={s.highlightBox}>
      Audio Sticker does not request Location, Camera, or Contacts permissions.
    </div>

    <h2>6. Data Security</h2>
    <p>We take security seriously:</p>
    <ul>
      <li>Because your recordings and stickers stay on your device, they are protected by your device's own security (lock screen, encryption, etc.) — keeping your device secure is important.</li>
      <li>Purchase and subscription data exchanged with RevenueCat, the Apple App Store, or Google Play is transmitted over encrypted (HTTPS/TLS) connections by those providers.</li>
      <li>We minimize the data we collect and transmit to what is needed to provide the Services — which, for the App's core features, is nothing at all.</li>
    </ul>
    <p>No system is completely secure, and we cannot guarantee absolute security.</p>

    <h2>7. Cookies &amp; Tracking Technologies</h2>
    <p>The App itself does not use cookies, advertising identifiers, or analytics tracking technologies. This web page may use basic cookies or local storage only to remember simple page preferences (such as which section you last viewed).</p>

    <h2>8. Subscriptions &amp; Payments</h2>
    <p>Audio Sticker offers an optional premium subscription that unlocks longer recordings (up to 60 seconds, versus 30 seconds on the free plan) and removes the limit on how many stickers you can save. Where offered:</p>
    <ul>
      <li>Payments are processed by the Apple App Store or Google Play. We do not directly collect or store your payment card details.</li>
      <li>We receive subscription status and related purchase metadata from RevenueCat and the relevant app store to unlock premium features.</li>
      <li>Free trials, where offered, convert to a paid subscription unless cancelled before the trial ends, per the relevant app store's rules.</li>
      <li>Refunds and billing disputes are handled according to the Apple App Store's or Google Play's policies.</li>
      <li>You can manage or cancel subscriptions through your Apple ID or Google Play account settings.</li>
    </ul>

    <h2 id="third-party">9. Third-Party Services</h2>
    <p>Audio Sticker uses the following third-party services:</p>
    <ul>
      <li>Subscription management (RevenueCat)</li>
      <li>Payment processing operated by Apple (Apple App Store) and Google (Google Play), where premium features are offered</li>
    </ul>
    <p>No advertising, analytics, crash-reporting, or feedback SDKs are integrated in the App. These services operate under their own privacy policies. We recommend reviewing <a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">RevenueCat's Privacy Policy</a>, <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">Apple's Privacy Policy</a>, and <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a> (covers Google Play billing).</p>

    <h2>10. Your Rights &amp; Controls</h2>

    <p><strong>10.1 Access &amp; Control</strong></p>
    <p>Because Audio Sticker has no account, all of your recordings and saved stickers live on your device — you can play, rename, or delete them directly within the App at any time, and all of it is removed automatically when you uninstall the App.</p>

    <p><strong>10.2 Subscription Data</strong></p>
    <p>Since there is no account to delete, to request deletion of the anonymous subscriber record RevenueCat holds for your purchase history, contact us at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a>.</p>

    <p><strong>10.3 For EU/EEA &amp; UK Residents (GDPR)</strong></p>
    <p>If you are located in the European Union, European Economic Area, or United Kingdom, you have rights under the GDPR, including the right to access, rectify, erase, restrict processing, data portability, and to object to certain processing. You also have the right to lodge a complaint with a supervisory authority.</p>

    <p><strong>10.4 For California Residents (CCPA/CPRA)</strong></p>
    <p>If you are a California resident, you have rights under the CCPA and CPRA, including the right to know what personal information is collected and the right to request deletion. Audio Sticker does not sell or share personal information, and does not use any cross-context behavioral advertising.</p>

    <p>To exercise your privacy rights or ask questions, contact us at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a>. We aim to respond within 30 days.</p>

    <h2>11. Data Retention</h2>
    <p>On-device data (your recordings, imported audio, and saved stickers) is removed automatically when you uninstall the App. Subscription and purchase records are retained by RevenueCat and the relevant app store for as long as needed to administer your subscription and comply with legal, tax, and accounting obligations.</p>

    <h2>12. Children's Privacy</h2>
    <p>Audio Sticker is not directed at children under 13 years of age (or the applicable age of consent in your jurisdiction). We do not knowingly collect personal information from children. If we discover that we have collected personal information from a child without appropriate consent, we will take steps to delete it promptly.</p>
    <p>If you are a parent or guardian and believe your child has provided us with personal information, please contact us at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a>.</p>

    <h2>13. International Transfers</h2>
    <p>Information processed by our service providers (RevenueCat, Apple, Google) may be processed and stored in countries other than your own. Where data is transferred internationally, appropriate safeguards such as standard contractual clauses or equivalent mechanisms are applied by those providers as required by applicable law.</p>

    <h2>14. Legal Basis for Processing</h2>
    <p>Where applicable law requires a legal basis for processing personal data, we rely on one or more of the following:</p>
    <ul>
      <li><strong>Contractual necessity:</strong> To provide the premium subscriptions you request.</li>
      <li><strong>Legal obligations:</strong> To comply with applicable laws and regulations.</li>
      <li><strong>Legitimate interests:</strong> To secure the Services, prevent abuse, and support our business operations, balanced against your rights and interests.</li>
    </ul>

    <h2>15. Responsible Use Disclaimer</h2>
    <div className={s.warnBox}>
      <strong>Audio Sticker is a creative tool for making and sharing your own audio stickers.</strong> You are solely responsible for the audio you record, import, trim, modify, save, and share using the App, including making sure you have the right to use and share any voice, music, or other audio content involved. Do not use the App to record or share someone else's voice or copyrighted audio without their consent or the necessary rights.
    </div>

    <h2>16. Changes to This Policy</h2>
    <p>We may update this Privacy Policy from time to time — for example, if we add an analytics, crash-reporting, or advertising SDK in the future. Changes take effect upon posting, and we will update the "Last updated" date at the top of this page. For material changes that significantly affect your rights, we will provide notice through the App or other appropriate means. We encourage you to review this policy periodically.</p>

    <h2>17. Contact Us</h2>
    <p>If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:</p>
    <ul>
      <li><strong>Email:</strong> <a href="mailto:support@appaxislab.com">support@appaxislab.com</a></li>
      <li><strong>Developer:</strong> App Axis Lab</li>
    </ul>
    </section>

    <hr className={s.divider} />

    <section id="eula">
    <h1 >End User License Agreement (EULA)</h1>
    <p>
      This End User License Agreement ("Agreement") is a legal agreement between you ("User" or "you") and App Axis Lab ("Licensor", "we", "our", or "us") for the Audio Sticker mobile application (the "App"). By downloading, installing, or using the App, you agree to be bound by this Agreement. If you do not agree, do not download, install, or use the App.
    </p>

    <h2>1. License Grant</h2>
    <p>
      Subject to your compliance with this Agreement, we grant you a limited, non-exclusive, non-transferable, revocable license to install and use the App on devices you own or control, for your personal, non-commercial use, in accordance with this Agreement and applicable app store terms.
    </p>

    <h2>2. Restrictions</h2>
    <p>You agree not to:</p>
    <ul>
      <li>Copy, modify, adapt, or create derivative works of the App</li>
      <li>Reverse engineer, decompile, disassemble, or attempt to derive the source code of the App, except where expressly permitted by law</li>
      <li>Rent, lease, lend, sell, sublicense, or distribute the App or any part of it</li>
      <li>Remove, alter, or obscure any proprietary notices or labels on the App</li>
      <li>Use the App to record, import, or share any voice, music, or other audio content that you do not own or do not have the right or consent to use</li>
      <li>Use the App for any unlawful purpose, including harassment, impersonation, defamation, or infringement of another person's rights</li>
      <li>Interfere with or disrupt the App or its billing services</li>
      <li>Use automated systems or bots to access or use the App without our written consent</li>
    </ul>

    <h2>3. Intellectual Property</h2>
    <p>
      The App, including its design, illustrations, trademarks, software, and content, is owned by App Axis Lab or its licensors and is protected by copyright, trademark, and other intellectual property laws. This Agreement does not transfer any ownership rights to you.
    </p>

    <h2>4. Your Local Data</h2>
    <p>
      Audio Sticker does not create or require an account. Any audio recordings, imported files, and stickers you create in the App are stored locally on your device, and you are solely responsible for them and for the security of your device. Uninstalling the App removes this data and it cannot be recovered by us, since we never receive or store it.
    </p>

    <h2>5. Content Responsibility — Please Read</h2>
    <div className={s.warnBox}>
      <strong>You are solely responsible for the content of any audio you record, import, trim, apply effects to, save, or share using the App.</strong> This includes ensuring you have the necessary rights or consent to use any voice, music, or other copyrighted or personal audio content. App Axis Lab is not responsible for how you use the App's recording, editing, or sharing features, or for any audio content you create or distribute with it.
    </div>
    <p>
      You must use the App's recording and sharing features lawfully and must not use them to harass, defraud, impersonate, or infringe the rights or privacy of others.
    </p>

    <h2>6. Responsible Use</h2>
    <p>
      Audio Sticker is a creative tool to help you make and share your own audio stickers, and is not a substitute for professional legal advice on copyright or privacy matters related to audio content.
    </p>

    <h2>7. Device Security</h2>
    <p>
      Because the App stores recordings and stickers only on your device and does not use an account, you are solely responsible for securing your device (for example, with a lock screen or device encryption). Notify us at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a> promptly if you discover a security vulnerability in the App.
    </p>

    <h2>8. Permissions &amp; Device Access</h2>
    <p>
      The App may request access to your microphone (to record audio) and your device's file/document picker (to import audio you choose), to support the features described in our <a href="#privacy">Privacy Policy</a>. Audio Sticker does not request Location, Camera, or Contacts permissions. You may deny available permissions, but doing so may prevent certain features from working.
    </p>

    <h2>9. Billing &amp; Third-Party Services</h2>
    <p>
      Audio Sticker offers premium subscriptions. Payment and billing are processed by the Apple App Store or Google Play, with subscription status managed through RevenueCat. The App does not display advertising and does not integrate any advertising, analytics, or crash-reporting SDK. These services are governed by their own terms and privacy policies, and we are not responsible for their services, content, or practices.
    </p>

    <h2>10. Subscriptions &amp; In-App Purchases</h2>
    <p>
      Audio Sticker offers premium subscriptions that unlock longer recordings and remove the saved-sticker limit. Payment and billing are processed by the Apple App Store or Google Play, with subscription status managed through RevenueCat. Refunds and billing disputes are handled according to the applicable store's policies. We do not store your full payment card details.
    </p>
    <p>
      Free trials, if offered, convert to paid subscriptions unless cancelled before the trial ends, in accordance with the applicable store's rules.
    </p>

    <h2>11. Disclaimer of Warranties</h2>
    <p>
      THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE, OR THAT ANY RECORDING, TRIM, OR VOICE EFFECT WILL MEET YOUR EXPECTATIONS.
    </p>

    <h2>12. Limitation of Liability</h2>
    <p>
      TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, APP AXIS LAB AND ITS AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF DATA OR GOODWILL, ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE APP, INCLUDING ANY LOSS OF A RECORDING OR SAVED STICKER.
    </p>
    <p>
      OUR TOTAL LIABILITY FOR ANY CLAIM ARISING OUT OF OR RELATING TO THIS AGREEMENT OR THE APP SHALL NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID US FOR THE APP IN THE TWELVE (12) MONTHS BEFORE THE CLAIM, OR (B) FIFTY U.S. DOLLARS (USD $50), WHERE PERMITTED BY LAW.
    </p>

    <h2>13. Indemnification</h2>
    <p>
      You agree to indemnify and hold harmless App Axis Lab from any claims, damages, losses, liabilities, and expenses (including reasonable legal fees) arising from your use of the App, including any audio content you record, import, save, or share, or your violation of this Agreement or applicable law.
    </p>

    <h2>14. Termination</h2>
    <p>
      This license is effective until terminated. We may suspend or terminate your access to the App at any time if you breach this Agreement. Upon termination, you must cease all use of the App and delete all copies from your devices. You may terminate at any time by uninstalling the App. Sections that by their nature should survive termination will survive.
    </p>

    <h2>15. Changes to This Agreement</h2>
    <p>
      We may update this EULA from time to time. Continued use of the App after changes become effective constitutes acceptance of the revised Agreement. The "Last updated" date at the top of this page will reflect material revisions.
    </p>

    <h2>16. Governing Law &amp; Disputes</h2>
    <p>
      This Agreement is governed by the laws of the jurisdiction in which App Axis Lab operates, without regard to conflict-of-law principles, except where mandatory consumer protection laws in your country provide otherwise. Any dispute shall be resolved in the courts of that jurisdiction, unless applicable law requires a different forum.
    </p>

    <h2>17. Children</h2>
    <p>
      The App is not intended for children under 13 years of age (or the applicable age of consent in your jurisdiction). We do not knowingly collect personal information from children as described in our Privacy Policy.
    </p>

    <h2>18. App Stores (Apple App Store &amp; Google Play)</h2>
    <p>
      If you obtained the App through the Apple App Store or Google Play, you agree that Apple or Google, as applicable, is not a party to this Agreement and has no responsibility or liability with respect to the App. Your use of the relevant store is subject to that store's terms of service. This Agreement is between you and App Axis Lab only.
    </p>

    <h2>19. Severability &amp; Entire Agreement</h2>
    <p>
      If any provision of this Agreement is held invalid or unenforceable, the remaining provisions remain in full force. This Agreement, together with our Privacy Policy, constitutes the entire agreement between you and App Axis Lab regarding the App and supersedes prior understandings on the same subject.
    </p>

    <h2>20. Contact</h2>
    <p>
      For questions about this EULA, contact App Axis Lab at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a>.
    </p>
    </section>

        </div>
      </div>
    </PrivacyLayout>
  )
}
