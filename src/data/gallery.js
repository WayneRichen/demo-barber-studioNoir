export const categories = [
  { id: 'pomade', name: '經典油頭' },
  { id: 'fade', name: '漸層推剪' },
  { id: 'perm', name: '紋理燙髮' },
  { id: 'korean', name: '韓系質感' },
]

export const works = [
  { id: 1, image: 'work-01', title: '復古後梳', category: 'pomade', stylist: 'leon' },
  { id: 2, image: 'work-02', title: '紳士修容', category: 'pomade', stylist: 'leon' },
  { id: 3, image: 'work-03', title: '經典側分', category: 'pomade', stylist: 'marcus' },
  { id: 4, image: 'work-04', title: '紳士旁分', category: 'pomade', stylist: 'leon' },
  { id: 5, image: 'work-05', title: '蓬巴度', category: 'pomade', stylist: 'leon' },
  { id: 6, image: 'work-06', title: '霧面短油頭', category: 'pomade', stylist: 'ethan' },
  { id: 7, image: 'work-07', title: '低漸層紋理', category: 'fade', stylist: 'marcus' },
  { id: 8, image: 'work-08', title: '鬍鬚銜接漸層', category: 'fade', stylist: 'marcus' },
  { id: 9, image: 'work-09', title: '線條雕刻', category: 'fade', stylist: 'marcus' },
  { id: 10, image: 'work-10', title: '高漸層', category: 'fade', stylist: 'marcus' },
  { id: 11, image: 'work-11', title: '捲髮漸層', category: 'fade', stylist: 'leon' },
  { id: 12, image: 'work-12', title: '中漸層', category: 'fade', stylist: 'marcus' },
  { id: 13, image: 'work-13', title: '蓬鬆捲燙', category: 'perm', stylist: 'arthur' },
  { id: 14, image: 'work-14', title: '大捲度燙', category: 'perm', stylist: 'arthur' },
  { id: 15, image: 'work-15', title: '自然紋理燙', category: 'perm', stylist: 'arthur' },
  { id: 16, image: 'work-16', title: '慵懶波浪', category: 'perm', stylist: 'arthur' },
  { id: 17, image: 'work-17', title: '韓系瀏海', category: 'korean', stylist: 'ethan' },
  { id: 18, image: 'work-18', title: '黑白質感', category: 'korean', stylist: 'ethan' },
  { id: 19, image: 'work-19', title: '層次中長髮', category: 'korean', stylist: 'ethan' },
]

export const getCategory = (id) => categories.find((c) => c.id === id)
