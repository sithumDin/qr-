import { groupOf, type Group } from "@/content/postage";

/** Air mail "U Packet" rates in LKR, Sri Lanka Post foreign postage rates effective 1 Aug 2022. Max 2 kg per packet. */
const FIRST_50G: Record<Group, number> = { A: 240, B: 260, C: 280, D: 300, E: 330, F: 350, G: 380, H: 480 };
const EACH_ADD_50G: Record<Group, number> = { A: 170, B: 195, C: 215, D: 240, E: 260, F: 285, G: 310, H: 420 };
export const MAX_PACKET_G = 2000;
export const MAX_PACKETS = 10; // beyond this we quote manually
export const REGISTRATION_FEE = 870; // "Registration Fee", special services for foreign air/sea mail

export const packetCost = (g: Group, grams: number) => FIRST_50G[g] + Math.max(0, Math.ceil((grams - 50) / 50)) * EACH_ADD_50G[g];

export type ShippingQuote =
  | { kind: "domestic" }
  | { kind: "unknown" }
  | { kind: "bulk"; group: Group; packets: number }
  | { kind: "rate"; group: Group; packets: number; postage: number; registration: number; total: number; weightG: number };

export function quoteShipping(country: string, weightG: number, registered: boolean): ShippingQuote {
  if (country === "Sri Lanka") return { kind: "domestic" };
  const group = groupOf(country);
  if (!group || !(weightG > 0)) return { kind: "unknown" };
  const packets = Math.ceil(weightG / MAX_PACKET_G);
  if (packets > MAX_PACKETS) return { kind: "bulk", group, packets };
  const full = Math.floor(weightG / MAX_PACKET_G);
  const rest = weightG - full * MAX_PACKET_G;
  const postage = full * packetCost(group, MAX_PACKET_G) + (rest > 0 ? packetCost(group, rest) : 0);
  const registration = registered ? REGISTRATION_FEE * packets : 0;
  return { kind: "rate", group, packets, postage, registration, total: postage + registration, weightG };
}
