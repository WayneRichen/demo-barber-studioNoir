export const services = [
  {
    id: 'cut',
    name: '經典剪髮',
    price: 800,
    duration: 45,
    image: 'svc-cut',
    summary: '依頭型、髮流與生活習慣，修出耐看的輪廓。',
    includes: ['髮型諮詢', '精準剪裁', '基礎吹整'],
  },
  {
    id: 'cut-wash',
    name: '剪髮＋洗髮',
    price: 1000,
    duration: 60,
    image: 'svc-wash',
    summary: '剪後細碎髮徹底沖淨，搭配頭皮按摩。',
    includes: ['髮型諮詢', '精準剪裁', '洗髮與頭皮按摩', '吹整'],
  },
  {
    id: 'cut-style',
    name: '剪髮＋造型',
    price: 1200,
    duration: 75,
    image: 'svc-style',
    summary: '完整剪裁與髮品造型，教你在家也能重現。',
    includes: ['髮型諮詢', '精準剪裁', '洗髮', '髮品造型', '居家整理建議'],
  },
  {
    id: 'perm',
    name: '男士燙髮',
    price: 2800,
    duration: 150,
    image: 'svc-perm',
    summary: '紋理燙、骨感燙、自然捲度，讓頭髮自己有型。',
    includes: ['髮型諮詢', '剪髮', '燙髮', '護髮', '造型'],
  },
  {
    id: 'color',
    name: '男士染髮',
    price: 2500,
    duration: 120,
    image: 'svc-color',
    summary: '低調霧感色系，在光線下才看得出層次。',
    includes: ['色彩諮詢', '剪髮', '染髮', '護色洗護', '造型'],
  },
]

export const getService = (id) => services.find((s) => s.id === id)
