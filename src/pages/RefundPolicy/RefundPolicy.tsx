/* eslint-disable @typescript-eslint/no-explicit-any */
import Container from "../../components/Reusable/Container/Container";

const RefundPolicy = () => {
  const sections = [
    {
      title: "1. All sales are final",
      content: [
        {
          type: "p",
          text: "Many of our products are natural, sacred, energised or made to order, and cannot be resold once they leave us. For this reason, we do not accept returns or exchanges, and we do not issue refunds, for any product, except in the cases described in Section 2.",
        },
        {
          type: "p",
          text: "This includes, for example, change of mind, ordering the wrong size or weight, the product not meeting personal expectations, or natural variations in colour, shape, size or texture compared with website images.",
        },
      ],
    },
    {
      title: "2. The only exceptions: damaged, wrong or missing items",
      content: [
        {
          type: "p",
          text: "We will replace or refund a product only if it arrived damaged, you received the wrong product, or an item you ordered was missing from the package, and only if you can prove this with an unboxing video that meets all of these conditions:",
        },
        {
          type: "list",
          style: "numbered",
          items: [
            "One continuous, unedited recording from start to finish, with no cuts, pauses or edits.",
            "It begins with the sealed, unopened package, clearly showing the shipping label with your name and order number, and all sides of the package.",
            "It shows the package being opened and the product being taken out on camera.",
            "The damage, wrong product or missing item is clearly visible in the video.",
            "The video is shared with us within 2 days of delivery, as shown in the courier's tracking record.",
          ],
        },
        {
          type: "p",
          text: "Requests without a video, with a video that doesn't meet these conditions, or received after 2 days will not be accepted.",
        },
      ],
    },
    {
      title: "3. How to report a damaged, wrong or missing item",
      content: [
        {
          type: "list",
          style: "numbered",
          items: [
            "Email the unboxing video and your order number to [support@yourwebsite.com] or send it on WhatsApp to [+91-XXXXXXXXXX] within [7 days] of delivery.",
            "Keep the product, all packaging, the invoice and any certificate safely until we finish reviewing your claim.",
            "We will review the video within [2] business days and let you know our decision.",
            "If approved, we will arrange a pickup of the damaged or wrong product [at no cost to you], or tell you how to send it back.",
          ],
        },
      ],
    },
    {
      title: "4. Replacement or refund",
      content: [
        {
          type: "p",
          text: "Once we approve your claim (and, for damaged or wrong items, receive the product back), we will, [at your choice / at our discretion]:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Send a replacement of the damaged product, the correct product you ordered, or the missing item, subject to availability; or",
            "Refund the full amount paid for the damaged, wrong or missing item to your original payment method within [5–7] business days. For cash on delivery orders, we will refund by bank transfer or UPI to an account you provide.",
          ],
        },
        {
          type: "p",
          text: "If a replacement isn't available, we will issue a full refund.",
        },
      ],
    },
    {
      title: "5. Cancellations",
      content: [
        {
          type: "p",
          text: "Orders cannot be cancelled once placed. You may cancel an order free of charge before it is dispatched by contacting us at support@astrotitan.com. Custom-made and energised products cannot be cancelled in any case.",
        },
      ],
    },
    {
      title: "6. Refused or undelivered parcels",
      content: [
        {
          type: "p",
          text: "If you refuse delivery, or the parcel is returned to us because of an incorrect address or because you couldn't be reached, no refund will be issued. We can re-ship the order if you pay the shipping charges again.",
        },
      ],
    },
    {
      title: "7. Contact us",
      content: [
        {
          type: "p",
          text: "Email: [support@yourwebsite.com] Phone / WhatsApp: [+91-XXXXXXXXXX] Hours: [Monday–Saturday, 10 am – 7 pm IST]",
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
            Refund Policy
          </h1>
          <p className="font-GeneralSans text-base md:text-lg max-w-2xl mx-auto mt-3 text-neutral-60">
            This policy applies to all physical products sold on [Website Name],
            including gemstones, rudraksha, yantras, bracelets, idols and puja
            items. Please read it carefully before placing an order.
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
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </Container>
    </div>
  );
};

export default RefundPolicy;