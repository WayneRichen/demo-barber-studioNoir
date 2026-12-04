# STUDIO NOIR｜男士理髮官方網站

高級男士理髮店的作品集網站，整合前端線上預約流程（無後端 API）。

- React 19 + Vite + Tailwind CSS v4
- React Router（HashRouter，相容 GitHub Pages）
- Framer Motion 動畫

## 開發

```bash
npm install
npm run dev
```

## 部署到 GitHub Pages

使用 GitHub Actions 自動部署（`.github/workflows/deploy.yml`）：

1. 推送到 GitHub repo 的 `main` 分支
2. repo → Settings → Pages → Source 選 **GitHub Actions**
3. 之後每次推送 `main` 都會自動 lint、build 並部署；也可以在 Actions 頁面手動執行

`vite.config.js` 已設定 `base: './'`，任何 repo 名稱都能直接部署。

## 預約邏輯

| 規則 | 實作 |
| --- | --- |
| 營業時間 | 10:00–20:00，每小時一個時段，週一公休 |
| 可預約範圍 | 今天起 30 天內 |
| 服務佔用時段 | `ceil(服務分鐘 / 60)`，例如燙髮 150 分鐘佔 3 格 |
| 連續空檔判斷 | 開始時段與其後所需時段都必須空著，且不可超過 20:00 打烊 |
| 時段狀態 | 可預約／已預約／時間不足（空著但連續時間不夠）／已過 |
| 設計師休假 | 每週固定休假 + 特休日期 + 近期已滿 |
| 不指定設計師 | 任一位設計師可接即可預約，確認時指派當天最空閒者 |
| 既有預約 | 以「設計師＋日期」為種子產生固定假資料，多時段預約連續佔用 |
| 新增預約 | 存入 localStorage，該時段與後續佔用時段即變成「已預約」 |

主要程式：`src/lib/booking.js`

## 圖片來源

所有圖片來自 [Unsplash](https://unsplash.com)，依 Unsplash License 免費使用。



> 店家地址、電話、LINE、設計師資料皆為虛構，僅供作品展示。
