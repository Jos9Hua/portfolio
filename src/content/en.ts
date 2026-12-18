import type { Content } from "./types";

export const en: Content = {
  meta: {
    home: {
      title: "Automate your repetitive tasks",
      description: "An AI agent that fits your tools and the way you work.",
    },
    about: {
      title: "About",
      description: "How we automate repetitive tasks without disrupting the way you work.",
    },
    contact: {
      title: "Contact",
      description: "Tell us about the process you want to automate.",
    },
    privacy: {
      title: "Privacy policy",
      description: "What this site collects, how it is used, and your rights.",
    },
  },
  nav: {
    label: "Main navigation",
    control: "Control",
    tools: "Tools",
    solutions: "Solutions",
    about: "About",
    contact: "Contact",
    privacy: "Privacy",
    footerLabel: "Footer",
    menu: "Menu",
    switchLabel: "Français",
  },
  home: {
    hero: {
      title: "Create your own AI agent",
      titleLead: "Create your own AI agent for",
      titleWords: ["your emails", "your forms", "your documents", "your files"],
      titleFull: "Create your own AI agent for your emails, forms, documents and files",
      intro: "Simplify your team’s repetitive tasks.",
      cta: "Let’s talk about your project",
    },
    example: {
      label: "Example",
      to: "To",
      toValue: "Camille Roy",
      subject: "Subject",
      subjectValue: "Form to return",
      message: "Message",
      messageValue:
        "Hello Camille,\n\nWe still need your signed form to complete your file. Could you please return it by Friday?\n\nThank you, and have a good day.",
      status: {
        prepared: "Prepared by the agent",
        editing: "Under review",
        approved: "Approved",
      },
      note: {
        prepared: "The agent is waiting for your approval.",
        editing: "Edit the message, then approve it.",
        approved: "Example complete. No email was sent.",
      },
      approve: "Approve",
      edit: "Edit",
      cancel: "Cancel",
      restart: "Start over",
    },
    control: {
      title: "Stay in control of your agent",
      intro: "The agent checks with you when in doubt and waits for your go-ahead at the steps you choose.",
      parts: [
        {
          title: "Preparation",
          text: "The agent prepares a template email or fills out a web form.",
        },
        {
          title: "Review",
          text: "Your team checks the information and makes any corrections needed.",
        },
        {
          title: "Approval",
          text: "An authorized person approves the action before the email is sent or the form is submitted.",
        },
      ],
    },
    fit: {
      title: "An agent that fits the way you work",
      rows: [
        {
          title: "Your habits",
          text: "The agent takes on certain steps in your processes. Your team keeps its tools and habits.",
        },
        {
          title: "Your access rules",
          text: "You decide which folders and tools the agent can access, and which actions it can take.",
        },
        {
          title: "Your resources",
          text: "The agent uses few resources, so you can keep working while it carries out its tasks.",
        },
      ],
      toolsTitle: "Your tools",
      tools: ["Outlook", "Microsoft Word", "Microsoft Excel", "PaperCut"],
    },
    tasks: {
      title: "Tasks to hand over",
      items: [
        "Print documents",
        "Fill out forms",
        "Send template emails",
        "Rename and number files",
      ],
    },
    data: {
      title: "Your data",
      text: "We do not collect your personal information to train AI models.",
    },
    solutions: {
      title: "Other solutions from our team",
      rows: [
        {
          title: "One-click batch printing",
          text: "Select a folder and print multiple files in a single operation.",
        },
        {
          title: "Custom applications",
          text: "Applications designed by our team to meet a specific need in your organization.",
        },
        {
          title: "Computer vision",
          text: "Solutions that find and extract information from images.",
        },
      ],
    },
    contact: {
      title: "Let’s talk about your project",
      text: "Tell us about the process you want to automate.",
      cta: "Write to us",
    },
  },
  about: {
    title: "About",
    intro: "We design AI agents and applications that lighten repetitive work while respecting the way your team operates.",
    sections: [
      {
        title: "Our approach",
        paragraphs: [
          "We start from your current processes. The agent takes on certain steps, and your team keeps its tools and habits.",
          "You choose the folders and tools the agent can access, the actions it is allowed to take, and the steps that require approval.",
        ],
      },
      {
        title: "What we build",
        paragraphs: [
          "In addition to AI agents, our team develops batch printing tools, custom applications and computer vision solutions.",
        ],
      },
      {
        title: "Our team",
        paragraphs: [
          "[TO COMPLETE: team members, roles and experience]",
          "[TO COMPLETE: founding year, background and location]",
        ],
      },
    ],
    cta: "Let’s talk about your project",
  },
  contact: {
    title: "Let’s talk about your project",
    intro: "Tell us about the process you want to automate.",
    form: {
      name: "Name",
      email: "Email",
      organization: "Organization",
      optional: "(optional)",
      message: "Message",
      trap: "Leave this field empty",
      noteStart: "We use your information to respond to your request.",
      noteLink: "Privacy policy",
      submit: "Send",
      sending: "Sending…",
      successStamp: "Sent",
      successTitle: "Message sent",
      successText: "Thank you for writing. We will reply to the address you provided.",
      errors: {
        nameRequired: "Enter your name.",
        emailInvalid: "Enter a valid email address, such as name@domain.ca.",
        messageRequired: "Write your message.",
        tooLong: "This text is too long. Maximum characters:",
        check: "Correct the fields shown, then try again.",
        sendFailed: "Your message could not be sent. Try again in a few minutes.",
      },
    },
  },
  privacy: {
    title: "Privacy policy",
    toc: "On this page",
    updated: "Last updated: [TO COMPLETE: date]",
    sections: [
      {
        title: "Who is responsible for your information",
        paragraphs: [
          "This site is operated by [TO COMPLETE: legal name and address].",
          "Person in charge of the protection of personal information: [TO COMPLETE: name or title, and contact details].",
        ],
      },
      {
        title: "Information we collect",
        paragraphs: [
          "The contact form collects your name, your email address, your message and, if you provide it, the name of your organization.",
          "Our hosting provider also processes technical data, such as your IP address, to display the site and keep it secure.",
          "This site uses no advertising cookies and no audience measurement tools.",
        ],
      },
      {
        title: "How we use it",
        paragraphs: [
          "We use the information in the form to respond to your request and follow up on it.",
          "We do not collect your personal information to train AI models.",
        ],
      },
      {
        title: "Our service providers",
        paragraphs: [
          "Vercel hosts this site and Resend delivers the form messages. Your information may therefore be processed outside Quebec, including in the United States.",
          "Inbox that receives the messages: [TO COMPLETE: email provider].",
        ],
      },
      {
        title: "How long we keep it",
        paragraphs: ["We keep your messages for [TO COMPLETE: duration], then delete them."],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask to access or correct your information, and withdraw your consent to its use. Send your request to the person in charge named above.",
          "If you are not satisfied with our response, you can contact the Commission d’accès à l’information du Québec.",
        ],
      },
    ],
  },
  notFound: {
    title: "Page not found",
    text: "This page does not exist or has been moved.",
    cta: "Back to home",
  },
};
