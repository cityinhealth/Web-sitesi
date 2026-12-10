import { ALL_SERVICE_CATEGORIES } from "@/lib/data/services";

// Header (client component) icin hafif menu verisi.
// Tam hizmet icerigini tarayici paketine gondermemek icin sadece
// menude gosterilen alanlar sunucuda hazirlanir.
export interface NavCategory {
    slug: string;
    name: string;
    serviceCount: number;
    services: { slug: string; title: string }[];
}

export function getNavCategories(): NavCategory[] {
    return ALL_SERVICE_CATEGORIES.map((cat) => ({
        slug: cat.slug,
        name: cat.name,
        serviceCount: cat.services.length,
        services: cat.services.slice(0, 6).map((s) => ({ slug: s.slug, title: s.title })),
    }));
}
