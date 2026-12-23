export const dataDeletionContent = {
  title: "Delete Your Data",
  intro:
    "You can ask us to delete your ICT101 account and the information we hold about you, including what you sent us on WhatsApp. It is free.",
  sections: [
    {
      id: "how-to-ask",
      title: "How to ask",
      ordered: true,
      items: [
        "Contact us using the details at the bottom of this page. If you can, use the phone number or email address linked to your account.",
        "Write \"Delete my ICT101 data\", and include the email address of your ICT101 account. If you only used WhatsApp, give us the phone number you used.",
        "We may ask a question or two to make sure the account is yours. We will never ask for your password.",
        "We will delete your data and tell you when it is done, within one month of your request.",
      ],
    },
    {
      id: "for-a-child",
      title: "Asking for a child",
      paragraphs: [
        "A parent or guardian can ask for a child's data to be deleted. Include the child's name and account email address. We may ask for proof that you are the parent or guardian.",
      ],
    },
    {
      id: "what-we-delete",
      title: "What we delete",
      items: [
        "Your account and profile: name, email address, phone number, NIC number, date of birth and address.",
        "Your lesson progress and notes.",
        "Your purchase history and access to lessons on ICT101.",
        "Your WhatsApp chat details and the bank slip information we hold.",
      ],
      closing:
        "Deletion cannot be undone. You will lose access to every lesson you paid for, including any time left on full platform access.",
    },
    {
      id: "what-we-keep",
      title: "What we may keep",
      items: [
        "Payment records that tax, accounting or other laws require us to keep. Stripe also keeps its own records of card payments.",
        "A short record of your request, with your email address, to show that we handled it.",
      ],
      closing: "Messages also stay in your own WhatsApp until you delete them there.",
    },
    {
      id: "more",
      title: "More about your information",
      paragraphs: ["Our privacy policy explains what we collect, why, and your other rights."],
      link: { href: "/privacy-policy", label: "Read the privacy policy" },
    },
  ],
};
