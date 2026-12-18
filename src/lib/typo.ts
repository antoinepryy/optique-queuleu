// Espace insécable avant « : », « ; », « ? » et « ! », pour que ces signes ne
// se retrouvent jamais seuls en début de ligne.
export const frTypo = (text: string) => text.replace(/ +([:;?!])/g, "\u00a0$1");
