import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { ICONS } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const FAQ = () => {
  const [isAccordionOpen, setIsAccordionOpen] = useState<number | null>(0);

  const handleClick = (index: number) =>
    setIsAccordionOpen((prevIndex) => (prevIndex === index ? null : index));

  const listVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  type FAQItem = {
    category: string;
    title: string;
    description: React.ReactNode;
  };

  const faqs: FAQItem[] = [
    // Getting started
    {
      category: "Getting started",
      title: "What is astrotitan.com?",
      description:
        "We are an online astrology platform where you can read horoscopes, get your kundli, check marriage compatibility, consult verified astrologers by chat or call, book pujas, and buy certified gemstones and spiritual products.",
    },
    {
      category: "Getting started",
      title: "Do I need an account?",
      description:
        "You can read daily horoscopes without an account. To get a personalised kundli, consult an astrologer or place an order, you'll need to sign up with your mobile number or email.",
    },
    {
      category: "Getting started",
      title: "What details do I need to give for a reading?",
      description:
        "For accurate results, we need your date of birth, exact time of birth and place of birth. Your name and gender help personalise the reading.",
    },
    {
      category: "Getting started",
      title: "I don't know my exact time of birth. Can I still get a reading?",
      description:
        "Yes. Many astrologers can give general guidance without an exact time, and some offer birth time rectification. Accuracy may be lower for time-sensitive predictions such as your ascendant (lagna) and house positions.",
    },
    // Consultations
    {
      category: "Consultations",
      title: "How do I consult an astrologer?",
      description:
        "Add money to your wallet, choose an astrologer based on their expertise, language, rating and price, and tap Chat or Call. Charges are shown per minute before you start.",
    },
    {
      category: "Consultations",
      title: "How are astrologers selected?",
      description:
        "All astrologers go through [a screening process including an interview and test readings] before joining. You can see each astrologer's experience, specialisation, languages and user reviews on their profile.",
    },
    {
      category: "Consultations",
      title: "What languages are consultations available in?",
      description:
        "Consultations are available in Hindi and English currently. Regional language support will be offered soon. Use the language filter to find an astrologer who speaks yours.",
    },
    {
      category: "Consultations",
      title: "Are my conversations private?",
      description:
        "Yes. Your chats and calls are confidential and handled as described in our Privacy Policy. We never sell your personal data.",
    },
    {
      category: "Consultations",
      title: "What if the call drops or the astrologer doesn't respond?",
      description:
        "You are charged only for the time you actually spend in the consultation. If a session fails because of a technical issue on our side, the unused amount is refunded to your wallet.",
    },
    {
      category: "Consultations",
      title: "Are predictions guaranteed?",
      description:
        "No. Astrology offers guidance and insight, not guaranteed outcomes. Please don't use it as a substitute for medical, legal, financial or psychological advice.",
    },
    // Payments and wallet
    {
      category: "Payments and wallet",
      title: "What payment methods do you accept?",
      description:
        "We accept UPI, debit and credit cards, net banking and popular wallets [and international cards / PayPal for users outside India].",
    },
    {
      category: "Payments and wallet",
      title: "Is it safe to pay on your website?",
      description:
        "Yes. Payments are processed by secure, RBI-compliant payment gateways. We do not store your card details or UPI PIN.",
    },
    {
      category: "Payments and wallet",
      title: "Can I get a refund of my wallet balance?",
      description:
        "Wallet balance can be used for any service on our platform. Please see the Payments and Refunds sections of our Terms and Conditions for details on refunds.",
    },
    {
      category: "Payments and wallet",
      title: "Why was I charged GST?",
      description:
        "GST is applied to services and products as required under Indian tax law. Your invoice shows the tax breakdown.",
    },
    // Reports and pujas
    {
      category: "Reports and pujas",
      title: "How long does a kundli or report take?",
      description:
        "Instant reports are generated within minutes. Detailed reports prepared by an astrologer are delivered within 3-4 working days to your email and account.",
    },
    {
      category: "Reports and pujas",
      title: "How do online pujas work?",
      description:
        "You book a puja and share your name, gotra and sankalp details. Our pandits perform the puja on the chosen date and share a video or live stream, and prasad is couriered to your address where applicable.",
    },
    // Products and orders
    {
      category: "Products and orders",
      title: "Are your gemstones and rudraksha genuine?",
      description:
        "Yes. Our gemstones come with certificates from recognised gem testing laboratories, and our rudraksha is lab-tested for authenticity. The certificate is shipped with your order.",
    },
    {
      category: "Products and orders",
      title: "How long will delivery take?",
      description:
        "Orders usually ship within 1–2 business days and arrive within 7 business days across India. International delivery takes 7–15 business days.",
    },
    {
      category: "Products and orders",
      title: "Do you offer cash on delivery?",
      description: "No, we currently accept only prepaid orders.",
    },
    {
      category: "Products and orders",
      title: "How do I track my order?",
      description:
        "Go to My Orders in your account or use the tracking link sent by SMS and email once your order ships.",
    },
    {
      category: "Products and orders",
      title: "Can I return or exchange a product?",
      description:
        "No. All sales are final. We replace or refund a product only if it arrives damaged, you receive the wrong item, or an item is missing, and you send us a continuous, unedited unboxing video showing the issue within 2 days of delivery. See our Return and Refund Policy for details.",
    },
    // Account and privacy
    {
      category: "Account and privacy",
      title: "How do I update my birth details?",
      description:
        "Go to Profile > Birth Details and edit them. Reports already generated will not change automatically.",
    },
    {
      category: "Account and privacy",
      title: "How do I delete my account?",
      description:
        "Go to Account Settings > Delete Account, or email [privacy@yourwebsite.com]. Your data will be deleted as described in our Privacy Policy.",
    },
    {
      category: "Account and privacy",
      title: "How do I stop marketing messages?",
      description:
        "Use the unsubscribe link in any email, reply STOP to SMS, or turn off notifications in Account Settings.",
    },
  ];

  // Preserve order of first appearance for category headings
  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  return (
    <Container>
      <div className="py-14 xl:py-28">
        <h2 className="heading text-center">
          FAQs (Frequently Asked Questions)
        </h2>

        <motion.div
          className="flex gap-6 flex-col w-full text-neutral-5 mt-12"
          variants={listVariants}
          initial="hidden"
          animate="visible"
        >
          {categories.map((category) => (
            <div key={category} className="flex flex-col gap-6">
              <h3 className="font-Satoshi font-semibold text-2xl text-neutral-5">
                {category}
              </h3>
              {faqs
                .filter((f) => f.category === category)
                .map((according) => {
                  // Global index so only one item is open at a time
                  const globalIndex = faqs.indexOf(according);
                  return (
                    <motion.article
                      key={globalIndex}
                      className="bg-neutral-15 rounded-xl border border-primary-5 p-4 md:p-6 transform duration-300"
                      variants={itemVariants}
                      layout
                    >
                      <motion.div
                        className="flex gap-2 cursor-pointer items-center justify-between w-full"
                        onClick={() => handleClick(globalIndex)}
                      >
                        <h2
                          className={`font-Satoshi font-semibold text-[28px] leading-9 ${
                            isAccordionOpen === globalIndex && "text-primary-5"
                          }`}
                        >
                          {according.title}
                        </h2>
                        <img
                          src={ICONS.arrowDown}
                          alt=""
                          className={`size-6 transition duration-300 ${
                            isAccordionOpen === globalIndex &&
                            "rotate-180 text-primary-10"
                          }`}
                        />
                      </motion.div>

                      <AnimatePresence initial={false}>
                        {isAccordionOpen === globalIndex && (
                          <motion.section
                            key="content"
                            initial="collapsed"
                            animate="open"
                            exit="collapsed"
                            variants={{
                              open: {
                                opacity: 1,
                                height: "auto",
                                marginTop: "16px",
                              },
                              collapsed: {
                                opacity: 0,
                                height: 0,
                                marginTop: "0px",
                              },
                            }}
                            transition={{
                              duration: 0.4,
                              ease: [0.04, 0.62, 0.23, 0.98],
                            }}
                          >
                            <p className="font-GeneralSans">
                              {according.description}
                            </p>
                          </motion.section>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  );
                })}
            </div>
          ))}
        </motion.div>

        {/* Still have questions? */}
        <div className="mt-12 text-center">
          <h3 className="font-Satoshi font-semibold text-2xl text-neutral-5">
            Still have questions?
          </h3>
          <p className="font-GeneralSans mt-3 text-neutral-60">
            Visit our Contact Us page or write to{" "}
            <a
              href="mailto:support@astrotitan.com"
              className="text-neutral-5 font-medium underline"
            >
              [support@astrotitan.com]
            </a>
            . We're happy to help.
          </p>
        </div>
      </div>
    </Container>
  );
};

export default FAQ;