export const AFFILIATE_LINKS: Record<string, string> = {
  cybet: "https://cybetplay.com/tluy6cbpp",
  bitstarz: "https://bzstarz1.com/b196c322b",
  "7bit": "https://7bit.partners/p4i4w1udu",
  mirax: "https://mirax.partners/p4fp2iusj",
  trustdice: "https://trustdice.win/?ref=u_peterp",
  betfury: "https://betfury.bet/df1865703",
  "1xpartners": "https://1xaff.top/L?tag=d_6343102m_72675c_&site=6343102&ad=72675",
  melbet: "https://refpa3665.com/L?tag=d_6343109m_18757c_&site=6343109&ad=18757&r=registration",
  "melbet-app": "https://refpa3665.com/L?tag=d_6343109m_18775c_&site=6343109&ad=18775",
};

export const MELBET_PROMOTION = {
  id: "13510848",
  website: "aviatorcrashgame.com",
  campaign: "default",
  currency: "USD",
  btag: "d_6343109m_45415c_PETERMEL",
  code: "PETERMEL",
};

export function getAffiliateUrl(slug: string): string | null {
  return AFFILIATE_LINKS[slug] ?? null;
}

export function affiliateHref(slug: string): string {
  return `/go/${slug}`;
}
