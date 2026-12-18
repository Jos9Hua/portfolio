import type { Content } from "./types";

export const fr: Content = {
  meta: {
    home: {
      title: "Automatisez vos tâches répétitives",
      description: "Un agent IA adapté à vos outils et à vos processus de travail.",
    },
    about: {
      title: "À propos",
      description: "Notre approche pour automatiser les tâches répétitives sans bousculer vos habitudes de travail.",
    },
    contact: {
      title: "Contact",
      description: "Décrivez-nous le processus que vous souhaitez automatiser.",
    },
    privacy: {
      title: "Politique de confidentialité",
      description: "Les renseignements recueillis par ce site, leur utilisation et vos droits.",
    },
  },
  nav: {
    label: "Navigation principale",
    control: "Contrôle",
    tools: "Outils",
    solutions: "Solutions",
    about: "À propos",
    contact: "Contact",
    privacy: "Confidentialité",
    footerLabel: "Pied de page",
    menu: "Menu",
    switchLabel: "English",
  },
  home: {
    hero: {
      title: "Créez votre propre agent IA",
      titleLead: "Créez votre propre agent IA pour",
      titleWords: ["vos courriels", "vos formulaires", "vos documents", "vos fichiers"],
      titleFull: "Créez votre propre agent IA pour vos courriels, vos formulaires, vos documents et vos fichiers",
      intro: "Simplifiez les tâches répétitives dans votre équipe.",
      cta: "Parlons de votre projet",
    },
    example: {
      label: "Exemple",
      to: "À",
      toValue: "Camille Roy",
      subject: "Objet",
      subjectValue: "Formulaire à retourner",
      message: "Message",
      messageValue:
        "Bonjour Camille,\n\nIl nous manque votre formulaire signé pour compléter votre dossier. Pourriez-vous nous le retourner d’ici vendredi?\n\nMerci et bonne journée.",
      status: {
        prepared: "Préparé par l’agent",
        editing: "En révision",
        approved: "Approuvé",
      },
      note: {
        prepared: "L’agent attend votre approbation.",
        editing: "Modifiez le message, puis approuvez-le.",
        approved: "Exemple terminé. Aucun courriel n’a été envoyé.",
      },
      approve: "Approuver",
      edit: "Modifier",
      cancel: "Annuler",
      restart: "Recommencer",
    },
    control: {
      title: "Gardez la main sur votre agent",
      intro: "L’agent vous consulte en cas de doute et attend votre feu vert aux étapes que vous choisissez.",
      parts: [
        {
          title: "Préparation",
          text: "L’agent prépare un courriel type ou remplit un formulaire Web.",
        },
        {
          title: "Révision",
          text: "Votre équipe vérifie les renseignements et apporte les corrections nécessaires.",
        },
        {
          title: "Approbation",
          text: "Une personne autorisée valide l’action avant l’envoi du courriel ou la soumission du formulaire.",
        },
      ],
    },
    fit: {
      title: "Un agent adapté à votre façon de travailler",
      rows: [
        {
          title: "Vos habitudes",
          text: "L’agent prend en charge certaines étapes de vos processus. Votre équipe garde ses outils et ses habitudes.",
        },
        {
          title: "Vos accès",
          text: "Vous décidez des dossiers et des outils auxquels l’agent peut accéder, ainsi que des actions qu’il peut effectuer.",
        },
        {
          title: "Vos ressources",
          text: "L’agent mobilise peu de ressources pour vous laisser travailler pendant qu’il exécute ses tâches.",
        },
      ],
      toolsTitle: "Vos outils",
      tools: ["Outlook", "Microsoft Word", "Microsoft Excel", "PaperCut"],
    },
    tasks: {
      title: "Des tâches à lui confier",
      items: [
        "Imprimer des documents",
        "Remplir des formulaires",
        "Envoyer des courriels types",
        "Renommer et numéroter des fichiers",
      ],
    },
    data: {
      title: "Vos données",
      text: "Nous ne collectons pas vos renseignements personnels pour entraîner les modèles d’IA.",
    },
    solutions: {
      title: "D’autres solutions de notre équipe",
      rows: [
        {
          title: "Impression par lots en un clic",
          text: "Sélectionnez un dossier et imprimez plusieurs fichiers en une seule opération.",
        },
        {
          title: "Applications sur mesure",
          text: "Des applications conçues par notre équipe pour répondre à un besoin précis de votre organisation.",
        },
        {
          title: "Vision par ordinateur",
          text: "Des solutions qui repèrent et extraient des informations à partir d’images.",
        },
      ],
    },
    contact: {
      title: "Parlons de votre projet",
      text: "Décrivez-nous le processus que vous souhaitez automatiser.",
      cta: "Nous écrire",
    },
  },
  about: {
    title: "À propos",
    intro: "Nous concevons des agents IA et des applications qui allègent les tâches répétitives, en respectant la façon de travailler de votre équipe.",
    sections: [
      {
        title: "Notre approche",
        paragraphs: [
          "Nous partons de vos processus actuels. L’agent prend en charge certaines étapes, et votre équipe garde ses outils et ses habitudes.",
          "Vous choisissez les dossiers et les outils accessibles à l’agent, les actions permises et les étapes qui exigent une approbation.",
        ],
      },
      {
        title: "Ce que nous développons",
        paragraphs: [
          "En plus des agents IA, notre équipe développe des outils d’impression par lots, des applications sur mesure et des solutions de vision par ordinateur.",
        ],
      },
      {
        title: "Notre équipe",
        paragraphs: [
          "[À COMPLÉTER : membres de l’équipe, rôles et expérience]",
          "[À COMPLÉTER : année de fondation, parcours et lieu d’activité]",
        ],
      },
    ],
    cta: "Parlons de votre projet",
  },
  contact: {
    title: "Parlons de votre projet",
    intro: "Décrivez-nous le processus que vous souhaitez automatiser.",
    form: {
      name: "Nom",
      email: "Courriel",
      organization: "Organisation",
      optional: "(facultatif)",
      message: "Message",
      trap: "Laissez ce champ vide",
      noteStart: "Vos renseignements servent à répondre à votre demande.",
      noteLink: "Politique de confidentialité",
      submit: "Envoyer",
      sending: "Envoi en cours…",
      successStamp: "Envoyé",
      successTitle: "Message envoyé",
      successText: "Merci de nous avoir écrit. Nous vous répondrons à l’adresse que vous avez indiquée.",
      errors: {
        nameRequired: "Indiquez votre nom.",
        emailInvalid: "Indiquez une adresse courriel valide, par exemple nom@domaine.ca.",
        messageRequired: "Écrivez votre message.",
        tooLong: "Ce texte est trop long. Maximum de caractères :",
        check: "Corrigez les champs indiqués, puis réessayez.",
        sendFailed: "Votre message n’a pas pu être envoyé. Réessayez dans quelques minutes.",
      },
    },
  },
  privacy: {
    title: "Politique de confidentialité",
    toc: "Sur cette page",
    updated: "Dernière mise à jour : [À COMPLÉTER : date]",
    sections: [
      {
        title: "Qui est responsable de vos renseignements",
        paragraphs: [
          "Ce site est exploité par [À COMPLÉTER : nom légal et adresse].",
          "Responsable de la protection des renseignements personnels : [À COMPLÉTER : nom ou titre, et coordonnées].",
        ],
      },
      {
        title: "Les renseignements recueillis",
        paragraphs: [
          "Le formulaire de contact recueille votre nom, votre adresse courriel, votre message et, si vous l’indiquez, le nom de votre organisation.",
          "Notre hébergeur traite aussi des données techniques, comme votre adresse IP, pour afficher le site et en assurer la sécurité.",
          "Ce site n’utilise ni témoins publicitaires ni outils de mesure d’audience.",
        ],
      },
      {
        title: "Leur utilisation",
        paragraphs: [
          "Nous utilisons les renseignements du formulaire pour répondre à votre demande et en assurer le suivi.",
          "Nous ne collectons pas vos renseignements personnels pour entraîner les modèles d’IA.",
        ],
      },
      {
        title: "Nos fournisseurs",
        paragraphs: [
          "Vercel héberge ce site et Resend achemine les messages du formulaire. Vos renseignements peuvent donc être traités à l’extérieur du Québec, notamment aux États-Unis.",
          "Boîte de réception des messages : [À COMPLÉTER : fournisseur de courriel].",
        ],
      },
      {
        title: "Durée de conservation",
        paragraphs: ["Nous conservons vos messages pendant [À COMPLÉTER : durée], puis nous les supprimons."],
      },
      {
        title: "Vos droits",
        paragraphs: [
          "Vous pouvez demander l’accès à vos renseignements ou leur rectification, et retirer votre consentement à leur utilisation. Adressez votre demande à la personne responsable nommée ci-dessus.",
          "Si notre réponse ne vous satisfait pas, vous pouvez vous adresser à la Commission d’accès à l’information du Québec.",
        ],
      },
    ],
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n’existe pas ou a été déplacée.",
    cta: "Retour à l’accueil",
  },
};
