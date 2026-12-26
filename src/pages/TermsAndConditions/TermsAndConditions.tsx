/* eslint-disable @typescript-eslint/no-explicit-any */
import Container from "../../components/Reusable/Container/Container";

const TermsAndConditions = () => {
  const sections = [
    {
      title: "1. Acceptance of these Terms",
      content: [
        {
          type: "p",
          text: 'These Terms and Conditions ("Terms") govern your use of [www.yourwebsite.com], our mobile app and all related services (the "Services"), operated by [Legal Entity Name], [registered address] ("we", "us", "our"). By accessing or using the Services, creating an account, or making a purchase, you agree to these Terms and to our Privacy Policy. If you do not agree, please do not use the Services.',
        },
      ],
    },
    {
      title: "2. Eligibility",
      content: [
        {
          type: "p",
          text: "You must be at least 18 years old and capable of entering into a legally binding contract under the Indian Contract Act, 1872 to use the Services. By using the Services, you confirm that you meet these requirements.",
        },
      ],
    },
    {
      title: "3. Nature of our Services and disclaimer",
      content: [
        {
          type: "p",
          text: "We offer astrology-related services, including horoscopes, birth chart (kundli) reports, matchmaking, numerology, tarot, live consultations with astrologers, and the sale of spiritual products such as gemstones, rudraksha, yantras and puja items.",
        },
        { type: "p", text: "Please read carefully:" },
        {
          type: "list",
          style: "bullet",
          items: [
            "Astrology is a traditional belief system. Readings, predictions and remedies are based on astrological interpretation and are provided for guidance and personal insight only. We do not guarantee any particular outcome or result.",
            "Our Services are not a substitute for professional medical, psychological, legal, financial or other expert advice. Do not delay or avoid seeking professional help because of anything you read or hear on our platform.",
            "If you are experiencing a medical or mental health emergency, contact a doctor or emergency services immediately.",
            "Any decisions you make based on our Services are made at your own discretion and risk.",
          ],
        },
      ],
    },
    {
      title: "4. Your account",
      content: [
        {
          type: "list",
          style: "bullet",
          items: [
            "You must provide accurate, current and complete information, including your birth details, when registering.",
            "You are responsible for keeping your login credentials confidential and for all activity under your account.",
            "Notify us immediately at info@astrotitan.com if you suspect unauthorised use of your account.",
            "We may suspend or terminate accounts that breach these Terms or that we reasonably believe are being used fraudulently.",
          ],
        },
      ],
    },
    {
      title: "5. Astrologers and consultations",
      content: [
        {
          type: "list",
          style: "bullet",
          items: [
            "Astrologers on our platform are a mix of independent professionals + our employees]. We verify their profiles to a reasonable extent, but opinions and predictions they give are their own.",
            "Consultations are charged [per minute / per session] at the rate shown before you begin. Charges are deducted from your wallet or payment method as the session proceeds.",
            "You must not share abusive, obscene or unlawful content with astrologers, or request their personal contact details to deal with them off-platform.",
            "Astrologers must not ask you for personal payments, bank details or passwords. Please report any such request to us.",
            "Chats and calls may be recorded for quality, safety and dispute resolution, as described in our Privacy Policy.",
          ],
        },
      ],
    },
    {
      title: "6. Prices, payments and wallet",
      content: [
        {
          type: "list",
          style: "bullet",
          items: [
            "All prices are shown in Indian Rupees/USD and include applicable taxes unless stated otherwise.",
            "Payments are processed by third-party payment gateways ([e.g., Razorpay / PayU]). We do not store your full card or UPI details.",
            "Wallet balance can be used only on our platform, is non-transferable, and cannot be withdrawn as cash. Promotional or bonus credits expire after 7 days.",
            "We may change prices at any time, but changes will not affect orders already confirmed.",
          ],
        },
      ],
    },
    {
      title: "7. Refunds and cancellations for services",
      content: [
        {
          type: "list",
          style: "bullet",
          items: [
            "Consultations: If a session fails due to a technical issue on our side, or the astrologer does not join, the unused amount will be refunded to your [wallet / original payment method].",
            "Reports: Once a personalised report has been generated and delivered, it cannot be cancelled or refunded, except where the report was not delivered or was materially incorrect because of incorrect processing by us.",
            "Pujas and rituals: Bookings can be cancelled 48 hours before the scheduled date for a full refund. After the ritual has been performed, no refund is possible.",
            "Refund requests must be made within 1 days at support@astrotitan.com. Approved refunds are processed within 7-14 business days.",
            "Physical products are not returnable or refundable except when an item arrives damaged, the wrong item is delivered, or an item is missing, as set out in our Return and Refund Policy.",
          ],
        },
      ],
    },
    {
      title: "8. Orders for physical products",
      content: [
        {
          type: "list",
          style: "bullet",
          items: [
            "An order is confirmed only when we send you an order confirmation.",
            "Natural products such as gemstones and rudraksha may vary slightly in colour, size, weight and texture from product images.",
            "We may cancel an order if a product is out of stock, the price was listed in error, or we suspect fraud. Any amount paid will be refunded in full.",
            "Delivery timelines are estimates. We are not liable for delays caused by courier partners or events beyond our control.",
          ],
        },
      ],
    },
    {
      title: "9. Acceptable use",
      content: [
        { type: "p", text: "You agree not to:" },
        {
          type: "list",
          style: "bullet",
          items: [
            "Use the Services for any unlawful, fraudulent or harmful purpose.",
            "Harass, threaten or abuse astrologers, staff or other users.",
            "Upload viruses or malicious code, or try to gain unauthorised access to our systems.",
            "Copy, scrape, resell or commercially exploit any part of the Services without our written permission.",
            "Impersonate any person or provide false information.",
          ],
        },
      ],
    },
    {
      title: "10. Intellectual property",
      content: [
        {
          type: "p",
          text: "All content on the Services, including text, horoscopes, reports, graphics, logos, software and design, is owned by or licensed to [Legal Entity Name] and protected by intellectual property laws. You may use it for personal, non-commercial purposes only. Reports generated for you may be kept and shared for personal use.",
        },
      ],
    },
    {
      title: "11. User content and reviews",
      content: [
        {
          type: "p",
          text: "If you post reviews, ratings or other content, you grant us a non-exclusive, royalty-free licence to use, display and reproduce it in connection with the Services. You confirm that your content is genuine, lawful and does not infringe anyone's rights. We may remove content that breaches these Terms.",
        },
      ],
    },
    {
      title: "12. Third-party links and services",
      content: [
        {
          type: "p",
          text: "The Services may contain links to or integrations with third-party websites and services. We are not responsible for their content, products or practices.",
        },
      ],
    },
    {
      title: "13. Limitation of liability",
      content: [
        { type: "p", text: "To the maximum extent permitted by law:" },
        {
          type: "list",
          style: "bullet",
          items: [
            'The Services are provided on an "as is" and "as available" basis, without warranties of any kind.',
            "We are not liable for any indirect, incidental, special or consequential losses, or for any decisions you make based on readings, predictions or remedies.",
            "Our total liability for any claim relating to the Services is limited to the amount you paid us for the specific service or product giving rise to the claim [in the 3 months before the claim].",
          ],
        },
        {
          type: "p",
          text: "Nothing in these Terms limits any rights you have as a consumer under the Consumer Protection Act, 2019.",
        },
      ],
    },
    {
      title: "14. Indemnity",
      content: [
        {
          type: "p",
          text: "You agree to indemnify and hold harmless Element Value Pvt. Ltd., its directors, employees and astrologers from any claims, losses or expenses arising from your breach of these Terms or misuse of the Services.",
        },
      ],
    },
    {
      title: "15. Suspension and termination",
      content: [
        {
          type: "p",
          text: "We may suspend or terminate your access to the Services at any time if you breach these Terms. You may delete your account at any time from [Account Settings] or by contacting us. Unused paid wallet balance will be handled as described in Section 6.",
        },
      ],
    },
    {
      title: "16. Changes to these Terms",
      content: [
        {
          type: "p",
          text: 'We may update these Terms from time to time. The updated version will be posted on this page with a new "Last updated" date. Continued use of the Services after changes means you accept the updated Terms.',
        },
      ],
    },
    {
      title: "17. Governing law and disputes",
      content: [
        {
          type: "p",
          text: "These Terms are governed by the laws of India. Any dispute will first be attempted to be resolved amicably through our grievance process. Failing that, the courts at Pune, Maharashtra will have exclusive jurisdiction, subject to your rights under consumer protection law.",
        },
      ],
    },
    {
      title: "18. Grievance Officer and contact",
      content: [
        {
          type: "p",
          text: "In accordance with the Information Technology Act, 2000 and the Consumer Protection (E-Commerce) Rules, 2020:",
        },
        {
          type: "p",
          text: "Grievance Officer Name: [Full Name] Designation: [Designation] Email: [grievance@yourwebsite.com] Phone: [+91-XXXXXXXXXX] Address: [Full Address]",
        },
        {
          type: "p",
          text: "We will acknowledge complaints within 48 hours and aim to resolve them within one month of receipt.",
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
                <span className="text-primary-5 mt-1">•</span>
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
            Terms & Conditions
          </h1>
          <p className="font-GeneralSans text-base md:text-lg max-w-2xl mx-auto mt-3 text-neutral-60">
            Please read these terms carefully before using AstroTitan's
            services. By using our platform, you agree to these conditions.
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

export default TermsAndConditions;