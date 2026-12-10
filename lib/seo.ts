import type { Metadata } from "next";

// =============================================
// Ortak SEO metadata yardimcisi
// Her sayfa icin title, description, canonical, Open Graph ve Twitter
// etiketlerini tek yerden ve tutarli sekilde uretir.
// =============================================

export const SITE_URL = "https://www.cityinhealth.com";
export const SITE_NAME = "City in Health";
export const DEFAULT_OG_IMAGE = "/og-default.jpg";

const BRAND_SUFFIX = " | City in Health";
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 160;

// Kisa aciklamalari tamamlamak icin kullanilan, sitede zaten yer alan bilgiler.
// [ek, metinde zaten varsa eklenmemesi icin kontrol]
const DESC_FILLERS: [string, RegExp][] = [
    [" Lisanslı ve deneyimli ekibimiz evinize geliyor.", /ekib|hemşire ile|hemşire desteği/i],
    [" İstanbul'un 39 ilçesinde 7/24 hizmet.", /39 ilçe/i],
    [" Steril, tek kullanımlık malzeme kullanılır.", /steril/i],
    [" Randevu ve bilgi için hemen arayın.", /arayın/i],
    [" City in Health güvencesiyle.", /City in Health/i],
];

/** Basligi 60 karaktere sigdirir: once marka ekini, gerekirse kelime sonundan kisaltir. */
export function fitTitle(title: string): string {
    let t = title.trim();
    if (t.length <= TITLE_MAX) return t;
    if (t.endsWith(BRAND_SUFFIX)) t = t.slice(0, -BRAND_SUFFIX.length).trim();
    if (t.length <= TITLE_MAX) return t;
    const cut = t.slice(0, TITLE_MAX + 1);
    const sep = Math.max(cut.lastIndexOf(" | "), cut.lastIndexOf(": "));
    if (sep >= 30) return cut.slice(0, sep).trim();
    return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;\-–|]+$/, "").trim();
}

/** Aciklamayi 120-160 karakter araligina getirir. */
export function fitDescription(desc: string): string {
    let d = desc.replace(/\s+/g, " ").trim();
    for (const [f, skip] of DESC_FILLERS) {
        if (d.length >= DESC_MIN) break;
        if (skip.test(d)) continue;
        const base = d.replace(/[.!]?$/, ".");
        if (base.length + f.length <= DESC_MAX) d = base + f;
    }
    if (d.length <= DESC_MAX) return d;
    // Cumle sonundan kes; olmazsa kelime sonundan.
    const cut = d.slice(0, DESC_MAX);
    const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "));
    if (end >= DESC_MIN - 1) return cut.slice(0, end + 1).trim();
    return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;\-–✓]+$/, "").trim() + "…";
}

interface PageMetaInput {
    title: string;
    description: string;
    /** Site ici yol, ornegin "/blog/yazi" */
    path: string;
    image?: string;
    imageAlt?: string;
    type?: "website" | "article";
    publishedTime?: string;
}

export function pageMeta({ title, description, path, image, imageAlt, type = "website", publishedTime }: PageMetaInput): Metadata {
    const t = fitTitle(title);
    const d = fitDescription(description);
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    const img = image || DEFAULT_OG_IMAGE;
    const images = [{ url: img, alt: imageAlt || t, ...(img === DEFAULT_OG_IMAGE ? { width: 1200, height: 630 } : {}) }];
    return {
        title: t,
        description: d,
        alternates: { canonical: path },
        openGraph: {
            title: t,
            description: d,
            url,
            siteName: SITE_NAME,
            locale: "tr_TR",
            type,
            images,
            ...(type === "article" && publishedTime ? { publishedTime } : {}),
        },
        twitter: {
            card: "summary_large_image",
            title: t,
            description: d,
            images: [img],
        },
    };
}
