export const termsOfServiceContent = {
  title: "Terms of Service",
  intro:
    "These terms apply when you use the ICT101 website, buy lessons or message us on WhatsApp. By creating an account or making a payment, you agree to them.",
  sections: [
    {
      id: "account",
      title: "Your account",
      items: [
        "Give correct details when you sign up, and keep them up to date.",
        "Keep your password private. Each account is for one student.",
        "If you are under 18, a parent or guardian must agree to these terms and to any payment.",
        "Tell us if you think someone else is using your account.",
      ],
    },
    {
      id: "what-you-buy",
      title: "What you buy",
      items: [
        "Individual courses and modules: you pay once and can watch them for as long as ICT101 offers the service.",
        "Full platform access: you pay once for one month of access to all available course videos. Tutorial videos are not included. It does not renew by itself, and you can buy it again when the month ends.",
        "We may update or replace lessons to keep them correct and in line with the syllabus.",
      ],
    },
    {
      id: "payments",
      title: "Prices and payments",
      items: [
        "The price is shown before you pay.",
        "Card payments are handled by Stripe. Access opens when Stripe confirms the payment.",
        "For a bank transfer, send us a clear photo or PDF of the slip on WhatsApp. Access opens after our staff check the payment.",
        "Sending a false or altered slip, or a slip that was already used, may lead to your account being closed.",
      ],
    },
    {
      id: "refunds",
      title: "Payment problems and refunds",
      paragraphs: [
        "Contact us as soon as you can if something goes wrong with a payment.",
      ],
      items: [
        "Charged twice: if you paid twice for the same thing, we will refund the extra payment.",
        "Lessons do not open: we will first check your payment and the problem. If we confirm it, we will open your access or refund you.",
        "Paid by mistake: we do not promise a refund, for example if you chose the wrong module. Please check what you are buying before you pay.",
      ],
      closing: "Nothing in these terms takes away your rights under consumer protection law.",
    },
    {
      id: "fair-use",
      title: "Using the lessons",
      paragraphs: [
        "The videos, notes and other material belong to ICT101 or its instructors. They are for your own study. Please do not:",
      ],
      items: [
        "share your account or your video links;",
        "download, record, copy, sell or publish the lessons;",
        "try to break into the site, disturb it, or reach lessons you have not paid for;",
        "send abusive or misleading messages.",
      ],
      closing:
        "If you break these rules, we may pause or close your account. We will tell you why, and you can ask us to look at the decision again.",
    },
    {
      id: "availability",
      title: "Availability and results",
      paragraphs: [
        "We work to keep ICT101 running, but it may sometimes be unavailable because of maintenance, faults or problems with other companies' services. Our lessons support your studies. We cannot promise a particular exam result.",
        "As far as the law allows, we are not responsible for losses that we could not reasonably have expected or prevented.",
      ],
    },
    {
      id: "privacy",
      title: "Your information",
      paragraphs: ["Our privacy policy explains how we collect and use your information."],
      link: { href: "/privacy-policy", label: "Read the privacy policy" },
    },
    {
      id: "changes",
      title: "Changes and law",
      paragraphs: [
        "If we change these terms, we will update this page and the date at the top. A change does not take away access you have already paid for. The laws of Sri Lanka apply to these terms.",
      ],
    },
  ],
};
