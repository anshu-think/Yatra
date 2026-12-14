import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { placeholderSeo, productSeo, seo, TAGLINE } from "@/content/seo";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";
import { publicPath, robotsTagValue } from "@/lib/site";
import { formatInr } from "@/lib/format-inr";
import { innerRadius } from "@/lib/inner-radius";
import { INDIA_SUBDIVISIONS } from "@/lib/india";
import { isEmail, isIndiaPhone, isPinCode } from "@/lib/validators";

describe("approved SEO copy", () => {
  it("keeps the home strings word for word", () => {
    expect(seo.home.title).toBe("Yatra Incense Sticks | Agarbatti Online in India");
    expect(seo.home.description).toBe(
      "Yatra makes agarbatti in four collections, each drawn from a place in the Ramayan, the Himalayas, Vrindavan and Kashi. Begin your Yatra today."
    );
    expect(seo.home.ogTitle).toBe("Yatra | Begin your Yatra today.");
  });

  it("keeps collection [to confirm] marks", () => {
    expect(seo.collections["ram-niwas"].description).toContain("rose petals [to confirm]");
    expect(seo.collections["parvath-buti"].description).toContain("cinnamon bark [to confirm]");
    expect(seo.collections["vrindavan-kunj"].description).toContain("resin [to confirm]");
    expect(seo.collections["kashi-ghat"].description).toContain("agarwood (oud) [to confirm]");
    expect(seo.collections["kashi-ghat"].ogDescription).toContain("deep [to confirm]");
  });

  it("fills the product template", () => {
    expect(productSeo("PLACEHOLDER Ram Niwas", "Ram Niwas").title).toBe(
      "PLACEHOLDER Ram Niwas | Ram Niwas | Yatra"
    );
  });

  it("does not store the research-only keywords", () => {
    const source = readFileSync(new URL("../content/seo.ts", import.meta.url), "utf8");
    expect(source.toLowerCase()).not.toContain("non-toxic");
    expect(source.toLowerCase()).not.toContain("natural agarbatti");
  });

  it("sends noindex unless indexing is explicitly allowed", () => {
    const previous = process.env.NEXT_PUBLIC_ALLOW_INDEX;
    delete process.env.NEXT_PUBLIC_ALLOW_INDEX;
    expect(robotsTagValue()).toBe("noindex, nofollow");
    process.env.NEXT_PUBLIC_ALLOW_INDEX = "true";
    expect(robotsTagValue()).toBeNull();
    if (previous === undefined) delete process.env.NEXT_PUBLIC_ALLOW_INDEX;
    else process.env.NEXT_PUBLIC_ALLOW_INDEX = previous;
  });

  it("uses the approved tagline", () => {
    expect(TAGLINE).toBe("Begin your Yatra today");
  });

  it("keeps listing identity on /products", () => {
    expect(publicPath("/shop")).toBe("/products");
    expect(publicPath("/shop/ram-niwas")).toBe("/products");
    const meta = pageMetadata(placeholderSeo("Products"), "/products");
    expect(String(meta.alternates?.canonical)).toMatch(/\/products$/);
    expect(String(meta.openGraph?.url)).toMatch(/\/products$/);
    expect(String(meta.alternates?.canonical)).not.toContain("/shop");
    const crumbs = breadcrumbJsonLd([{ name: "Products", path: "/products" }]);
    const item = crumbs.itemListElement[0].item as string;
    expect(item).toMatch(/\/products$/);
    expect(item).not.toContain("/shop");
    const offer = productJsonLd({
      name: "Ram Niwas",
      description: "PLACEHOLDER. Real blend to confirm.",
      slug: "ram-niwas",
      sku: "PLACEHOLDER-001",
      imagePath: "/images/product/placeholder-pack.png",
    });
    expect(offer.name).toBe("Ram Niwas");
    expect(offer).not.toHaveProperty("description");
    expect(offer).not.toHaveProperty("sku");
    expect(offer.offers.url).toMatch(/\/products\/ram-niwas$/);
    expect(offer.offers.url).not.toContain("/shop");
    expect(offer.offers).not.toHaveProperty("price");
    expect(offer.offers).not.toHaveProperty("priceCurrency");
    expect(offer.offers).not.toHaveProperty("availability");
    expect(offer.image[0]).toMatch(/\/images\/product\/placeholder-pack\.png$/);
    expect(offer.offers).not.toHaveProperty("priceValidUntil");
    expect(offer.offers).not.toHaveProperty("shippingDetails");
    expect(offer.offers).not.toHaveProperty("hasMerchantReturnPolicy");
    expect(JSON.stringify(offer)).not.toContain("PLACEHOLDER");
    expect(JSON.stringify(offer)).not.toContain("to confirm");
    const rendered = pageMetadata(seo.collections["ram-niwas"], "/collections/ram-niwas");
    expect(String(rendered.description)).not.toContain("[to confirm]");
    expect(String(rendered.openGraph?.description)).not.toContain("[to confirm]");
    expect(offer.image[0]).not.toContain("localhost");
  });
});

describe("money and radius", () => {
  it("formats rupees in major units", () => {
    expect(formatInr(100)).toBe("₹100");
    expect(formatInr(1299)).toBe("₹1,299");
  });

  it("matches the concentric examples", () => {
    expect(innerRadius(12, 0, 4, 16)).toBe(8);
    expect(innerRadius(12, 1, 4, 16)).toBe(7);
    expect(innerRadius(12, 0, 12, 16)).toBe(6);
    expect(innerRadius(24, 1, 8, 16)).toBe(15);
  });
});

describe("india and validators", () => {
  it("lists 36 current subdivisions", () => {
    expect(INDIA_SUBDIVISIONS).toHaveLength(36);
    expect(INDIA_SUBDIVISIONS.map((item) => item.code)).toContain("IN-TS");
    expect(INDIA_SUBDIVISIONS.map((item) => item.code)).not.toContain("IN-TG");
  });

  it("checks email, phone and PIN", () => {
    expect(isEmail("a@b.co")).toBe(true);
    expect(isIndiaPhone("9876543210")).toBe(true);
    expect(isIndiaPhone("+919876543210")).toBe(true);
    expect(isPinCode("560001")).toBe(true);
    expect(isPinCode("5600")).toBe(false);
  });
});
