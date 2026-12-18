import type { Metadata } from "next";
import Animate from "@/components/Animate";
import ContactStage from "@/components/ContactStage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Email or call ${site.name} about retouching and design.` };

export default function ContactPage() {
  return <Animate><ContactStage /></Animate>;
}
