import assert from "node:assert/strict";
import test from "node:test";
import * as affiliate from "../src/lib/affiliate-links.ts";

const suppliedLinks = {
  "1xpartners": "https://1xaff.top/L?tag=d_6343102m_72675c_&site=6343102&ad=72675",
  melbet: "https://refpa3665.com/L?tag=d_6343109m_18757c_&site=6343109&ad=18757&r=registration",
  "melbet-app": "https://refpa3665.com/L?tag=d_6343109m_18775c_&site=6343109&ad=18775",
};

for (const [slug, url] of Object.entries(suppliedLinks)) {
  test(`${slug} preserves the supplied URL and tracking parameters`, () => {
    assert.equal(affiliate.getAffiliateUrl(slug), url);
    assert.equal(affiliate.affiliateHref(slug), `/go/${slug}`);
  });
}

test("Melbet registration and app installation use different destinations", () => {
  assert.notEqual(affiliate.getAffiliateUrl("melbet"), affiliate.getAffiliateUrl("melbet-app"));
});

test("Melbet promo metadata is preserved without rewriting either destination", () => {
  assert.deepEqual(affiliate.MELBET_PROMOTION, {
    id: "13510848",
    website: "aviatorcrashgame.com",
    campaign: "default",
    currency: "USD",
    btag: "d_6343109m_45415c_PETERMEL",
    code: "PETERMEL",
  });
});

const existingLinks = {
  cybet: "https://cybetplay.com/tluy6cbpp",
  bitstarz: "https://bzstarz1.com/b196c322b",
  "7bit": "https://7bit.partners/p4i4w1udu",
  mirax: "https://mirax.partners/p4fp2iusj",
  trustdice: "https://trustdice.win/?ref=u_peterp",
  betfury: "https://betfury.bet/df1865703",
};

for (const [slug, url] of Object.entries(existingLinks)) {
  test(`${slug} keeps its existing affiliate destination`, () => {
    assert.equal(affiliate.getAffiliateUrl(slug), url);
  });
}

test("unknown affiliate slugs do not produce an external destination", () => {
  assert.equal(affiliate.getAffiliateUrl("not-a-casino"), null);
});

const betfurySubIdLinks = {
  casinos: "https://betfury.bet/dqyriko9n",
  bonuses: "https://betfury.bet/dx2oeukdd",
  aviatorapp: "https://betfury.bet/djdcid4yd",
};

for (const [page, url] of Object.entries(betfurySubIdLinks)) {
  test(`betfury ${page} uses its own per-page promo link`, () => {
    assert.equal(affiliate.getAffiliateUrlForPage("betfury", page), url);
  });
}

test("betfury per-page links differ from each other and from the default", () => {
  const urls = Object.values(betfurySubIdLinks);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    assert.notEqual(url, affiliate.getAffiliateUrl("betfury"));
  }
});

test("betfury without a known page falls back to the default link", () => {
  assert.equal(
    affiliate.getAffiliateUrlForPage("betfury", undefined),
    "https://betfury.bet/df1865703",
  );
  assert.equal(
    affiliate.getAffiliateUrlForPage("betfury", "homepage"),
    "https://betfury.bet/df1865703",
  );
});

test("affiliateHref adds the src parameter only when a page is given", () => {
  assert.equal(affiliate.affiliateHref("betfury", "casinos"), "/go/betfury?src=casinos");
  assert.equal(affiliate.affiliateHref("betfury"), "/go/betfury");
});

const xpartnersBase = "https://1xaff.top/L?tag=d_6343102m_72675c_";
for (const page of ["casinos", "bonuses", "aviatorapp"]) {
  test(`1xpartners ${page} appends its SubID to the tag`, () => {
    assert.equal(
      affiliate.getAffiliateUrlForPage("1xpartners", page),
      `${xpartnersBase}${page}&site=6343102&ad=72675`,
    );
  });
}

test("1xpartners without a known page falls back to the default link", () => {
  assert.equal(
    affiliate.getAffiliateUrlForPage("1xpartners", undefined),
    `${xpartnersBase}&site=6343102&ad=72675`,
  );
  assert.equal(
    affiliate.getAffiliateUrlForPage("1xpartners", "homepage"),
    `${xpartnersBase}&site=6343102&ad=72675`,
  );
});
