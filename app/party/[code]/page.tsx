import type { Metadata } from "next";
import { PartyRoom } from "@/components/party-room";

export const metadata: Metadata = { title: "Watch party" };

export default async function PartyPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <PartyRoom code={code} />;
}