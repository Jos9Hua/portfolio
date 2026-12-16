import type { PageKey } from "@/lib/routes";

export type TextBlock = { title: string; text: string };
export type TextSection = { title: string; paragraphs: string[] };

export type Content = {
  meta: Record<PageKey, { title: string; description: string }>;
  nav: {
    label: string;
    control: string;
    integrations: string;
    solutions: string;
    about: string;
    contact: string;
    privacy: string;
    footerLabel: string;
    /** Written in the language it switches to. */
    switchLabel: string;
  };
  home: {
    hero: {
      titleStart: string;
      titleAccent: string;
      intro: string;
      tasksLabel: string;
      tasks: string[];
      cta: string;
      more: string;
    };
    how: { title: string; cards: TextBlock[] };
    control: { title: string; intro: string; steps: TextBlock[]; approval: TextBlock };
    integrations: { title: string; tools: string[] };
    data: { title: string; text: string };
    solutions: { title: string; cards: TextBlock[] };
    contact: { title: string; text: string; cta: string };
  };
  about: { title: string; intro: string; sections: TextSection[]; cta: string };
  contact: {
    title: string;
    intro: string;
    form: {
      name: string;
      email: string;
      organization: string;
      optional: string;
      message: string;
      trap: string;
      noteStart: string;
      noteLink: string;
      submit: string;
      sending: string;
      successTitle: string;
      successText: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        messageRequired: string;
        tooLong: string;
        check: string;
        sendFailed: string;
      };
    };
  };
  privacy: { title: string; updated: string; sections: TextSection[] };
  notFound: { title: string; text: string; cta: string };
};
