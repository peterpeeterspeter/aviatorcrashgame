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

// Per-page links generated in the partner portals (5 Dec 2026), one per
// tracked page. Melbet appends the SubID to the tag; Betfury uses a separate
// promo (its own tracking link) per page in campaign "Default Revshare"
// (364906), landing on the registration page. Both report registrations and
// deposits per page.
export type SubIdPage = "casinos" | "bonuses" | "aviatorapp";
export type MelbetPage = SubIdPage; // backwards-compatible alias

const MELBET_BASE_REG = "https://refpa3665.com/L?tag=d_6343109m_18757c_";
const XPARTNERS_BASE = "https://1xaff.top/L?tag=d_6343102m_72675c_";
const MELBET_BASE_APP = "https://refpa3665.com/L?tag=d_6343109m_18775c_";

export const SUBID_LINKS: Record<string, Record<SubIdPage, string>> = {
  melbet: {
    casinos: `${MELBET_BASE_REG}casinos&site=6343109&ad=18757&r=registration`,
    bonuses: `${MELBET_BASE_REG}bonuses&site=6343109&ad=18757&r=registration`,
    aviatorapp: `${MELBET_BASE_REG}aviatorapp&site=6343109&ad=18757&r=registration`,
  },
  "melbet-app": {
    casinos: `${MELBET_BASE_APP}casinos&site=6343109&ad=18775`,
    bonuses: `${MELBET_BASE_APP}bonuses&site=6343109&ad=18775`,
    aviatorapp: `${MELBET_BASE_APP}aviatorapp&site=6343109&ad=18775`,
  },
  betfury: {
    casinos: "https://betfury.bet/dqyriko9n",
    bonuses: "https://betfury.bet/dx2oeukdd",
    aviatorapp: "https://betfury.bet/djdcid4yd",
  },
  // 1xPartners: SubID appended to the tag (partner portal, site 6343102).
  "1xpartners": {
    casinos: `${XPARTNERS_BASE}casinos&site=6343102&ad=72675`,
    bonuses: `${XPARTNERS_BASE}bonuses&site=6343102&ad=72675`,
    aviatorapp: `${XPARTNERS_BASE}aviatorapp&site=6343102&ad=72675`,
  },
};
// Old name kept for the pull request that introduced per-page links.
export const MELBET_SUBID_LINKS = SUBID_LINKS;

export function getAffiliateUrlForPage(
  slug: string,
  page: string | undefined,
): string | null {
  const perPage = SUBID_LINKS[slug];
  if (perPage && page && page in perPage) {
    return perPage[page as SubIdPage];
  }
  return getAffiliateUrl(slug);
}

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

export function affiliateHref(slug: string, page?: SubIdPage): string {
  return page ? `/go/${slug}?src=${page}` : `/go/${slug}`;
}
