# RoboPath

<p align="center">
  <img src="assets/robopath-logo.png" alt="RoboPath" width="620">
</p>

<p align="center">
  <strong>基於 MATRIXblock Mini R4 修改與延伸的非官方專案</strong>
</p>

<p align="center">Windows · iOS · Plugin Converter</p>

---

## 關於 RoboPath

RoboPath 是基於 **MATRIXblock Mini R4** 修改與延伸的非官方版本。

專案針對實際使用情境重新整理介面、工具與操作方式，並提供 Windows 與 iOS 版本。

## Windows / iOS

| 功能 | Windows | iOS |
|---|:---:|:---:|
| RoboPath 主要功能 | ✅ | ✅ |
| 公分轉換 | ✅ | ✅ |
| 程式編輯 | ✅ | ❌ |
| 插件 | ✅ | ✅* |

\* iOS 受到平台限制。舊 Windows 插件若使用 `main.py`，可能需要轉換成 iOS 使用的 `main.js`。

> **iOS 版除了程式編輯之外，其餘 RoboPath 功能都保留。**

## 下載

Windows 與 iOS 版本統一由 GitHub Release 提供：

**https://github.com/QAQ0722/RoboPath/releases/tag/RoboPath**

請在 Release 頁面下載適合自己平台的版本。

## RoboPath 插件轉換器

RoboPath 官網最下方提供插件轉換器，可協助把舊 Windows 插件轉成 iOS 可讀取的格式。

轉換器會：

- 保留原本的 `main.py`
- 產生 iOS 使用的 `main.js`
- 在 `mod.json` 加入 `ios_entry`
- 輸出同時保留 Windows / iOS 入口的插件 ZIP
- 全程在瀏覽器本機處理，不會把插件上傳到伺服器

自動轉換最適合原本就以 JavaScript 為主要功能、Python 只負責載入的插件。

純 Python、PySide6、`subprocess`、系統 Hook 或依賴桌面環境的插件，可能仍需要人工調整。

## 上游專案與來源

RoboPath 是以 **MATRIXblock Mini R4** 為基礎進行修改與延伸。

MATRIXblock Mini R4 的原始程式、素材、名稱、商標及其他相關內容，其權利仍屬原作者或各自權利人所有。

RoboPath 並不是 MATRIXblock Mini R4 的官方版本、官方分支、官方續作或官方合作產品。

## 免責聲明

RoboPath 是非官方社群修改專案。

除非另有明確書面授權，RoboPath 與 MATRIXblock Mini R4 的原作者、開發團隊、商標持有人或相關公司之間，不存在隸屬、合作、贊助、背書或官方認可關係。

本專案依「現狀」提供，不保證無錯誤、不中斷、完全相容或符合任何特定用途。使用者應自行備份重要資料並評估使用風險。

MATRIXblock Mini R4、第三方程式庫、素材、名稱、商標及其他第三方內容的權利，仍屬各自權利人所有。RoboPath 的免責聲明不會取代或改變任何上游或第三方授權條款。

如相關權利人認為本專案涉及著作權、商標、授權、署名或其他權利問題，請透過本 Repository 的 GitHub Issues 或其他公開聯絡方式提出，我們會進行確認並視情況修正、標示或移除相關內容。

---

<p align="center">
  <img src="assets/robopath-icon.png" alt="RoboPath Icon" width="96">
</p>

<p align="center">
  <strong>RoboPath</strong><br>
  Unofficial community modified project
</p>
