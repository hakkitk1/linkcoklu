// Site alt yolda yayınlanabilir (GitHub Pages: /linkcoklu). Tüm iç
// bağlantılar buradan geçer; Node testlerinde import.meta.env yok, kök '/'.
const KOK = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
export const yol = (p = '/') => KOK + p;
