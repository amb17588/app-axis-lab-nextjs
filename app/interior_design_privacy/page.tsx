import type { Metadata } from 'next'
import PrivacyLayout from '@/components/PrivacyLayout'
import s from '@/styles/privacy.module.css'

export const metadata: Metadata = {
  title: 'AI Interior Design — Privacy Policy & EULA | App Axis Lab',
}

export default function InteriorDesignPrivacy() {
  return (
    <PrivacyLayout
      appName="AI Interior Design"
      subtitle="Privacy Policy & End User License Agreement"
      lastUpdated="Last updated: December 14, 2026"
    >
      <div className={s.card}>
        <div className={s.privacyContent}>

    <p>
      This page contains the <a href="#privacy">Privacy Policy</a> and <a href="#eula">End User License Agreement (EULA)</a> for AI Interior Design. By downloading, installing, or using the App, you agree to both documents.
    </p>


  <section id="privacy">
    <h1>Privacy Policy</h1>
    <h2 id="privacy-overview">1. Overview</h2>
      <p>
        AI Interior Design (&quot;the App&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is developed by App Axis Lab (&quot;the
        Developer&quot;). The App lets you photograph a room, exterior, or garden, select a design style,
        and receive an AI-generated redesign, along with targeted editing tools (furniture
        replacement, furniture cleanup, wall &amp; floor restyling) and an AI chat assistant for
        interior, exterior, garden, and lighting advice.
      </p>
      <p>
        This Privacy Policy explains what information the App collects, how it is used, and which
        third-party services it relies on. By installing or using the App, you agree to this Privacy
        Policy and to the <a href="#eula">End User License Agreement</a> below.
      </p>
      <p>
        The App does not require you to create an account or sign in. You are identified only by an
        anonymous installation identifier generated on first launch.
      </p>
    <h2 id="privacy-info-we-collect">2. Information We Collect</h2>
      <h3>2.1 Information you provide directly</h3>
      <ul>
        <li><strong>Photos</strong> you select or capture to redesign a room, exterior, or garden, or to use with the furniture/wall/floor editing tools.</li>
        <li><strong>Chat messages</strong> you send to the AI Assistant (interior, outdoor, garden, and lighting specialists).</li>
        <li><strong>Style and preference selections</strong> you make while using the redesign wizard or editing tools (e.g. chosen design style, room category, target elements).</li>
      </ul>
      <h3>2.2 Information collected automatically</h3>
      <ul>
        <li><strong>Anonymous installation ID</strong> — generated on first launch and used to identify your device to our backend for quota tracking and entitlement checks, without identifying you personally.</li>
        <li><strong>Usage and diagnostic data</strong> — app opens, screens viewed, features used, generation requests, and crash/error reports, collected via Firebase Analytics and Firebase Crashlytics (see Section 3).</li>
        <li><strong>Device and app integrity signals</strong> — collected via Firebase App Check (Play Integrity on Android) to verify that requests to our backend come from a genuine, unmodified copy of this App rather than a bot or tampered client.</li>
        <li><strong>Advertising identifiers</strong> — on Android, the Google Advertising ID (<code>AD_ID</code> permission); on iOS, the IDFA, only if you grant App Tracking Transparency permission (see Section 5).</li>
      </ul>
      <h3>2.3 Information we do not collect</h3>
      <ul>
        <li>We do not require or collect your name, email address, or phone number to use the App.</li>
        <li>We do not collect precise GPS location.</li>
        <li>We do not access your contacts, calendar, or SMS.</li>
      </ul>
    <h2 id="privacy-third-parties">3. Third-Party Services</h2>
      <p>The App integrates the following third-party services to provide its features. Each operates under its own privacy policy, linked below.</p>
      <ul>
<li><strong>Our AI backend (operated by App Axis Lab)</strong> — Generates redesigned images and powers the AI chat assistant. <em>Data involved:</em> Photos you submit, chat text, anonymous installation ID. Photos and chat content are processed to generate a response and are not stored by our backend after the request completes.</li>
<li><strong>Google Firebase Analytics</strong> — Understand feature usage and app performance. <em>Data involved:</em> Usage events, device/app info, advertising identifier (where permitted)</li>
<li><strong>Google Firebase Crashlytics</strong> — Diagnose and fix crashes. <em>Data involved:</em> Crash logs, device info, app state at time of crash</li>
<li><strong>Google Firebase App Check</strong> — Verify requests originate from a genuine app install. <em>Data involved:</em> Device integrity attestation (Play Integrity)</li>
<li><strong>Google Firebase Remote Config</strong> — Control feature rollout and ad behavior remotely. <em>Data involved:</em> Anonymous config-fetch requests; no personal data</li>
<li><strong>Google AdMob &amp; Google Mobile Ads mediation</strong> — Display in-app advertising. <em>Data involved:</em> See Section 5</li>
<li><strong>RevenueCat &amp; your app-store account</strong> — Process subscription purchases and manage entitlements. <em>Data involved:</em> See Section 6</li>
</ul>
      <p>
        Links to each provider&apos;s privacy policy:
        <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Firebase</a>,
        <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Ads/AdMob</a>,
        <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">RevenueCat</a>.
      </p>
    <h2 id="privacy-photos">4. Your Photos &amp; Generated Designs</h2>
      <ul>
        <li>Photos you select for a redesign or edit are uploaded to our backend solely to generate your requested result (a redesigned image, an inpainted furniture/wall/floor edit).</li>
        <li><strong>We do not permanently store your photos or generated images on our servers.</strong> Once a generation job completes and the result is returned to your device, it is not retained by our backend.</li>
        <li>Saved designs you see under &quot;My Designs&quot; in the App are stored locally on your device, not in our cloud.</li>
        <li>Photos and generated images may be transiently processed by the underlying AI model provider(s) our backend uses to fulfill your request. We do not control, and are not responsible for, those providers&apos; own data-handling practices beyond the scope of processing your request.</li>
        <li>Do not submit photos containing other identifiable people without their consent, or any content you do not have the right to use.</li>
      </ul>
    <h2 id="privacy-ads">5. Advertising</h2>
      <p>
        The App displays advertising via Google AdMob. To maximize ad fill and relevance, AdMob uses
        mediation to request ads from additional ad networks, which may include:
      </p>
      <ul>
        <li>AppLovin</li>
        <li>Meta Audience Network</li>
        <li>Unity Ads</li>
        <li>Pangle (ByteDance)</li>
        <li>Mintegral</li>
        <li>Vungle (Liftoff)</li>
      </ul>
      <p>
        Each of these networks may collect device identifiers, approximate location (derived from IP,
        not GPS), and app usage data to serve and measure advertising, and may use this data
        consistent with their own privacy policies. On iOS, these networks&apos; ability to use your
        advertising identifier (IDFA) for tracking across apps is subject to your choice in the App
        Tracking Transparency prompt; you may decline tracking at any time via your device&apos;s Settings.
        On Android, you can reset or opt out of interest-based advertising in your device&apos;s Google
        Settings.
      </p>
      <p>
        Interstitial ads may appear after the splash screen and after the subscription paywall flow;
        this behavior is controlled remotely and can be enabled or disabled without an app update.
      </p>
    <h2 id="privacy-purchases">6. Subscriptions &amp; Purchases</h2>
      <ul>
        <li>The App offers optional premium subscriptions/purchases, processed through the Apple App Store or Google Play Store billing systems and managed via RevenueCat.</li>
        <li>We do not receive or store your payment card details — these are handled entirely by Apple/Google.</li>
        <li>RevenueCat receives your anonymous installation ID and purchase/subscription status (active plan, renewal date, entitlement) to determine your access level within the App.</li>
        <li>A limited number of free AI generations/chat messages are available without a subscription, shared across all generation features and the AI Assistant chat.</li>
        <li>Subscriptions auto-renew unless cancelled at least 24 hours before the renewal date, through your app store account settings.</li>
      </ul>
    <h2 id="privacy-children">7. Children&apos;s Privacy</h2>
      <p>
        The App is not directed at children under 13 (or the minimum age of digital consent in your
        jurisdiction) and we do not knowingly collect personal information from children. If you
        believe a child has provided us with personal information, contact us using the details in
        <a href="#contact">Contact Us</a> and we will take steps to delete it.
      </p>
    <h2 id="privacy-rights">8. Your Rights &amp; Choices</h2>
      <p>Depending on your location, you may have rights under laws such as the GDPR (EEA/UK) or CCPA/CPRA (California), including the right to:</p>
      <ul>
        <li>Request access to, correction of, or deletion of your data;</li>
        <li>Object to or restrict certain processing, including advertising-related data use;</li>
        <li>Withdraw consent for tracking at any time (App Tracking Transparency on iOS; Google ad-settings on Android);</li>
        <li>Request a copy of your data in a portable format.</li>
      </ul>
      <p>
        Because the App does not require an account, most requests can be satisfied by uninstalling
        the App (which removes locally stored designs and preferences) and contacting us to request
        deletion of any backend-side records tied to your installation ID. To exercise these rights,
        contact us using the details in <a href="#contact">Contact Us</a>.
      </p>
    <h2 id="privacy-retention">9. Data Retention &amp; Security</h2>
      <ul>
        <li>Photos and chat content submitted for AI processing are not retained after your request completes (see Section 4).</li>
        <li>Analytics, crash, and usage data are retained by Firebase per Google&apos;s standard retention windows, and may be retained in aggregate/anonymized form for longer.</li>
        <li>Subscription/entitlement records are retained for as long as needed to provide the service and comply with financial/legal obligations.</li>
        <li>We use industry-standard safeguards (encrypted transport, backend access controls, app integrity attestation via App Check) to protect data in transit and at rest, but no method of transmission or storage is 100% secure.</li>
      </ul>
    <h2 id="privacy-transfers">10. International Data Transfers</h2>
      <p>
        Our service providers (Google Firebase, Google AdMob and its mediation partners, RevenueCat,
        and our AI backend&apos;s infrastructure) may process data in countries other than your own,
        including the United States. Where required, we rely on appropriate safeguards such as
        Standard Contractual Clauses for such transfers.
      </p>
    <h2 id="privacy-changes">11. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time to reflect changes in the App&apos;s features
        or legal requirements. Material changes will be reflected by updating the &quot;Last updated&quot; date
        above. Continued use of the App after a change constitutes acceptance of the revised policy.
      </p>
  </section>
  <section id="eula">
    <h1>End User License Agreement (EULA)</h1>
    <p>
      This is the End User License Agreement for AI Interior Design. It governs your use of the App
      and works together with the <a href="#privacy">Privacy Policy</a> above. By installing or using
      the App, you agree to the terms below.
    </p>
    <h2 id="eula-license">1. License Grant</h2>
      <p>
        Subject to your compliance with this Agreement, App Axis Lab grants you a limited,
        non-exclusive, non-transferable, revocable license to download, install, and use the App on
        devices you own or control, solely for your personal, non-commercial use.
      </p>
    <h2 id="eula-restrictions">2. Restrictions</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Reverse engineer, decompile, or disassemble the App, except where permitted by applicable law;</li>
        <li>Modify, rent, lease, sell, distribute, or create derivative works based on the App;</li>
        <li>Use the App to generate, upload, or submit unlawful, infringing, defamatory, or harmful content, or images of other identifiable people without consent;</li>
        <li>Attempt to circumvent usage quotas, subscription checks, or any security or integrity mechanism in the App;</li>
        <li>Use automated means (bots, scripts) to access or interact with the App or its backend.</li>
      </ul>
    <h2 id="eula-ip">3. Intellectual Property</h2>
      <p>
        The App, including its design, graphics, code, and the AI Interior Design name and branding,
        is the property of App Axis Lab and its licensors and is protected by copyright, trademark,
        and other intellectual property laws. No rights are granted to you other than the limited
        license in Section 1.
      </p>
    <h2 id="eula-content">4. Generated Content</h2>
      <p>
        You retain ownership of the photos you submit. You are granted a license to use the
        AI-generated redesigns and edits produced from your submissions for your personal use. Because
        results are generated by AI models, we do not guarantee that any generated image will be
        accurate, suitable, or free of artifacts, and generated content should not be relied upon as
        professional architectural, interior design, or structural advice.
      </p>
    <h2 id="eula-platforms">5. Subscriptions &amp; App Store Terms</h2>
      <p>
        Paid features are governed by the subscription terms presented at the time of purchase and by
        your app store&apos;s own terms of service, which take precedence over this Agreement for billing,
        refunds, and cancellation:
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">Apple Standard EULA</a>
        /
        <a href="https://play.google.com/intl/en-us/about/play-terms/" target="_blank" rel="noopener noreferrer">Google Play Terms of Service</a>.
      </p>
    <h2 id="eula-warranties">6. Disclaimer of Warranties</h2>
      <p>
        THE APP IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR
        IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR
        NON-INFRINGEMENT. WE DO NOT WARRANT THAT AI-GENERATED RESULTS WILL MEET YOUR EXPECTATIONS OR
        BE ERROR-FREE.
      </p>
    <h2 id="eula-liability">7. Limitation of Liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, APP AXIS LAB SHALL NOT BE LIABLE FOR ANY
        INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE
        APP, INCLUDING ANY DECISIONS MADE BASED ON AI-GENERATED DESIGN SUGGESTIONS.
      </p>
    <h2 id="eula-indemnification">8. Indemnification</h2>
      <p>
        You agree to indemnify and hold App Axis Lab harmless from any claims, damages, or expenses
        arising from your misuse of the App or your violation of this Agreement.
      </p>
    <h2 id="eula-age">9. Age Requirement</h2>
      <p>
        You must be at least 13 years old (or the minimum age of digital consent in your jurisdiction)
        to use the App. By using the App, you represent that you meet this requirement.
      </p>
    <h2 id="eula-updates">10. Updates to the App</h2>
      <p>
        We may release updates to the App to add features, fix issues, or maintain compatibility. Some
        updates may be required to continue using the App.
      </p>
    <h2 id="eula-termination">11. Termination</h2>
      <p>
        This license is effective until terminated. It terminates automatically if you fail to comply
        with any term of this Agreement, or if you uninstall the App. Upon termination, you must cease
        all use of the App.
      </p>
    <h2 id="eula-export">12. Export Compliance</h2>
      <p>
        You agree to comply with all applicable export and re-export control laws and regulations in
        your use of the App.
      </p>
    <h2 id="eula-assignment">13. Assignment</h2>
      <p>
        You may not assign or transfer this Agreement without our prior written consent. We may assign
        this Agreement without restriction, including in connection with a merger, acquisition, or
        sale of assets.
      </p>
    <h2 id="eula-severability">14. Severability &amp; Entire Agreement</h2>
      <p>
        If any provision of this Agreement is found unenforceable, the remaining provisions will
        remain in full effect. This Agreement, together with the Privacy Policy above, constitutes the
        entire agreement between you and App Axis Lab regarding the App and supersedes any prior
        agreements on this subject.
      </p>
    <h2 id="eula-law">15. Governing Law</h2>
      <p>
        This Agreement is governed by the laws of the jurisdiction in which App Axis Lab operates,
        without regard to conflict-of-laws principles, except where mandatory consumer-protection laws
        of your own jurisdiction apply.
      </p>
  </section>
  <section id="contact">
    <h2>Contact Us</h2>
    <p>If you have questions about the <a href="#privacy">Privacy Policy</a>, the <a href="#eula">EULA</a>, or wish to exercise a data-rights request, contact us at:</p>
    <p>
      App Axis Lab<br />
      Email: <a href="mailto:support@appaxislab.com">support@appaxislab.com</a><br />
      Website: <a href="https://appaxislab.com" target="_blank" rel="noopener noreferrer">appaxislab.com</a>
    </p>
  </section>

        </div>
      </div>
    </PrivacyLayout>
  )
}
