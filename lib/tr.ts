// =============================================
// Türkçe özel isim ekleri (ünlü uyumu ve ünsüz benzeşmesi)
// Örn: Üsküdar'da, Beşiktaş'ta, Şişli'de, Kadıköy'ün, Fatih'e
// =============================================

const VOWELS = "aeıioöuüAEIİOÖUÜ";
const BACK = "aıouAIOU";
const HARD = "çfhkpsştÇFHKPSŞT";

function lastVowel(word: string): string {
    for (let i = word.length - 1; i >= 0; i--) if (VOWELS.includes(word[i])) return word[i].toLocaleLowerCase("tr");
    return "e";
}

const endsWithVowel = (w: string) => VOWELS.includes(w[w.length - 1]);

/** Bulunma eki: Üsküdar'da, Beşiktaş'ta, Şişli'de */
export function trDe(name: string): string {
    const v = BACK.includes(lastVowel(name)) ? "a" : "e";
    const c = HARD.includes(name[name.length - 1]) ? "t" : "d";
    return `${name}'${c}${v}`;
}

/** Bulunma + ki: Üsküdar'daki */
export function trDeki(name: string): string {
    return `${trDe(name)}ki`;
}

/** Tamlayan eki: Üsküdar'ın, Şişli'nin, Kadıköy'ün */
export function trNin(name: string): string {
    const lv = lastVowel(name);
    const v = "aı".includes(lv) ? "ı" : "ei".includes(lv) ? "i" : "ou".includes(lv) ? "u" : "ü";
    return `${name}'${endsWithVowel(name) ? "n" : ""}${v}n`;
}

/** Yönelme eki: Üsküdar'a, Şişli'ye */
export function trYe(name: string): string {
    const v = BACK.includes(lastVowel(name)) ? "a" : "e";
    return `${name}'${endsWithVowel(name) ? "y" : ""}${v}`;
}
