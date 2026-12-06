export function artwork(name: string) {
  return new URL(import.meta.env.BASE_URL + 'art/' + name + '.webp', document.baseURI).href
}
