import {
  ArrowDown,
  ArrowUpRight,
  Gamepad2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";
import "@/styles/privacy.css";

const sections = [
  ["scope", "Who this covers"],
  ["hnefatafl", "Hnefatafl & game data"],
  ["information", "Information we handle"],
  ["purposes", "Why we use it"],
  ["analytics", "Google Analytics"],
  ["advertising", "AdMob & Google Ads"],
  ["choices", "Cookies & your choices"],
  ["sharing", "Sharing & transfers"],
  ["retention", "Retention & security"],
  ["children", "Children’s privacy"],
  ["rights", "Your rights"],
  ["delete-data", "Request data deletion"],
  ["contact", "Contact & updates"],
] as const;

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="privacy-section"
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export default function Privacy() {
  return (
    <div className="privacy-page studio-container">
      <header className="privacy-hero">
        <p className="privacy-kicker">
          <ShieldCheck size={17} aria-hidden="true" /> KAMROK / WEBSITE, APPS &
          GAMES
        </p>
        <h1>
          Privacy policy
          <span>
            Clear information.
            <br />
            Real choices.
          </span>
        </h1>
        <p className="privacy-lead">
          What we collect, why we use it, and what you can do about it. This
          notice covers our website and KAMROK apps and games that link here,
          including Hnefatafl.
        </p>
        <div className="privacy-meta">
          <span>
            Updated <time dateTime="2026-11-07">7 November 2026</time>
          </span>
          <a href="#delete-data">
            Request data deletion <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="privacy-summary" aria-label="Privacy at a glance">
        <div>
          <ShieldCheck aria-hidden="true" />
          <strong>Your information</strong>
          <p>
            We explain the data needed to run our services and the additional
            data used for analytics and advertising.
          </p>
        </div>
        <div>
          <Gamepad2 aria-hidden="true" />
          <strong>Your game</strong>
          <p>
            Features and data use depend on the app, platform and version you
            use. Local saves and online records are different.
          </p>
        </div>
        <div>
          <Mail aria-hidden="true" />
          <strong>A person to contact</strong>
          <p>
            For privacy questions or requests, email{" "}
            <a href="mailto:cormac@kamrok.com">cormac@kamrok.com</a>.
          </p>
        </div>
      </div>

      <div className="privacy-layout">
        <nav className="privacy-contents" aria-label="Privacy policy contents">
          <p>
            IN THIS NOTICE <ArrowDown size={14} aria-hidden="true" />
          </p>
          <ol>
            {sections.map(([id, title]) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="privacy-copy" aria-label="Privacy policy details">
          <Section id="scope" title="01 / Who this covers">
            <p>
              <strong>
                KAMROK is operated by Candy Shop Digital Ltd, based in Dundalk,
                County Louth, Ireland.
              </strong>{" "}
              We are responsible for the personal information we decide to
              collect and use through our own services. Cormac McCann is your
              privacy contact at{" "}
              <a href="mailto:cormac@kamrok.com">cormac@kamrok.com</a>.
            </p>
            <p>
              This notice applies to kamrok.com and to KAMROK-operated apps and
              games that link to it. References to analytics, advertising,
              accounts or online features apply where those services are enabled
              in the product and version you use. A feature described here is
              not necessarily available in every release.
            </p>
            <p>
              Client websites shown in our portfolio, external links and
              independently operated services have their own privacy notices.
              This policy does not replace those notices or the policies of your
              app store or device provider.
            </p>
          </Section>

          <Section id="hnefatafl" title="02 / Hnefatafl & game data">
            <p>
              Hnefatafl is our strategy board game. We use the information
              needed to provide its available game features, support players,
              understand technical problems and, in releases with advertising,
              deliver and measure ads.
            </p>
            <p>
              <strong>On-device play:</strong> settings, preferences and saved
              progress can be stored on your device. Data that stays only on
              your device is not automatically a record we can access or delete
              remotely. An advertising or analytics SDK can still send its own
              data even when a match is played locally.
            </p>
            <p>
              <strong>Accounts, cloud saves and online play:</strong> if your
              version offers these features and you use them, the service may
              process your player identifier, account details, saved progress
              and match information, such as moves and results. Details needed
              for a shared match may be visible to the other players. We do not
              treat optional online features as part of every installation.
            </p>
            <p>
              <strong>Analytics and ads:</strong> Google Analytics and Google
              AdMob are covered below. Their data can include app interactions,
              device or app identifiers, diagnostics and approximate location
              derived from network information. These identifiers can be
              personal data even when your name is not attached.
            </p>
            <div className="privacy-note">
              <strong>Need help with your game data?</strong>
              <p>
                Include “Hnefatafl” and your platform in your request. If you
                have a player or account identifier, include it so we can find
                the relevant record. Never send your password.{" "}
                <a href="#delete-data">See deletion options</a>.
              </p>
            </div>
          </Section>

          <Section id="information" title="03 / Information we handle">
            <dl className="privacy-data">
              <div>
                <dt>Information you provide</dt>
                <dd>
                  Your name, email address and the contents of messages you send
                  us, along with details you choose to provide for support or an
                  available account feature.
                </dd>
              </div>
              <div>
                <dt>Technical & service information</dt>
                <dd>
                  Network information such as IP address, browser or device
                  type, operating system, app version, language, service
                  requests, error reports and security events, where collected
                  by the service or its providers.
                </dd>
              </div>
              <div>
                <dt>Game information</dt>
                <dd>
                  Preferences, saves, player identifiers and match records,
                  depending on whether your game uses local storage or an online
                  feature.
                </dd>
              </div>
              <div>
                <dt>Analytics information</dt>
                <dd>
                  Page and screen views, sessions, feature interactions, device
                  characteristics, approximate region and app or browser
                  identifiers, where analytics is enabled and permitted.
                </dd>
              </div>
              <div>
                <dt>Advertising information</dt>
                <dd>
                  Ad impressions, clicks, video interactions, advertising or app
                  identifiers where available, approximate location, diagnostics
                  and information used to detect invalid traffic or fraud.
                </dd>
              </div>
            </dl>
            <p>
              The contact form on kamrok.com opens a draft in your email app.{" "}
              <strong>The website does not send that draft for you.</strong> We
              receive your message only if you choose to send it. Your email
              provider handles the draft and delivery under its own terms.
            </p>
            <p>
              Please avoid sending sensitive personal information or information
              about another person unless it is necessary for your request.
            </p>
          </Section>

          <Section id="purposes" title="04 / Why we use it">
            <ul>
              <li>
                <strong>Providing a service:</strong> running requested app
                features, handling an enquiry, delivering agreed work and
                responding to support requests. Our legal basis is taking steps
                at your request before a contract or performing a contract,
                where applicable.
              </li>
              <li>
                <strong>Keeping things working:</strong> investigating faults,
                protecting services and preventing abuse. We rely on our
                legitimate interests where appropriate, considering the impact
                on your rights.
              </li>
              <li>
                <strong>Analytics and advertising:</strong> understanding usage,
                measuring campaigns and delivering ads. We obtain consent for
                optional tracking and personalisation where required. Other
                permitted processing, such as proportionate security or fraud
                prevention, depends on its purpose and the applicable law.
              </li>
              <li>
                <strong>Legal responsibilities:</strong> meeting record-keeping
                requirements and responding to valid legal requests.
              </li>
            </ul>
            <p>
              Where we rely on consent, you can withdraw it. Withdrawal applies
              going forward and does not make earlier lawful processing
              unlawful. You can also object to processing based on legitimate
              interests.
            </p>
          </Section>

          <Section id="analytics" title="05 / Google Analytics">
            <p>
              Where enabled, we use Google Analytics on the web and Google
              Analytics for Firebase in apps to understand how people use our
              services. This helps us see which pages or features are useful and
              where an experience needs improvement.
            </p>
            <p>
              Depending on the integration and your choices, Google can process
              usage events, session information, cookies or app-instance
              identifiers, device details and approximate location. We do not
              intentionally send the contents of your emails, passwords or other
              directly identifying form content as analytics events.
            </p>
            <p>
              Optional analytics tracking is subject to consent where required.
              Google’s{" "}
              <a href="https://support.google.com/analytics/answer/6004245?hl=en">
                Analytics data safeguarding information
              </a>{" "}
              explains its handling of analytics data. Its{" "}
              <a href="https://tools.google.com/dlpage/gaoptout">
                browser opt-out add-on
              </a>{" "}
              is an additional control for supported browsers; it does not
              control analytics inside a mobile app.
            </p>
          </Section>

          <Section id="advertising" title="06 / AdMob & Google Ads">
            <h3>Advertising inside our apps and games</h3>
            <p>
              In ad-supported releases, we use <strong>Google AdMob</strong> to
              display and measure advertising. Formats depend on the release and
              can include banners, interstitials or optional rewarded ads. An
              optional reward is explained in the game before you choose to
              watch the relevant ad.
            </p>
            <p>
              The Google Mobile Ads SDK can collect or share IP addresses,
              device and app identifiers, product interactions and diagnostic
              information. This supports ad delivery, measurement and fraud
              prevention. Available identifiers and personalisation depend on
              your device, settings, permissions and consent.
            </p>
            <p>
              Google and the advertising providers involved in an ad request may
              process data under their own policies. Where a consent message
              applies, it identifies relevant purposes and providers. Read{" "}
              <a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">
                Google’s Mobile Ads SDK data disclosure
              </a>{" "}
              and{" "}
              <a href="https://policies.google.com/technologies/partner-sites">
                how Google uses information from partner sites and apps
              </a>
              .
            </p>
            <h3>Personalised and non-personalised ads</h3>
            <p>
              Personalised ads use information about interests or past activity
              when permitted. Non-personalised ads use context, which can
              include the app content and approximate location.{" "}
              <strong>
                Non-personalised does not mean no data collection.
              </strong>{" "}
              Identifiers or storage may still be used for reporting, limiting
              how often an ad appears or preventing fraud, and consent may still
              be required. See{" "}
              <a href="https://support.google.com/admob/answer/7676680?hl=en">
                Google’s explanation of non-personalised ads
              </a>
              .
            </p>
            <h3>Promoting KAMROK through Google Ads</h3>
            <p>
              Where we run Google Ads campaigns and enable measurement, Google
              Ads helps us understand whether an advert leads to a visit or an
              action such as an enquiry. Relevant tags can process cookies,
              identifiers, page visits and conversion events, subject to consent
              and settings where required. Campaign measurement is separate from
              the ads displayed inside a game. Read{" "}
              <a href="https://policies.google.com/technologies/ads">
                Google’s advertising information
              </a>
              .
            </p>
          </Section>

          <Section id="choices" title="07 / Cookies & your choices">
            <p>
              Our website and apps can use cookies or similar storage for
              essential functions, preferences, analytics and advertising.
              Essential storage supports a service you request. Optional
              tracking requires your consent where applicable, including under
              relevant rules in the EEA, UK and Switzerland.
            </p>
            <ul>
              <li>
                <strong>Website choices:</strong> use the consent controls shown
                when optional tracking is offered. Your browser can also block
                or clear cookies and site storage. Clearing storage can remove
                preferences and cause a consent request to appear again.
              </li>
              <li>
                <strong>In-app choices:</strong> use the privacy or consent
                options provided in the relevant app release to review or
                withdraw choices. Where required, the app provides access to
                those options after your initial decision.
              </li>
              <li>
                <strong>Android:</strong> your device’s privacy and advertising
                settings offer controls over the advertising ID and ad
                personalisation. Availability and wording vary by Android
                version.
              </li>
              <li>
                <strong>Apple platforms:</strong> where an iOS release requests
                permission for tracking, you can allow or refuse it and change
                your choice in the device’s tracking settings. This permission
                is separate from other consent choices.
              </li>
              <li>
                <strong>Google account:</strong>{" "}
                <a href="https://myadcenter.google.com/">My Ad Center</a> offers
                controls for advertising associated with Google services and
                your account.
              </li>
            </ul>
            <p>
              Refusing personalisation does not necessarily remove advertising.
              Resetting an advertising ID does not delete an account, support
              messages or every record held by an advertising provider. This
              policy page explains your choices; visiting it alone does not
              change the consent stored in a different app.
            </p>
          </Section>

          <Section id="sharing" title="08 / Sharing & international transfers">
            <p>
              We use service providers for functions such as hosting, email,
              technical operations, analytics and advertising. They receive
              information needed for their role. Google receives relevant data
              when its services are enabled; its handling is explained in the{" "}
              <a href="https://policies.google.com/privacy">
                Google Privacy Policy
              </a>{" "}
              and the product-specific links above.
            </p>
            <p>
              We may disclose information when required by law, to protect legal
              rights or service security, or in connection with a business
              transfer, subject to appropriate safeguards. Information shared
              with another player through an online feature is limited to that
              feature’s operation.
            </p>
            <p>
              Providers may process information outside Ireland or the European
              Economic Area. Where a transfer is subject to data-protection
              restrictions, the applicable safeguards can include an adequacy
              decision or approved contractual protections. Contact us to ask
              about safeguards relevant to your data.
            </p>
          </Section>

          <Section id="retention" title="09 / Retention & security">
            <p>
              We keep personal information for as long as needed for the purpose
              it was collected, including providing the service, resolving
              support issues, meeting legal obligations and addressing fraud or
              disputes. The period depends on the type of record, your
              relationship with us and any applicable legal requirement.
            </p>
            <p>
              On-device storage follows your device and app settings. Analytics
              and advertising providers apply the retention rules of the
              relevant product and configuration. Deletion from active systems
              may not remove a record immediately from backups; retained copies
              remain subject to their applicable retention and access controls.
            </p>
            <p>
              We take reasonable technical and organisational measures to
              protect information. No internet service or device can be
              guaranteed completely secure. Contact us if you believe
              information connected with our services has been exposed or
              misused.
            </p>
          </Section>

          <Section id="children" title="10 / Children’s privacy">
            <p>
              The intended audience and age rating are described in the relevant
              app-store listing. A game’s availability does not mean that every
              online or advertising feature is suitable for every age.
            </p>
            <p>
              Where a release is directed to children, or we know a player is a
              child, age-appropriate restrictions apply. We do not use
              behavioural personalised advertising for those children.
              Advertising and analytics must follow the applicable age, consent
              and platform requirements.
            </p>
            <p>
              A parent or guardian who believes their child has provided
              personal information inappropriately can contact us. Include the
              app name and enough detail to investigate, without sending
              unnecessary information about the child.
            </p>
          </Section>

          <Section id="rights" title="11 / Your rights">
            <p>
              Depending on the law and circumstances, you can request access to
              your personal information, correction, deletion, restriction of
              processing or a portable copy. You can object to certain
              processing, including direct marketing, and withdraw consent where
              it is the basis for processing.
            </p>
            <p>
              Email{" "}
              <a href="mailto:cormac@kamrok.com?subject=Privacy%20request">
                cormac@kamrok.com
              </a>{" "}
              to exercise these rights. We may need proportionate information to
              verify your identity and locate your records. We respond within
              the applicable legal time limit, normally one month for GDPR
              requests, and explain any lawful extension or reason a request
              cannot be fulfilled.
            </p>
            <p>
              You can raise a concern with Ireland’s{" "}
              <a href="https://www.dataprotection.ie/">
                Data Protection Commission
              </a>
              , or your local supervisory authority where applicable. The DPC
              also explains{" "}
              <a href="https://www.dataprotection.ie/en/individuals/rights-individuals-under-general-data-protection-regulation">
                your data-protection rights
              </a>
              .
            </p>
          </Section>

          <Section id="delete-data" title="12 / Request data deletion">
            <div className="privacy-request">
              <p className="privacy-kicker">
                HNEFATAFL & OTHER KAMROK SERVICES
              </p>
              <h3>Your data. Your request.</h3>
              <p>
                Email us to request deletion of personal information we hold for
                your app, game or website interaction. You do not need to
                install the app to send a request.
              </p>
              <a
                className="privacy-request-link"
                href="mailto:cormac@kamrok.com?subject=KAMROK%20app%20data%20deletion%20request"
              >
                Request deletion by email{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <ol>
              <li>
                Tell us the app or service name, your platform and what you want
                deleted.
              </li>
              <li>
                Include the email address or player identifier associated with a
                relevant account, if you have one. Never include a password.
              </li>
              <li>
                We check the request, explain what can be removed and tell you
                about any information we must retain and why.
              </li>
            </ol>
            <p>
              <strong>Local saves:</strong> use an available in-app reset or
              your operating system’s app-data controls. Removing an app may
              remove local data, but does not necessarily remove cloud saves,
              accounts or device backups. Ask us about server-held information
              separately.
            </p>
            <p>
              <strong>Google-held information:</strong> our deletion process
              covers records we control. Google’s privacy tools and applicable
              request process cover records Google controls independently.
              Changing ad consent or resetting an advertising ID is not the same
              as making a deletion request.
            </p>
          </Section>

          <Section id="contact" title="13 / Contact & updates">
            <p>
              For questions, requests or concerns, contact{" "}
              <strong>
                Cormac McCann, KAMROK / Candy Shop Digital Ltd, Dundalk, County
                Louth, Ireland
              </strong>
              , at <a href="mailto:cormac@kamrok.com">cormac@kamrok.com</a>.
            </p>
            <p>
              We update this policy when our services or data practices change.
              The date at the top identifies the latest revision. Where a change
              needs a further notice or a new consent choice, we provide it
              through the relevant service.
            </p>
            <a className="privacy-back" href="#studio-content">
              Back to top ↑
            </a>
          </Section>
        </article>
      </div>
    </div>
  );
}
