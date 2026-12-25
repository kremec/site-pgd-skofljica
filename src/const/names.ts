export const SITE_TITLE = "PGD Škofljica";
export const ORGANIZATION_NAME = "Prostovoljno gasilsko društvo Škofljica";
export const SITE_DESCRIPTION =
  "Prostovoljno gasilsko društvo Škofljica je osrednje gasilsko društvo v občini Škofljica. Spoznajte naše delo, vozila in mladino ter spremljajte novice.";

export const CONTACT_EMAIL = "pgdskofljica@siol.net";
export const CONTACT_EMAIL_LINK = `mailto:${CONTACT_EMAIL}`;
export const YOUTH_EMAIL = "mladina@pgd-skofljica.si";
export const YOUTH_EMAIL_LINK = `mailto:${YOUTH_EMAIL}`;

function contact(name: string, phone: string) {
  return { name, phone, phoneLink: `tel:${phone.replaceAll(" ", "")}` };
}

export const PRESIDENT = contact("Franc Kraškovic", "+386 31 826 200");
export const COMMANDER = contact("Matic Trtnik", "+386 41 561 934");
export const YOUTH_MENTOR = contact("Gašper Vešligaj", "+386 40 379 212");

export const FACEBOOK_URL = "https://www.facebook.com/pgdskofljica";
