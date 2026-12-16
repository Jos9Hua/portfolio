import { notFound } from "next/navigation";

// Sends unknown URLs to the not-found page of this language.
export default function CatchAll() {
  notFound();
}
