import type { PageKey } from "@/lib/routes";

export type TextBlock = { title: string; text: string };
export type TextSection = { title: string; paragraphs: string[] };

export type ExampleState = "prepared" | "editing" | "approved";

export type Content = {
  meta: Record<PageKey, { title: string; description: string }>;
  nav: {
    label: string;
    control: string;
    tools: string;
    solutions: string;
    about: string;
    contact: string;
    privacy: string;
    footerLabel: string;
    menu: string;
    /** Written in the language it switches to. */
    switchLabel: string;
  };
  home: {
    hero: {
      title: string;
      /** Fixed start of the changing headline. */
      titleLead: string;
      /** Endings shown one at a time after titleLead. */
      titleWords: string[];
      /** The whole headline as one sentence, for screen readers and search engines. */
      titleFull: string;
      intro: string;
      cta: string;
    };
    example: {
      label: string;
      to: string;
      toValue: string;
      subject: string;
      subjectValue: string;
      message: string;
      messageValue: string;
      status: Record<ExampleState, string>;
      note: Record<ExampleState, string>;
      approve: string;
      edit: string;
      cancel: string;
      restart: string;
    };
    control: {
      title: string;
      intro: string;
      parts: [preparation: TextBlock, review: TextBlock, approval: TextBlock];
    };
    fit: { title: string; rows: TextBlock[]; toolsTitle: string; tools: string[] };
    tasks: { title: string; items: string[] };
    data: { title: string; text: string };
    solutions: { title: string; rows: TextBlock[] };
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
      successStamp: string;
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
  privacy: { title: string; toc: string; updated: string; sections: TextSection[] };
  notFound: { title: string; text: string; cta: string };
};
