export function artwork(name: string) {
  return import.meta.env.BASE_URL + 'art/' + name + '.webp'
}
