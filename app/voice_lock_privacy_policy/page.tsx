import type { Metadata } from 'next'
import PrivacyLayout from '@/components/PrivacyLayout'
import s from '@/styles/privacy.module.css'

export const metadata: Metadata = {
  title: 'Voice Lock — Privacy Policy & EULA | App Axis Lab',
}

export default function VoiceLockPrivacyPolicy() {
  return (
    <PrivacyLayout
      appName="Voice Lock — Voice Unlock & Lock Screen"
      subtitle="Privacy Policy & End User License Agreement"
      lastUpdated="Last updated: December 3, 2026"
    >
      <div className={s.card}>
        <div className={s.privacyContent}>

    <p>
      This page contains the <a href="#privacy">Privacy Policy</a> and <a href="#eula">End User License Agreement (EULA)</a> for Voice Lock. By downloading, installing, or using the App, you agree to both documents.
    </p>

    <section id="privacy">
    <h1>Privacy Policy</h1>

    <h2>Scope</h2>
    <p>
      Welcome to Voice Lock&apos;s Privacy Policy. Your privacy is important to us. This Privacy Policy explains how App Axis Lab (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) collects, uses, stores, and shares your information when you use our Android voice-lock mobile application (the &quot;App&quot; or &quot;Services&quot;).
    </p>
    <p>
      If you do not agree with this Privacy Policy, please do not use our Services.
    </p>

    <h2>Overview</h2>
    <p>
      Voice Lock adds a voice-based lock layer to your Android phone. You can unlock with a spoken passphrase, lock the phone with a spoken command, and use a PIN, pattern, or fingerprint as a backup. The App also offers lock-screen themes and quotes, AI voice notes, and a daily check-in for bonus credits. No registration or sign-in is required. Your voiceprint, your unlock recordings, and your PIN or pattern stay on your device. We do not sell your personal information.
    </p>
    <div className={s.highlightBox}>
      <ul style={{ margin: 0 }}>
        <li><strong>No account is required</strong> — Voice Lock works without sign-in, email, or any user profile. The App uses an anonymous technical identifier only (Section 2.6).</li>
        <li><strong>Your voiceprint never leaves your device</strong> — the voice sample you record to set up voice unlock, the voiceprint made from it, and the audio captured each time you unlock are processed on your device only. They are never uploaded to us or to anyone else.</li>
        <li><strong>Your PIN and pattern stay on your device</strong> — they are stored only as a protected, one-way hash. We never receive them.</li>
        <li><strong>AI voice notes are the only feature that sends audio off your device</strong> — and only when you record a note and choose to process it (Section 2.4).</li>
        <li><strong>Ads are served by Google AdMob</strong> — Voice Lock displays ads. Google may collect certain data as described in Section 8.</li>
        <li><strong>We never sell your personal information.</strong></li>
      </ul>
    </div>

    <h2>1. What Voice Lock Does — and Does Not Do</h2>
    <p>Voice Lock is an app-level lock layer. It shows its own lock screen that asks for your voice passphrase, PIN, pattern, or fingerprint before you can use your phone through the App.</p>
    <div className={s.highlightBox}>
      <strong>Voice Lock does not replace your Android system lock screen.</strong> Your phone&apos;s own screen lock, and its security features, stay in place and remain your primary protection. Voice is a convenience factor, not a high-security biometric: a recording of your voice or a synthetic copy of it may be accepted. For this reason at least one backup lock (PIN, pattern, or fingerprint) is always kept turned on, and you should not rely on voice alone to protect sensitive information.
    </div>
    <p>The App is a convenience tool. It does not guarantee that your device cannot be accessed by someone else.</p>

    <h2>2. Information We Collect</h2>

    <div className={s.highlightBox}>
      <strong>Your voiceprint, your unlock audio, and your PIN or pattern are never transmitted to us.</strong> The information that does leave your device is limited to what is described in Sections 2.4 to 2.8 and the third-party services in Section 8.
    </div>

    <p><strong>2.1 Voice Unlock Data (On-Device Only)</strong></p>
    <p>To set up voice unlock, the App asks you to record your passphrase. From these recordings the App creates a <strong>voiceprint</strong> (a numerical representation of your voice) and stores it on your device, encrypted with a key held in the Android Keystore. Each time you try to unlock, the App listens through the microphone and compares what it hears with your voiceprint, entirely on your device. The audio is not saved and is not sent anywhere.</p>
    <p>A voiceprint can be considered biometric data under some laws. We ask for your explicit consent before you record it. You can delete it at any time by using &quot;Re-record&quot; in the App or by uninstalling the App. We do not use your voiceprint for any purpose other than unlocking your phone with the App.</p>

    <p><strong>2.2 PIN, Pattern, Fingerprint, and Lock Settings (On-Device Only)</strong></p>
    <p>Your PIN and pattern are stored only as a salted, one-way hash in protected storage on your device, together with the failed-attempt counter and lockout timer. If you enable fingerprint unlock, the App asks Android to check your fingerprint through the system&apos;s own prompt. The App never receives or stores your fingerprint; it only learns whether Android accepted it. Your lock settings, chosen language, theme, clock style, and any custom quote you write are also stored locally.</p>

    <p><strong>2.3 Wake Phrase and &quot;Lock My Phone Now&quot; Command</strong></p>
    <p>If you turn on the voice lock command (for example, saying &quot;Lock my phone now&quot;), the App may keep listening through the microphone while it runs in the background so it can detect the phrase. Detection happens on your device. Audio is analysed as it is captured, is not recorded or stored, and is not sent anywhere. While the App listens in the background, Android shows a persistent notification.</p>

    <p><strong>2.4 AI Voice Notes (Audio Sent to Our Servers)</strong></p>
    <p>If you use AI Voice Notes, the App records the note you choose to create. When you ask the App to process it, the audio is sent over an encrypted (HTTPS) connection to our servers, which forward it to third-party speech-to-text and language-model providers to produce a transcript, a summary, action items, and, if you request it, a translation. We do not store the audio on our servers after processing. The result is returned to your device and saved locally in the App. The providers process the content under their own terms and privacy policies. Please do not record information you do not want processed by these providers.</p>
    <p>If you use a feature that generates content from text you type (for example, an AI wallpaper, where offered), the text you enter is sent to our servers and to the provider that generates the result in the same way.</p>

    <p><strong>2.5 Notes and Content Stored on Your Device</strong></p>
    <p>Notes, transcripts, summaries, and your own quotes are stored in the App&apos;s private storage on your device. They are not synchronised to our servers. The App turns off Android&apos;s cloud backup for its data, so this information is not copied to your Google account backup.</p>

    <p><strong>2.6 Anonymous Identifier, Credits, and Check-In</strong></p>
    <p>So that we can provide credits for AI features, daily check-in rewards, and purchase status without asking you to register, the App signs in to our backend <strong>anonymously</strong> using Firebase. This creates a random identifier that is not linked to your name, email, or phone number. We store, against that identifier on our servers: your credit balance and the history of credit changes, your check-in streak, your time zone and language setting, your premium status, and timestamps of recent activity. These records are created and changed only by our servers.</p>
    <p>If you clear the App&apos;s data or uninstall and reinstall the App, a new identifier is created. Credits and check-in progress tied to the old identifier cannot be recovered. Premium purchases can be restored through Google Play.</p>

    <p><strong>2.7 Diagnostics and Usage Data</strong></p>
    <p>We use Firebase services (Crashlytics and Analytics) to receive crash reports and aggregate usage information, such as which screens are used, app version, device model, Android version, and the circumstances of a crash. Analytics is collected only where you have given consent or where the law does not require it. This data does not include your voice recordings, your voiceprint, your PIN or pattern, the text of your notes, or what you type into the App. To verify that requests come from a genuine copy of the App, Firebase App Check uses Google Play Integrity, which receives a device integrity token. See Section 8.</p>

    <p><strong>2.8 Billing Information</strong></p>
    <p>If you purchase a premium subscription or in-app purchase, payment is processed by the Google Play Store. We do not directly collect or store your payment card details. We receive subscription status and anonymous purchase identifiers, through RevenueCat, to unlock premium features.</p>

    <h2>3. How We Use Your Information</h2>
    <p>We use the information described above to:</p>
    <ul>
      <li>Verify your voice, PIN, pattern, or fingerprint and lock and unlock your phone through the App</li>
      <li>Detect your lock command and show the lock screen you have chosen</li>
      <li>Create transcripts, summaries, action items, and translations of voice notes you ask us to process</li>
      <li>Provide, count, and protect credits, check-in rewards, and premium access</li>
      <li>Show ads and measure their performance</li>
      <li>Prevent abuse, fraud, and use of the App by modified or non-genuine copies</li>
      <li>Fix crashes, improve stability, and understand how the App is used</li>
      <li>Show the App in your chosen language</li>
    </ul>
    <p>We do <strong>not</strong> use your voice data, your notes, or other on-device content for advertising profiling or automated decision-making.</p>

    <h2>4. How We Share Your Information</h2>
    <p>We do not share your personal information with third parties, except with the service providers described in Section 8 who help us operate the App (for example, Google Firebase, RevenueCat, and the speech and language providers that process voice notes), and where we are required to do so by law. We do not sell your personal information.</p>

    <h2>5. Permissions</h2>
    <p>Voice Lock requests the following permissions. Each is requested only when the related feature is needed, and you may deny any of them; the related feature will not work, but the rest of the App will.</p>
    <ul>
      <li><strong>Microphone (RECORD_AUDIO):</strong> Used to set up and verify voice unlock, to detect the lock command if you enable it, and to record voice notes.</li>
      <li><strong>Post Notifications (POST_NOTIFICATIONS — Android 13+):</strong> Used to show reminders and status notifications, including the notice shown while the App listens in the background.</li>
      <li><strong>Display over other apps and background operation:</strong> If you turn on the lock screen or the voice lock command, the App may ask for special access, such as showing its lock screen over other apps, running a foreground service with microphone access, or exemption from battery optimisation. These are requested only for those features and can be revoked in your device&apos;s Settings. Voice Lock does not use Android&apos;s Accessibility Service and does not use device-administrator rights.</li>
      <li><strong>Fingerprint (biometric):</strong> If you enable fingerprint as a backup lock, the App uses Android&apos;s system biometric prompt. The App never receives your fingerprint data.</li>
      <li><strong>Internet (INTERNET):</strong> Used for AI voice notes, credits, check-in, ads, purchases, and diagnostics.</li>
      <li><strong>Advertising ID (AD_ID):</strong> Used by Google AdMob as described in Section 8.</li>
      <li><strong>Billing (com.android.vending.BILLING):</strong> Used to offer premium purchases through Google Play.</li>
    </ul>

    <h2>6. Notifications</h2>
    <p>The App shows <strong>local notifications</strong> generated by your device, such as reminders and the status notice shown while the App is running in the background. They are not sent from our servers and contain no personal data. You can turn notifications off in your device&apos;s settings, although Android may require a persistent notice while the App listens in the background.</p>

    <h2>7. Subscriptions &amp; Payments</h2>
    <p>Voice Lock may offer a premium subscription or in-app purchases to unlock additional features. When you purchase:</p>
    <ul>
      <li>Payments are processed by the Google Play Store. We do not directly collect or store your payment card details.</li>
      <li>Purchases are managed through RevenueCat, which receives your anonymous identifier and purchase information to confirm your premium access. See <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">RevenueCat&apos;s Privacy Policy</a>.</li>
      <li>Free trials, if offered, convert to paid subscriptions unless cancelled before the trial ends.</li>
      <li>You can manage or cancel subscriptions through your Google Play account (<em>Google Play &gt; Profile &gt; Payments &amp; subscriptions &gt; Subscriptions</em>).</li>
      <li>Refunds and billing disputes are handled according to <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play&apos;s refund policy</a>.</li>
    </ul>

    <h2>8. Third-Party Services</h2>

    <p><strong>8.1 Google AdMob</strong></p>
    <p>Voice Lock displays advertisements, including rewarded ads that you can choose to watch for bonus credits, served by <strong>Google AdMob</strong>. AdMob may collect and use certain information from your device to serve relevant ads, including:</p>
    <ul>
      <li>Device identifiers (advertising ID, device model, OS version)</li>
      <li>Interaction data (ad impressions, clicks)</li>
      <li>Coarse location derived from your IP address</li>
      <li>IP address</li>
    </ul>
    <p>This data is collected and processed by Google under their own privacy policy. Where required by law (for example in the EU/EEA, UK, and Switzerland), the App asks for your consent through Google&apos;s consent form before ads are requested, and you can change your choice at any time in the App&apos;s settings where available. Ads are never shown on the lock screen while you are unlocking. For more information, see <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&apos;s Privacy Policy</a> and <a href="https://support.google.com/admob/answer/6128543" target="_blank" rel="noopener noreferrer">How Google uses data when you use our partners&apos; apps</a>.</p>

    <p><strong>8.2 Other Services</strong></p>
    <ul>
      <li><strong>Firebase (Google)</strong> — provides anonymous authentication, app verification (App Check with Google Play Integrity), our database and server functions, remote configuration, crash reporting, and usage analytics. See <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Privacy and Security in Firebase</a>.</li>
      <li><strong>RevenueCat</strong> — manages subscriptions and in-app purchase status. See <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">RevenueCat&apos;s Privacy Policy</a>.</li>
      <li><strong>Speech-to-text and language-model providers</strong> — process the voice notes (and any text you enter into an AI feature) that you ask the App to process, as described in Section 2.4. We send them only the content needed for that request.</li>
      <li><strong>Google Play</strong> — handles purchases and, if you choose to rate the App, your rating or review.</li>
    </ul>
    <p>No other third-party analytics, crash-reporting, or advertising SDKs are integrated into the App.</p>

    <h2>9. Data Security</h2>
    <p>Your voiceprint is encrypted with a key held in the Android Keystore. Your PIN and pattern are stored as salted one-way hashes, and the App limits the number of wrong attempts and applies increasing lockout delays. The App turns off Android cloud backup for its data. All communication between the App and our servers uses HTTPS (encryption in transit), and requests are accepted only from genuine copies of the App. Our servers never receive your voiceprint, unlock audio, PIN, or pattern, and we do not write them, the text of your notes, or your audio to logs. No method of electronic storage or transmission is completely secure, and we cannot guarantee absolute security. A rooted device, a modified device, or someone who already has your unlocked phone may be able to bypass the App&apos;s lock. Keep your Android system lock turned on.</p>

    <h2>10. Your Rights &amp; Controls</h2>

    <p><strong>10.1 Access &amp; Control</strong></p>
    <p>You can view and change your lock settings, themes, quotes, and notes directly within the App.</p>

    <p><strong>10.2 Delete Your Data</strong></p>
    <p>You can delete your voiceprint at any time with &quot;Re-record&quot; in the App, and you can delete your notes inside the App. Uninstalling the App permanently removes all locally stored data from your device, including your voiceprint, PIN and pattern hashes, settings, and notes. Records we hold against your anonymous identifier (Section 2.6) are removed automatically after a period of inactivity. You may also ask us to delete them by contacting us at the email address in Section 14. Because the identifier is anonymous, we may ask you for information from within the App so that we can find the right records.</p>

    <p><strong>10.3 Permissions</strong></p>
    <p>You can revoke any permission at any time through your device&apos;s Settings. Revoking a permission disables only the features that need it.</p>

    <p><strong>10.4 Ad Personalization</strong></p>
    <p>You can limit ad tracking through your device settings: on Android via <em>Settings &gt; Privacy &gt; Ads</em>. Where available, you can also update your ad consent in the App, and opt out of interest-based advertising through <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.</p>

    <p><strong>10.5 For EU/EEA &amp; UK Residents (GDPR)</strong></p>
    <p>If you are located in the European Union, European Economic Area, or United Kingdom, you have rights under the GDPR, including rights to access, rectify, erase, restrict, or object to processing of your personal data, and to withdraw consent at any time (for example, by deleting your voiceprint or changing your ad and analytics consent). Where we process your voiceprint or other special-category data, we do so on the basis of your explicit consent, and processing takes place on your device. Because your voiceprint, unlock audio, PIN, and pattern are never held by us, most rights over them are exercised directly on your device. For data processed by Google AdMob, Firebase, or RevenueCat, you may also contact those providers or use their privacy tools. You have the right to lodge a complaint with your local data protection authority. For questions, contact us at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a>.</p>

    <p><strong>10.6 For California Residents (CCPA/CPRA)</strong></p>
    <p>If you are a California resident, you have rights under the CCPA and CPRA. Voice Lock does not sell your personal information and does not share it for cross-context behavioural advertising except through the Google AdMob services described in Section 8, which you can limit as described in Section 10.4. Data stored locally on your device can be deleted inside the App or by uninstalling it. For other requests, contact us at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a>.</p>

    <h2>11. Data Retention</h2>
    <p>Your voiceprint, PIN and pattern hashes, settings, and notes are stored only on your device for as long as the App is installed or until you delete them. Audio you send for an AI voice note is not kept by us after it has been processed. Records tied to your anonymous identifier (credits, check-in, premium status, and short-lived request records) are kept while you use the App and are deleted automatically after a period of inactivity. Crash reports and diagnostics are kept by Google Firebase for a limited period (crash data for about 90 days) and then deleted. Uninstalling the App permanently deletes all App data from your device.</p>

    <h2>12. Children&apos;s Privacy</h2>
    <p>Voice Lock is not intended for users under 13 years of age (or the applicable age of consent in your jurisdiction). We do not knowingly collect personal information from children. If you are a parent or guardian and believe a child has used the App, please contact us at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a> and we will delete any related records we hold.</p>

    <h2>13. Changes to This Policy</h2>
    <p>We may update this Privacy Policy from time to time. Changes take effect upon posting, and we will update the &quot;Last updated&quot; date at the top of this page. For material changes that significantly affect your rights, we will provide notice through the App or other appropriate means, and we will ask for your consent again where the law requires it. We encourage you to review this policy periodically.</p>

    <h2>14. Contact Us</h2>
    <p>If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:</p>
    <ul>
      <li><strong>Email:</strong> <a href="mailto:support@appaxislab.com">support@appaxislab.com</a></li>
      <li><strong>Developer:</strong> App Axis Lab</li>
    </ul>
    </section>

    <hr />

    <section id="eula">
    <h1>End User License Agreement (EULA)</h1>
    <p>
      This End User License Agreement (&quot;Agreement&quot;) is a legal agreement between you (&quot;User&quot; or &quot;you&quot;) and App Axis Lab (&quot;Licensor&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) for the Voice Lock mobile application (the &quot;App&quot;). By downloading, installing, or using the App, you agree to be bound by this Agreement. If you do not agree, do not download, install, or use the App.
    </p>

    <h2>1. License Grant</h2>
    <p>
      Subject to your compliance with this Agreement, we grant you a limited, non-exclusive, non-transferable, revocable license to install and use the App on Android devices you own or control, for your personal, non-commercial use, in accordance with this Agreement and applicable app store terms.
    </p>

    <h2>2. Restrictions</h2>
    <p>You agree not to:</p>
    <ul>
      <li>Copy, modify, adapt, or create derivative works of the App</li>
      <li>Reverse engineer, decompile, disassemble, or attempt to derive the source code of the App, except where expressly permitted by law</li>
      <li>Rent, lease, lend, sell, sublicense, or distribute the App or any part of it</li>
      <li>Remove, alter, or obscure any proprietary notices or labels on the App</li>
      <li>Use the App for any unlawful purpose or in any way that violates applicable laws or regulations</li>
      <li>Use the App to lock, monitor, or restrict access to a device that you do not own or are not authorised to control, or to record or process another person&apos;s voice without their permission</li>
      <li>Attempt to bypass, tamper with, or interfere with the App&apos;s lock, credit, reward, advertising, or purchase systems, including by using modified copies of the App, automated tools, or repeated fake installations to obtain credits or rewards</li>
      <li>Submit content to the AI features that is illegal, infringes the rights of others, or that you do not have the right to use</li>
      <li>Interfere with or disrupt the App or connected systems</li>
      <li>Use automated systems or bots to access or use the App without our written consent</li>
    </ul>

    <h2>3. Intellectual Property</h2>
    <p>
      The App, including its design, trademarks, software, voice-recognition models, and content, is owned by App Axis Lab or its licensors and is protected by copyright, trademark, and other intellectual property laws. This Agreement does not transfer any ownership rights to you.
    </p>

    <h2>4. Your Data and Content</h2>
    <p>
      Your voiceprint, PIN and pattern hashes, settings, quotes, and notes are stored locally on your device, as described in our <a href="#privacy">Privacy Policy</a>. You keep ownership of the voice notes and other content you create. You grant us a limited license to process the content you submit to the AI features, solely to provide those features to you. You are responsible for maintaining your device&apos;s security and for having the right to process the content you choose to submit. Because the App has no account or cloud backup of lock data, we cannot recover your PIN, pattern, voiceprint, notes, credits, or check-in progress if you uninstall the App, clear its data, or lose your device.
    </p>

    <h2>5. Voice Lock Is Not a Replacement for Your System Lock</h2>
    <p>
      Voice Lock is an app-level lock layer. <strong>It does not replace your Android system lock screen</strong>, and it cannot prevent every way of accessing your device, including restarting the device, safe mode, the system lock path, a rooted or modified device, or someone who already has your unlocked phone. Voice recognition is a convenience feature, not a high-security biometric: it may wrongly accept another voice, a recording, or a synthetic copy of your voice, and it may wrongly reject you, for example in a noisy place or when you have a cold. At least one backup lock (PIN, pattern, or fingerprint) is always kept on. Keep your Android system lock turned on, choose a PIN or pattern that others cannot easily guess, and do not rely on the App alone to protect sensitive information.
    </p>

    <h2>6. Lock-Out, Emergencies, and Safe Use</h2>
    <p>
      You are responsible for remembering your backup PIN or pattern. If you forget it, we cannot reset or recover it for you, and you may need to uninstall the App or use your device&apos;s own recovery options, which may erase data. The App is designed so that emergency calls remain reachable from its lock screen, but you should not depend on the App for access in an emergency. Do not use the App in situations where being unable to unlock your device could put you or others at risk. Keep your device&apos;s own emergency features available.
    </p>

    <h2>7. AI Features and Content Disclaimer</h2>
    <p>
      Transcripts, summaries, action items, translations, and any other AI-generated output may be inaccurate, incomplete, or inappropriate. Review them before you rely on or share them. We do not guarantee that AI output is correct or suitable for any purpose, and AI features may be unavailable, limited, or changed at any time, including when you are offline or out of credits. Do not use AI features for medical, legal, financial, or other decisions that require professional advice.
    </p>

    <h2>8. Credits, Check-In, and Rewards</h2>
    <p>
      The App may give you AI credits through a daily allowance, a daily check-in, or by watching rewarded ads. Credits and rewards have no cash value, cannot be sold, transferred, or exchanged, and are tracked on our servers against an anonymous identifier. We may change the amounts, limits, or availability of credits at any time. Credits and check-in progress may be lost if you clear the App&apos;s data or reinstall it, and we cannot restore them. We may refuse, remove, or reverse credits obtained through abuse, error, or a breach of this Agreement.
    </p>

    <h2>9. Permissions &amp; Device Access</h2>
    <p>
      The App requests access to the microphone, notifications, and, for certain features, special access such as showing its lock screen over other apps, running in the background, and fingerprint verification through the Android system, to support the features described in our <a href="#privacy">Privacy Policy</a>. You may deny certain permissions, but related features may not function.
    </p>

    <h2>10. Advertising</h2>
    <p>
      Voice Lock displays ads served by Google AdMob. By using the App, you agree that ads may be displayed and that Google may collect certain data as described in Section 8 of our Privacy Policy and in <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&apos;s Privacy Policy</a>.
    </p>

    <h2>11. Subscriptions &amp; In-App Purchases</h2>
    <p>
      Voice Lock may offer a premium subscription or in-app purchases to unlock additional features. Payment and billing are processed by the Google Play Store, and purchase status is managed through RevenueCat. Prices are shown in the store before you buy. Refunds and billing disputes are handled according to the store&apos;s policies. We do not store your full payment card details.
    </p>
    <p>
      Free trials, if offered, convert to paid subscriptions unless cancelled before the trial ends, in accordance with the store&apos;s rules. You can manage or cancel a subscription in <em>Google Play &gt; Profile &gt; Payments &amp; subscriptions &gt; Subscriptions</em>.
    </p>
    <p>By subscribing, you confirm that you have read and agree to our <a href="https://appaxislab.com/voice_lock_privacy_policy#privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a href="https://appaxislab.com/voice_lock_privacy_policy#eula" target="_blank" rel="noopener noreferrer">End User License Agreement (EULA)</a>.</p>

    <h2>12. Disclaimer of Warranties</h2>
    <p>
      THE APP IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE, THAT THE APP WILL PREVENT UNAUTHORISED ACCESS TO YOUR DEVICE, THAT VOICE RECOGNITION WILL ALWAYS ACCEPT YOU OR REJECT OTHERS, OR THAT THE APP WILL WORK ON EVERY DEVICE, ANDROID VERSION, OR MANUFACTURER SOFTWARE. WE DO NOT WARRANT THAT AI OUTPUT IS ACCURATE OR COMPLETE.
    </p>

    <h2>13. Limitation of Liability</h2>
    <p>
      TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, APP AXIS LAB AND ITS AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, OR GOODWILL, ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE APP, INCLUDING ANY UNAUTHORISED ACCESS TO YOUR DEVICE OR DATA, BEING LOCKED OUT OF YOUR DEVICE, LOSS OF DATA, LOSS OF CREDITS, OR RELIANCE ON AI OUTPUT.
    </p>
    <p>
      OUR TOTAL LIABILITY FOR ANY CLAIM ARISING OUT OF OR RELATING TO THIS AGREEMENT OR THE APP SHALL NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID US FOR THE APP IN THE TWELVE (12) MONTHS BEFORE THE CLAIM, OR (B) FIFTY U.S. DOLLARS (USD $50), WHERE PERMITTED BY LAW.
    </p>

    <h2>14. Indemnification</h2>
    <p>
      You agree to indemnify and hold harmless App Axis Lab from any claims, damages, losses, liabilities, and expenses (including reasonable legal fees) arising from your use of the App, the content you submit, your use of the App on a device or voice you are not authorised to use, or your violation of this Agreement or applicable law.
    </p>

    <h2>15. Termination</h2>
    <p>
      This license is effective until terminated. We may suspend or terminate your access to the App at any time if you breach this Agreement. Upon termination, you must cease all use of the App and delete all copies from your devices. You may terminate at any time by uninstalling the App. Sections that by their nature should survive termination will survive.
    </p>

    <h2>16. Changes to This Agreement</h2>
    <p>
      We may update this EULA from time to time. Continued use of the App after changes become effective constitutes acceptance of the revised Agreement. The &quot;Last updated&quot; date at the top of this page will reflect material revisions.
    </p>

    <h2>17. Governing Law &amp; Disputes</h2>
    <p>
      This Agreement is governed by the laws of the jurisdiction in which App Axis Lab operates, without regard to conflict-of-law principles, except where mandatory consumer protection laws in your country provide otherwise. Any dispute shall be resolved in the courts of that jurisdiction, unless applicable law requires a different forum.
    </p>

    <h2>18. Children</h2>
    <p>
      The App is not intended for children under 13 years of age (or the applicable age of consent in your jurisdiction). We do not knowingly collect personal information from children as described in our Privacy Policy.
    </p>

    <h2>19. App Stores (Google)</h2>
    <p>
      If you obtained the App through Google Play, you agree that Google is not a party to this Agreement and has no responsibility or liability with respect to the App. Your use of Google Play is subject to Google&apos;s terms of service.
    </p>

    <h2>20. Severability &amp; Entire Agreement</h2>
    <p>
      If any provision of this Agreement is held invalid or unenforceable, the remaining provisions remain in full force. This Agreement, together with our Privacy Policy, constitutes the entire agreement between you and App Axis Lab regarding the App and supersedes prior understandings on the same subject.
    </p>

    <h2>21. Contact</h2>
    <p>
      For questions about this EULA, contact App Axis Lab at <a href="mailto:support@appaxislab.com">support@appaxislab.com</a>.
    </p>
    </section>
  

        </div>
      </div>
    </PrivacyLayout>
  )
}
