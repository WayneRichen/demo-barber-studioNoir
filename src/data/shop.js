// 店家資訊（作品集用虛構資料）
export const shop = {
  name: 'STUDIO NOIR',
  address: '台北市中山區南京西路 12 巷 8 號 1 樓',
  transit: '捷運中山站 4 號出口，步行約 3 分鐘',
  phone: '02-2521-8800',
  phoneHref: 'tel:+886225218800',
  line: '@studionoir',
  lineHref: 'https://line.me/R/ti/p/@studionoir',
  hours: [
    { days: '週二至週日', time: '10:00 – 20:00' },
    { days: '週一', time: '公休' },
  ],
  mapEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('捷運中山站') + '&z=17&hl=zh-TW&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('捷運中山站'),
}

export const img = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`
