/** Satu tempat untuk mengubah kontak & link. */
export const SITE = {
  name: "Riski Al Julian",
  whatsapp: "628818202500", // 08818202500 format internasional
  instagram: "https://instagram.com/riskialjulian_24",
  instagramHandle: "@riskialjulian_24",
  tiktok: "https://www.tiktok.com/@.r24sky",
  tiktokHandle: "@.r24sky",
  fxBotStore: "https://fxbot-store.web.app/",
  smartBusiness: "https://smartbusiness-id.netlify.app/",
  photoboothStudio: "https://www.photoboothstudio.web.id",
} as const;

export const waLink = (text = "Halo Riski, saya ingin berdiskusi.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
