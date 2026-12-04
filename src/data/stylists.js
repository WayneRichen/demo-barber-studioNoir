import { addDays, startOfToday, toKey } from '../lib/date'

const today = startOfToday()
const rel = (n) => toKey(addDays(today, n))

/**
 * dayOff：每週固定休假（0=週日）
 * leaves：特休日期（相對今天產生，展示「設計師休假不可選」）
 * fullyBookedDays：近期預約已滿的天數
 */
export const stylists = [
  {
    id: 'leon',
    name: 'Leon',
    title: '店長',
    years: 15,
    image: 'stylist-leon',
    specialties: ['經典油頭', '紳士側分', '剃刀修容'],
    style: '俐落、有分寸。好的髮型，是讓人看起來更像自己。',
    bio: '入行十五年，從傳統理髮廳學徒做起。擅長以剪刀與剃刀處理細緻線條，讓油頭在不上髮品時也有形。',
    experience: ['東京男士沙龍 研修', '台北紳士理髮廳 首席設計師', 'STUDIO NOIR 創店店長'],
    dayOff: 3,
    leaves: [],
    fullyBookedDays: 0,
  },
  {
    id: 'marcus',
    name: 'Marcus',
    title: '資深設計師',
    years: 10,
    image: 'stylist-marcus',
    specialties: ['漸層推剪', '線條雕刻', '短髮輪廓'],
    style: '乾淨、精準。每一段漸層都要經得起近看。',
    bio: '對推剪的層次極度講究，從零刻度到剪刀銜接毫無斷層。適合想要清爽、利落、好整理的你。',
    experience: ['國際理容推剪競賽 入選', '信義區男士理髮 資深設計師', 'STUDIO NOIR 推剪教育講師'],
    dayOff: 4,
    leaves: [],
    fullyBookedDays: 0,
  },
  {
    id: 'arthur',
    name: 'Arthur',
    title: '資深設計師',
    years: 8,
    image: 'stylist-arthur',
    specialties: ['紋理燙', '日韓系燙髮', '自然捲整理'],
    style: '鬆弛、自然。燙出來的捲度，要像天生的一樣。',
    bio: '曾在首爾進修男士燙髮，熟悉各種藥劑與捲棒搭配。擅長處理扁塌、硬直或不受控的自然捲。',
    experience: ['首爾男士燙髮 進修', '東區髮廊 燙髮技術總監', 'STUDIO NOIR 資深設計師'],
    dayOff: 2,
    leaves: [rel(9), rel(10), rel(11)],
    fullyBookedDays: 0,
  },
  {
    id: 'ethan',
    name: 'Ethan',
    title: '設計師',
    years: 6,
    image: 'stylist-ethan',
    specialties: ['霧感染色', '韓系短髮', '髮色修正'],
    style: '低調、有層次。顏色不必張揚，但要讓人多看一眼。',
    bio: '色彩學背景出身，擅長暗棕、霧灰、深藍黑等低飽和色系，也處理褪色與色差修正。',
    experience: ['日本色彩技術認證', '大安區沙龍 染髮設計師', 'STUDIO NOIR 設計師'],
    dayOff: 5,
    leaves: [],
    fullyBookedDays: 12,
  },
]

export const getStylist = (id) => stylists.find((s) => s.id === id)
