import type { Lang } from "@/lib/site";
import { en } from "./en";
import { fr } from "./fr";
import type { Content } from "./types";

const content: Record<Lang, Content> = { fr, en };

export const getContent = (lang: Lang): Content => content[lang];
