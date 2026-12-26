/* eslint-disable @typescript-eslint/no-explicit-any */
import Container from "../../components/Reusable/Container/Container";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Who we are",
      content: [
        {
          type: "p",
          text: '[www.astrotitan.com] ("we", "us", "our") is operated by [Element Value Pvt. Ltd.], a [company/LLP/sole proprietorship] registered in [India], with its registered office at [Full Address]. We provide astrology services including [horoscopes, birth chart (kundli) reports, compatibility/matchmaking, numerology, tarot, and live consultations with astrologers] through [www.astrotitan.com] and [our mobile app] (together, the "Services").',
        },
        {
          type: "p",
          text: "For the purposes of the DPDP Act, we are the Data Fiduciary for the personal data described in this policy. By using our Services, you agree to the practices described here. If you do not agree, please do not use the Services.",
        },
      ],
    },
    {
      title: "2. Information we collect",
      content: [
        { type: "subheading", text: "a) Information you give us" },
        {
          type: "list",
          style: "bullet",
          items: [
            "Account details: name, email address, mobile number, password, gender, and profile photo (optional).",
            "Birth details: date of birth, time of birth, and place of birth, which we need to prepare charts, predictions and reports. You may also enter birth details of other people (for example, for compatibility or matchmaking reports) — see Section 5.",
            "Questions and consultation content: questions you ask, chat messages, and [recordings of voice/video calls] with astrologers, along with any feedback or ratings you give.",
            "Payment details: billing name, address and transaction records. Card, UPI and bank details are processed directly by our payment partners ([e.g., Razorpay / PayU / Stripe]); we do not store your full card number or UPI PIN.",
            "Communications: messages you send to our support team.",
          ],
        },
        { type: "subheading", text: "b) Information collected automatically" },
        {
          type: "list",
          style: "bullet",
          items: [
            "Device and usage data: IP address, browser type, device model, operating system, pages viewed, time spent, and referring links.",
            "Approximate location: derived from your IP address [and precise location only if you allow it in your device settings].",
            "Cookies and similar technologies: see Section 8.",
          ],
        },
        { type: "subheading", text: "c) Sensitive information" },
        {
          type: "p",
          text: "Your questions to astrologers may reveal personal matters such as health, relationships, finances, religious beliefs or family life. Please share only what you are comfortable sharing. We treat consultation content as confidential and use it only to provide the service you requested.",
        },
      ],
    },
    {
      title: "3. How we use your information",
      content: [
        { type: "p", text: "We use your personal data to:" },
        {
          type: "list",
          style: "numbered",
          items: [
            "Create and manage your account.",
            "Generate horoscopes, birth charts, reports and predictions based on your birth details.",
            "Connect you with astrologers and enable chats, calls and consultations.",
            "Process payments, refunds and wallet balances, and issue invoices.",
            "Send you service messages (order confirmations, consultation reminders, security alerts).",
            "Send daily horoscopes, offers and newsletters — only with your consent, which you can withdraw at any time.",
            "Personalise content (for example, showing your zodiac sign's forecast).",
            "Maintain quality, investigate complaints, and prevent fraud or misuse.",
            "Analyse usage to improve our website, app and services.",
            "Comply with legal obligations, including tax and accounting laws.",
          ],
        },
        { type: "p", text: "We do not sell your personal data." },
      ],
    },
    {
      title: "4. Consent and legal basis",
      content: [
        {
          type: "p",
          text: "We process your personal data on the basis of your consent, which we ask for in clear and plain language at the point of collection, and for certain legitimate uses permitted by law (such as complying with legal requirements or responding to medical emergencies).",
        },
        {
          type: "p",
          text: "You may withdraw your consent at any time by [using the settings in your account / emailing privacy@yourwebsite.com]. Withdrawing consent will not affect processing already carried out, but we may no longer be able to provide some Services to you.",
        },
        {
          type: "p",
          text: "Our legal bases under the GDPR are consent, performance of a contract, compliance with legal obligations, and our legitimate interests in running and improving our Services.",
        },
      ],
    },
    {
      title: "5. Birth details of other people",
      content: [
        {
          type: "p",
          text: "If you enter another person's name or birth details (for example, a partner for a compatibility report or a family member for a kundli), you confirm that you have their permission to share this information with us for that purpose. We use such details only to generate the report you requested.",
        },
      ],
    },
    {
      title: "6. Who we share your information with",
      content: [
        { type: "p", text: "We share personal data only as needed to provide the Services:" },
        {
          type: "list",
          style: "bullet",
          items: [
            "Astrologers and consultants on our platform: they receive your name, birth details and the questions you share in a consultation. They are bound by confidentiality obligations and may not use your data for any other purpose. Astrologers are employees and/or independent consultants.",
            "Service providers (Data Processors): hosting and cloud providers, payment gateways, SMS/email/WhatsApp providers, customer support tools, and analytics providers, who process data on our behalf under written contracts.",
            "Legal and safety: government authorities, courts or law enforcement where required by law, or to protect the rights, safety and property of our users or others.",
            "Business transfers: a buyer or successor in the event of a merger, acquisition or sale of assets, subject to this policy.",
          ],
        },
      ],
    },
    {
      title: "7. International data transfers",
      content: [
        {
          type: "p",
          text: "Some of our service providers may store or process data outside India. We transfer data only as permitted under applicable law and require these providers to protect your data with appropriate safeguards.",
        },
      ],
    },
    {
      title: "8. Cookies and tracking",
      content: [
        {
          type: "p",
          text: "We use cookies and similar technologies to keep you signed in, remember your preferences, measure traffic and show relevant ads. The main types are:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Essential cookies: required for the site to work.",
            "Analytics cookies: for example, Google Analytics, to understand how visitors use the site.",
            "Advertising cookies: for example, Meta Pixel, Google Ads, to measure and personalise ads.",
          ],
        },
        {
          type: "p",
          text: "You can manage cookies through our cookie banner/settings and your browser settings. Blocking some cookies may affect how the site works.",
        },
      ],
    },
    {
      title: "9. How long we keep your data",
      content: [
        {
          type: "p",
          text: "We keep your personal data only as long as needed for the purposes in this policy:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Account and birth details: while your account is active, and deleted within 90 days after you delete your account, unless the law requires us to keep it longer.",
            "Consultation chats and recordings: 5 years, for quality, dispute resolution and your own reference.",
            "Payment and invoice records: as required by tax and accounting laws typically up to 8 years.",
            "Inactive accounts: if you have not used your account for 1 years, we may notify you and then delete your data at least 48 hours after notice, as required under the DPDP Rules where applicable.",
          ],
        },
      ],
    },
    {
      title: "10. How we protect your data",
      content: [
        {
          type: "p",
          text: "We use reasonable security safeguards, including encryption in transit (HTTPS), access controls, limited staff access on a need-to-know basis, and logging and monitoring of access. No system is completely secure, however. If a personal data breach occurs, we will notify affected users and the Data Protection Board of India as required by law.",
        },
      ],
    },
    {
      title: "11. Your rights",
      content: [
        { type: "p", text: "Subject to applicable law, you have the right to:" },
        {
          type: "list",
          style: "bullet",
          items: [
            "Access a summary of the personal data we hold about you and how it is processed.",
            "Correct, complete or update inaccurate or incomplete data.",
            "Erase your data when it is no longer needed or you withdraw consent.",
            "Withdraw consent at any time.",
            "Grievance redressal: raise a complaint with us (see Section 15).",
            "Nominate another person to exercise your rights in the event of your death or incapacity.",
          ],
        },
        {
          type: "p",
          text: "[EU/UK/US users: add data portability, objection to processing, and the right to opt out of sale/sharing where applicable.]",
        },
        {
          type: "p",
          text: "To exercise these rights, email [info@astrotital.com] or use Account Settings > Privacy. We may need to verify your identity before acting on your request. We will respond within 7 days.",
        },
      ],
    },
    {
      title: "12. Children's privacy",
      content: [
        {
          type: "p",
          text: "Our Services are intended for users aged 18 and above. We do not knowingly collect personal data from children without verifiable consent from a parent or lawful guardian, and we do not track, behaviourally monitor or target advertising at children. If you believe a child has given us personal data without such consent, please contact us and we will delete it.",
        },
      ],
    },
    {
      title: "13. Third-party links and services",
      content: [
        {
          type: "p",
          text: "Our Services may link to third-party websites, apps or payment pages. We are not responsible for their privacy practices; please read their privacy policies before sharing information with them.",
        },
      ],
    },
    {
      title: "14. Changes to this policy",
      content: [
        {
          type: "p",
          text: 'We may update this policy from time to time. We will post the updated version on this page with a new "Last updated" date and, for significant changes, notify you by email or in-app message.',
        },
      ],
    },
    {
      title: "15. Contact us and Grievance Officer",
      content: [
        {
          type: "p",
          text: "For questions, requests or complaints about this policy or your personal data, contact:",
        },
        {
          type: "p",
          text: "Grievance Officer / Data Protection Contact Name: [Full Name] Designation: [Designation] Email: [grievance@yourwebsite.com] Phone: [+91-XXXXXXXXXX] Address: [Full Address] Hours: [Monday–Friday, 10 am – 6 pm IST]",
        },
        {
          type: "p",
          text: "We will acknowledge your complaint within 2/days and aim to resolve it within 7 days, not exceeding the period required by law. If you are not satisfied with our response, you may file a complaint with the Data Protection Board of India.",
        },
      ],
    },
  ];

  const renderBlock = (block:any, index:number) => {
    switch (block.type) {
      case "subheading":
        return (
          <h3
            key={index}
            className="font-Satoshi mt-5 text-base md:text-lg font-semibold text-neutral-5"
          >
            {block.text}
          </h3>
        );

      case "list":
        if (block.style === "numbered") {
          return (
            <ol
              key={index}
              className="font-GeneralSans mt-3 list-decimal space-y-2 pl-6 text-neutral-60"
            >
              {block.items.map((item:any, idx:number) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          );
        }
        return (
          <ul
            key={index}
            className="font-GeneralSans mt-3 space-y-2 text-neutral-60"
          >
            {block.items.map((item:any, idx:number) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-primary-5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );

      case "p":
      default:
        return (
          <p key={index} className="font-GeneralSans mt-3 text-neutral-60">
            {block.text}
          </p>
        );
    }
  };

  return (
    <div className="py-12 md:py-20">
      <Container>
        {/* Header */}
        <div className="text-center">
          <h1 className="text-[34px] md:text-[49px] xl:text-[55px] 2xl:text-[65px] font-Satoshi font-semibold leading-11.5 md:leading-14 2xl:leading-17.75 max-w-282 mx-auto">
            Privacy Policy
          </h1>
          <p className="font-GeneralSans text-base md:text-lg max-w-2xl mx-auto mt-3 text-neutral-60">
            Your privacy matters to us. This policy explains how AstroTitan
            collects, uses, and protects your information.
          </p>
        </div>

        {/* Contents */}
        <div className="mt-12 md:mt-16 lg:mt-25">
          {sections.map((section, index) => (
            <div key={index}>
              <h2 className="text-xl md:text-2xl font-Satoshi font-semibold text-neutral-5">
                {section.title}
              </h2>
              {section.content.map((block, idx) => renderBlock(block, idx))}
              {index < sections.length - 1 && (
                <hr className="border border-neutral-35/50 h-px w-full my-6 xl:my-8" />
              )}
            </div>
          ))}
        </div>

        {/* Last Updated */}
        <div className="mt-10 pt-6 text-center border-t border-neutral-35/50">
          <p className="text-sm text-neutral-50 font-GeneralSans">
            Last updated: 7/12/2026
          </p>
        </div>
      </Container>
    </div>
  );
};

export default PrivacyPolicy;