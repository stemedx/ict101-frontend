export const privacyPolicyContent = {
  title: "Privacy Policy",
  intro:
    "This policy explains what information ICT101 collects when you use our website or message us on WhatsApp, why we need it, who else handles it, and the choices you have.",
  sections: [
    {
      id: "what-we-collect",
      title: "What we collect",
      items: [
        "Account details: your name, email address, phone number and password. Our sign-in provider stores the password in protected form, and we cannot read it.",
        "Optional details: your NIC number, date of birth and address. You can leave these empty.",
        "Learning activity: the lessons you complete and the notes you write.",
        "Purchases: what you bought, when, how you paid and when your access ends. If you pay by card, Stripe collects your card details. We never see or store your card number.",
        "WhatsApp messages: your phone number, the courses you choose in the chat, and what you send us. If you send a bank slip, this includes what is written on it, such as the payer's name, account number, amount, date and bank reference.",
        "Technical information: page loading speed, and server records that help us keep the site secure and fix problems.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      items: [
        "To create your account and sign you in.",
        "To open the lessons you paid for and remember your progress.",
        "To take payments, check bank slips and prevent the same slip being used twice.",
        "To answer your questions and send messages about your account or payments.",
        "To keep the site working and secure, and to meet our legal duties.",
      ],
      closing:
        "We use your information to provide the service you asked for, to run it safely, to follow the law, or because you agreed. We do not sell your information, and we do not show advertising on the site.",
    },
    {
      id: "bank-slips",
      title: "How bank slips are checked",
      paragraphs: [
        "When you send a bank slip on WhatsApp, an automated tool may read it and compare it with your purchase. The slip is also sent to our staff on WhatsApp, and a member of staff decides whether to approve the payment. If you think a decision is wrong, contact us and we will look at it again.",
      ],
    },
    {
      id: "who-handles-it",
      title: "Who else handles your information",
      paragraphs: ["These companies process information for us so that ICT101 can work:"],
      items: [
        "Supabase: sign-in and our database.",
        "Vercel and Heroku: running the website and its server.",
        "Stripe: card payments.",
        "Bunny.net: playing the lesson videos.",
        "Meta: WhatsApp messages.",
        "Anthropic: the automated tool that reads bank slips.",
      ],
      closing:
        "Some of them store or process information outside Sri Lanka. We may also share information when the law requires it.",
    },
    {
      id: "cookies",
      title: "Cookies",
      paragraphs: [
        "We use cookies to keep you signed in and to remember your language. Stripe and the video player may set their own cookies on the pages where they appear. We do not use advertising cookies. If you block cookies in your browser, signing in will not work.",
      ],
    },
    {
      id: "children",
      title: "Children and parents",
      paragraphs: [
        "Many of our students are at school. If you are under 18, ask a parent or guardian to read this policy with you before you sign up. If you are under 16, your parent or guardian must agree to you having an account.",
        "Please leave the NIC number and address empty for a child unless we ask for them. A parent or guardian can contact us at any time to see, correct or delete their child's information. We may ask for proof that they are the parent or guardian.",
      ],
    },
    {
      id: "how-long",
      title: "How long we keep it",
      paragraphs: [
        "We keep your information while you have an account. When you ask us to delete it, we delete it as described on our data deletion page. We may keep payment records for as long as tax, accounting or other laws require, and a short record that we handled your request.",
      ],
      link: { href: "/data-deletion", label: "How to delete your data" },
    },
    {
      id: "your-choices",
      title: "Your choices and rights",
      paragraphs: [
        "You can see and change most of your details on your profile page. You can also ask us for a copy of your information, ask us to correct or delete it, object to how we use it, or withdraw your agreement. It is free, and we will answer within one month. If you are not satisfied, you can complain to the Data Protection Authority of Sri Lanka.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: [
        "If we change this policy, we will update this page and the date at the top. We will tell you about important changes on the website or by message.",
      ],
    },
  ],
};
