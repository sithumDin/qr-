/** Ceylon 3D business details (from the Ceylon 3D brochure). */
export const BUSINESS = {
  name: "Ceylon 3D",
  tagline: "You imagine. We print.",
  standPriceLkr: 650,
  /** PLACEHOLDERS: confirm real weights. Used to estimate parcel weight for shipping quotes. */
  standWeightG: 80,
  packagingG: 50,
  phones: [
    { label: "076 180 9833", tel: "+94761809833" },
    { label: "074 311 7565", tel: "+94743117565" },
  ],
  whatsapp: "94761809833",
  web: "www.ceylon3d.lk",
  facebook: "facebook.com/ceylon3d",
  address: "No 23, Gonavila, Makandura, Sri Lanka",
};
export const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hi Ceylon 3D, I'd like a QR code table stand. My link is: ")}`;
export const STAND_PATH = "/3d-printed-qr-code-stand";
