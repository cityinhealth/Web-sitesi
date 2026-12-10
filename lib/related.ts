import { ALL_BLOG_POSTS, type BlogPostData } from "@/lib/data/all-blog-posts";

// =============================================
// İç linkleme yardımcıları
// - Blog yazısı → ilgili yazılar: aynı kategoride döngüsel sırayla seçilir,
//   böylece her yazı en az birkaç farklı yazıdan link alır.
// - Hizmet sayfası → ilgili yazılar: slug/başlık/etiket kelime eşleşmesiyle.
// =============================================

const STOP = new Set([
    "evde", "serum", "serumu", "serumlari", "tedavi", "tedavisi", "tedavileri", "hizmet", "hizmeti", "hizmetleri",
    "istanbul", "faydalari", "faydalar", "bakim", "bakimi", "nedir", "nasil", "icin", "ile", "rehber", "rehberi",
    "uygulama", "uygulamalari", "saglik", "ve", "the", "asit", "doktoru", "doktor",
]);

function norm(s: string): string {
    return s
        .toLocaleLowerCase("tr")
        .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
        .replace(/[^a-z0-9+]+/g, " ");
}

function tokens(...parts: string[]): string[] {
    return [...new Set(norm(parts.join(" ")).split(" ").filter((w) => w.length >= 3 && !STOP.has(w)))];
}

const match = (a: string, b: string) => a === b || (a.length >= 5 && b.length >= 5 && (a.startsWith(b.slice(0, 5)) || b.startsWith(a.slice(0, 5))));

function score(serviceTokens: string[], post: BlogPostData): number {
    const slugT = tokens(post.slug.replace(/-/g, " "));
    const otherT = tokens(post.title, post.tags.join(" "));
    let s = 0;
    for (const t of serviceTokens) {
        if (slugT.some((p) => match(t, p))) s += 3;
        else if (otherT.some((p) => match(t, p))) s += 1;
    }
    return s;
}

// Hizmet kategorisi → ilgili blog kategorileri
const CATEGORY_MAP: Record<string, string[]> = {
    "evde-serum-tedavi": ["Evde Serum", "Evde Tedavi İşlemleri"],
    "evde-hemsirelik": ["Evde Hemşirelik"],
    "evde-doktor": ["Evde Doktor"],
    "evde-kan-alma-laboratuvar": ["Laboratuvar", "Evde Teşhis", "Evde Doktor"],
    "evde-fizik-tedavi": ["Fizik Tedavi", "Evde Bakım", "Evde Doktor"],
    "evde-bakim": ["Evde Bakım"],
    "evde-yara-bakimi": ["Evde Hemşirelik"],
    "saglik-danismanlik": ["Genel", "Evde Sağlık", "Evde Bakım"],
    "geleneksel-ve-tamamlayici-tip": ["Genel", "Evde Sağlık", "Evde Serum"],
};

// Elle seçilmiş, kelime eşleşmesinin yakalayamadığı güçlü konu bağlantıları
const SERVICE_HINTS: Record<string, string[]> = {
    "kronik-yara-tedavisi": ["evde-basi-yarasi-dekubitus-tedavisi"],
    "evde-trakeostomi-bakimi": ["evde-nebulizasyon-solunum-tedavisi"],
};

function hash(s: string): number {
    let h = 0;
    for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
}

/** Hizmet sayfası için en alakalı blog yazıları: önce hizmete özel eşleşmeler,
 *  sonra aynı alandaki yazılar (hizmete göre döndürülerek, linkler yazılara dağılsın). */
export function getPostsForService(
    service: { slug: string; title: string },
    category: { slug: string; name: string },
    limit = 3,
): BlogPostData[] {
    const svcT = tokens(service.slug.replace(/-/g, " "), service.title);
    const direct = ALL_BLOG_POSTS
        .map((p, i) => ({ p, i, s: score(svcT, p) }))
        .filter((x) => x.s >= 3)
        .sort((a, b) => b.s - a.s || a.i - b.i)
        .map((x) => x.p);
    const hinted = (SERVICE_HINTS[service.slug] || [])
        .map((slug) => ALL_BLOG_POSTS.find((p) => p.slug === slug))
        .filter((p): p is BlogPostData => !!p);
    const out = [...hinted, ...direct.filter((p) => !hinted.includes(p))].slice(0, limit);
    const cats = CATEGORY_MAP[category.slug] || [];
    const pool = ALL_BLOG_POSTS.filter((p) => cats.includes(p.category) && !out.includes(p));
    const start = pool.length ? hash(service.slug) % pool.length : 0;
    for (let k = 0; k < pool.length && out.length < limit; k++) out.push(pool[(start + k) % pool.length]);
    return out;
}

/** Blog yazısı için ilgili yazılar: aynı kategoride döngüsel, eksikse genel listeden döngüsel. */
export function getRelatedPosts(slug: string, limit = 3): BlogPostData[] {
    const idx = ALL_BLOG_POSTS.findIndex((p) => p.slug === slug);
    if (idx < 0) return [];
    const post = ALL_BLOG_POSTS[idx];
    const same = ALL_BLOG_POSTS.filter((p) => p.category === post.category);
    const pos = same.findIndex((p) => p.slug === slug);
    const out: BlogPostData[] = [];
    for (let k = 1; k < same.length && out.length < limit; k++) out.push(same[(pos + k) % same.length]);
    for (let k = 1; k < ALL_BLOG_POSTS.length && out.length < limit; k++) {
        const p = ALL_BLOG_POSTS[(idx + k) % ALL_BLOG_POSTS.length];
        if (!out.includes(p) && p.slug !== slug) out.push(p);
    }
    return out;
}
