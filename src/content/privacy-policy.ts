import { APP_NAME, SUPPORT_EMAIL } from "@/lib/site";

export type PrivacyBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "contact" };

export type PrivacySection = {
  number: number;
  title: string;
  blocks: readonly PrivacyBlock[];
};

export const privacyIntro = [
  `${APP_NAME} ("we", "our", or "us") respects your privacy. This Privacy Policy explains how ${APP_NAME} collects, uses, stores, and protects information when you use our mobile application.`,
] as const;

export const privacySections: readonly PrivacySection[] = [
  {
    number: 1,
    title: "Information We Collect",
    blocks: [
      {
        kind: "paragraph",
        text: `Depending on how you use ${APP_NAME}, we may collect the following information:`,
      },
      { kind: "subheading", text: "Account Information" },
      {
        kind: "list",
        items: [
          "Email address",
          "Name and username",
          "Profile information",
          "Authentication information necessary to manage your account",
        ],
      },
      { kind: "subheading", text: "Health and Fitness Information" },
      {
        kind: "list",
        items: [
          "Food and nutrition records",
          "Calorie tracking information",
          "Fitness and workout schedules",
          "Health profile information that you choose to provide",
        ],
      },
      { kind: "subheading", text: "User Content" },
      {
        kind: "list",
        items: [
          "Information, posts, and other content you submit through the app, where applicable.",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "How We Use Your Information",
    blocks: [
      { kind: "paragraph", text: "We use information to:" },
      {
        kind: "list",
        items: [
          "Create and manage your account.",
          "Provide food scanning and nutrition tracking features.",
          "Help you track daily calorie intake.",
          "Organize fitness schedules and workout activities.",
          "Provide subscription features.",
          "Maintain, secure, and improve the app.",
          "Respond to support requests.",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Data Storage and Security",
    blocks: [
      {
        kind: "paragraph",
        text: `${APP_NAME} uses third-party infrastructure providers to support account authentication and data storage.`,
      },
      {
        kind: "paragraph",
        text: "We use reasonable technical and organizational measures to protect user information against unauthorized access, loss, or misuse.",
      },
    ],
  },
  {
    number: 4,
    title: "Data Sharing",
    blocks: [
      {
        kind: "paragraph",
        text: "We do not sell users' personal information.",
      },
      {
        kind: "paragraph",
        text: "Information may be processed by service providers when necessary to operate the app, provide its features, maintain security, and process subscriptions.",
      },
      {
        kind: "paragraph",
        text: "We may also disclose information when required by applicable law.",
      },
    ],
  },
  {
    number: 5,
    title: "Subscriptions and Payments",
    blocks: [
      {
        kind: "paragraph",
        text: `${APP_NAME} offers optional subscription plans, including Starter Pro and Coach Pro.`,
      },
      {
        kind: "paragraph",
        text: "Starter Pro is a legacy subscription plan that may remain relevant to existing subscribers. Coach Pro is the current subscription offering.",
      },
      {
        kind: "paragraph",
        text: "Subscriptions purchased through Apple are subject to Apple's payment and subscription terms.",
      },
      {
        kind: "paragraph",
        text: `We do not directly collect or store your full payment card details through ${APP_NAME}.`,
      },
    ],
  },
  {
    number: 6,
    title: "Data Retention",
    blocks: [
      {
        kind: "paragraph",
        text: "We retain information for as long as necessary to provide our services, maintain user accounts, comply with legal obligations, and resolve disputes.",
      },
      {
        kind: "paragraph",
        text: "Retention periods may vary depending on the type of information and applicable requirements.",
      },
    ],
  },
  {
    number: 7,
    title: "Account Deletion",
    blocks: [
      {
        kind: "paragraph",
        text: `Users may request deletion of their ${APP_NAME} account and associated personal information through the account deletion feature in the app or by contacting our support team.`,
      },
      {
        kind: "paragraph",
        text: "Certain information may be retained when required by law or for legitimate security and operational purposes.",
      },
    ],
  },
  {
    number: 8,
    title: "Children's Privacy",
    blocks: [
      {
        kind: "paragraph",
        text: `${APP_NAME} is not intended for children under the minimum age required by applicable laws without appropriate parental or guardian consent.`,
      },
    ],
  },
  {
    number: 9,
    title: "Changes to This Privacy Policy",
    blocks: [
      {
        kind: "paragraph",
        text: "We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date.",
      },
    ],
  },
  {
    number: 10,
    title: "Contact Us",
    blocks: [
      {
        kind: "paragraph",
        text: "If you have questions about this Privacy Policy or your personal information, please contact us:",
      },
      { kind: "contact" },
    ],
  },
];

export const privacyContact = {
  app: APP_NAME,
  email: SUPPORT_EMAIL,
} as const;
