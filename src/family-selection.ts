export function initialFamily(families: { id: string }[], remembered: string | null): string {
 if (remembered && families.some(family => family.id === remembered)) return remembered;
 return families.length === 1 ? families[0].id : '';
}
