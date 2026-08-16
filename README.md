# RoboPath Website

這是一個可直接部署到 **GitHub Pages** 的 RoboPath 專案介紹／下載頁。

## 檔案

- `index.html`：首頁
- `styles.css`：樣式
- `script.js`：簡單互動
- `assets/robopath-icon.png`：App Icon
- `assets/robopath-logo.png`：RoboPath Logo

## 上線前一定要改

在 `index.html` 搜尋：

```text
YOUR_GITHUB_USERNAME
```

替換成你的 GitHub 使用者名稱。

如果 Repository 名稱不是 `RoboPath`，也請一起修改網址中的 Repository 名稱。

## GitHub Pages 部署

1. 建立 GitHub Repository，例如 `RoboPath`
2. 把這個資料夾內的檔案上傳到 Repository 根目錄
3. GitHub → Repository → **Settings**
4. 左側選 **Pages**
5. Source 選 **Deploy from a branch**
6. Branch 選 `main`，Folder 選 `/ (root)`
7. 儲存後等待 GitHub Pages 完成部署

## 下載版本

推薦把程式檔放在：

**GitHub → Releases**

網站的「下載最新版本」按鈕會連到：

```text
https://github.com/YOUR_GITHUB_USERNAME/RoboPath/releases/latest
```

## 上游專案與授權

RoboPath 是基於 **MATRIXblock Mini R4** 修改與延伸的非官方專案。

在公開發布 RoboPath 程式本體前，請務必：

1. 找到 MATRIXblock Mini R4 的原始專案頁。
2. 確認其 `LICENSE`、`NOTICE`、README 與第三方授權要求。
3. 若授權要求保留原版權聲明、公開修改內容、使用相同授權、標示修改內容等，請完整遵守。
4. 若原專案沒有授權，或授權不允許你重新散布，單純加入免責聲明並不能取得散布權。
5. 若使用原作者名稱、Logo、品牌名稱或商標，請避免造成官方合作、認證或背書的誤解。

## 免責聲明

網站內已加入一份較完整的「非官方／來源／著作權／風險／權利聯絡」聲明。
但這只是網站文字，不是法律授權，也不能覆蓋原專案的授權條件。

若此專案準備公開大量散布、商業販售或涉及硬體／韌體安全責任，建議再由熟悉所在地法律的專業人士檢視。
