/* ══════════════════════════════════════════════════════════════
   2026.12.20-24 熊本・阿蘇 小旅行 — 網站設定檔
   ──────────────────────────────────────────────────────────────
   這個檔案和 index.html 放在同一個資料夾。
   行程、花費、購物清單都在 Google Sheet；這裡放「不太會變」的東西：
   航班、住宿、租車、每天大概去哪。
   ══════════════════════════════════════════════════════════════ */

window.TRIP_CONFIG = {

  /* ── 後端連線 ───────────────────────────────── */
  SHEET_ID: '1j_Y22SG6Vy2xvizdB6AjugAAWBi7p6IkSL9NUM1HVIs',

  // ⬇️ 部署 Apps Script 後，把「網頁應用程式」網址貼進來
  GAS_URL: 'https://script.google.com/macros/s/AKfycbwLhi1HvTgXaapOH-MTXsJkl_rmDB6rOS9p4ZjDSg4PEv6CaYrIjYQWQD4TlZHR0T0C/exec',

  TOKEN: 'yYpwaeAYk9arRdkqyfhGPrb45xIwgGK6IC2AediI',   // 要和 Code.gs 一樣

  /* ── 基本資訊 ───────────────────────────────── */
  標題:     '熊本・阿蘇 小旅行',
  副標題:   '2026/12/20 – 12/24　桃園出發　5天4夜',
  出發日:   '2026/12/20',
  天數:     5,
  同行人數: 2,
  主題色:   '#1A6E8E',

  /* 封面 */
  封面標題: '熊本',
  封面小字: '熊本・阿蘇',
  封面副標: '桃園出發・5天4夜',
  直書標語: '兩個人，去熊本走走。',
  印章字:   '小旅行',
  路線:     '桃園 ✈ 熊本機場 → 南阿蘇 → 熊本市 ✈ 桃園',
  // 封面插圖：把卡通圖存成 family.png 放進 GitHub（跟 index.html 同一層）就會出現

  /* 日幣 → 台幣：1 日幣大約幾台幣 */
  匯率: 0.203,
  幣別符號: '¥',

  /* ── 分帳成員（對應花費表 F~J 欄） ─────────────── */
  成員: [
    { 名稱: '揚',     權重: 1 },
    { 名稱: '茹',     權重: 1 },
    { 名稱: '永和家', 權重: 1, 預設分攤: false },   // 買給家人的才勾，記帳時預設不勾
    { 名稱: '揚家',   權重: 1, 預設分攤: false },
    { 名稱: '茹家',   權重: 1, 預設分攤: false }
  ],

  /* 行李清單的人（對應行前確認分頁的欄位） */
  行李成員: ['揚', '茹'],

  /* ── ✈️ 航班 ───────────────────────────────── */
  航班: [
    { 方向: '去程', 日期: '2026/12/20', 航空: '星宇航空', 班號: 'JX846',
      從: 'TPE', 從名: '桃園 第一航廈', 起飛: '07:30',
      到: 'KMJ', 到名: '熊本機場',     抵達: '10:35',
      飛行: '2h05m', 機型: 'Airbus A330-900neo', 報到: '建議 05:30 前到機場' },
    { 方向: '回程', 日期: '2026/12/24', 航空: '', 班號: '',
      從: 'KMJ', 從名: '熊本機場', 起飛: '11:00',
      到: 'TPE', 到名: '桃園',     抵達: '',
      飛行: '', 機型: '', 報到: '建議 09:00 前到機場（先給海關確認免稅品再托運）' }
  ],

  /* ── 🏨 住宿 ───────────────────────────────── */
  住宿: [
    { 名稱: 'THE BLOSSOM KUMAMOTO',
      地址: '3 Chome-15-26 Kasuga, Nishi Ward, Kumamoto, 860-0047日本',
      地圖: 'THE BLOSSOM KUMAMOTO',
      入住: '2026/12/20', 入住時間: '15:00',
      退房: '2026/12/24', 退房時間: '11:00',
      備註: '就在 JR 熊本站旁（アミュプラザくまもと），飯店櫃台在 9 樓' }
  ],

  /* ── 🚗 租車（第四天：阿蘇） ─────────────────────── */
  租車: {
    日期:     '2026/12/23',
    取車:     'Toyota 熊本機場店',
    取車地址: '1751 Oyatsu, Mashiki, Kamimashiki District, Kumamoto 861-2204日本',
    取車時間: '09:40',
    還車:     '同一個地方（熊本機場）',
    還車地址: '1751 Oyatsu, Mashiki, Kamimashiki District, Kumamoto 861-2204日本',
    還車時間: '17:50',
    要帶:     '台灣駕照正本＋日文譯本＋護照',
    備註:     '早上從熊本站搭機場巴士去取車；12 月阿蘇山上可能結冰，訂車時加選雪胎；還車後搭機場巴士回熊本站（Toyota 櫃台開到 20:00）'
  },

  /* ── 📅 每天去哪、怎麼移動 ─────────────────────── */
  每日: [
    { key: 'D1', 日期: '2026/12/20', 地點: '熊本 購物', 交通: '機場巴士・市電',
      備註: '機場巴士到熊本站寄放行李 → Bic Camera → シャワー通り・下通小店 → 上乃裏通り → 下通藥妝' },
    { key: 'D2', 日期: '2026/12/21', 地點: '熊本城', 交通: '市電',
      備註: '明太子麵包、井手製菓 → 水前寺公園 → 熊本城、城彩苑 → 上通・並木坂 → Licht → アミュプラザ → 19:00 凛音' },
    { key: 'D3', 日期: '2026/12/22', 地點: '熊本 工作日', 交通: '市電・步行',
      備註: '咖啡迴廊 → 11:00 會議 → 蔦屋 Starbucks 工作 → 17:00 會議（小茹逛サクラマチ）→ 花畑廣場聖誕市集 → 焼肉の本丸' },
    { key: 'D4', 日期: '2026/12/23', 地點: '阿蘇 自駕', 交通: '機場巴士・開車',
      備註: '8:35 巴士到機場取車 → 大觀峰 → 草千里（拍婚紗）→ Flower Goodies → Montbell 南阿蘇 → Calpe Diem 花店 → 還車 → Inaho 壽司' },
    { key: 'D5', 日期: '2026/12/24', 地點: '熊本 → 桃園', 交通: '機場巴士・飛機',
      備註: '06:30 飯店早餐 → 07:45 搭機場巴士 → 09:00 到機場 → 11:00 起飛' }
  ],

  /* ── 🚌 交通小抄（填多少顯示多少） ─────────────── */
  交通資訊: {
    '機場巴士': '機場 ⇄ 熊本站「空港リムジンバス」，約 55 分、¥910；機場在 4 號乘車處。末班車出發前再確認',
    '刷卡':     '機場巴士可以刷 IC 卡（Suica 等）或感應式信用卡',
    'JR':       '飯店就在 JR 熊本站旁，搭 JR 很方便'
  },

  /* ── 🎟️ 免稅優惠券（購物分頁最上面）──────────────
     有「圖」：點開全螢幕給店員掃（圖片在 coupons/）
     只有「連結」：點了打開官方優惠券頁（松本清、唐吉訶德規定要給店員掃「網頁上的條碼」，截圖不收）
     熊本：熊本的店；寫「這趟用不到」會排到最後變淡 */
  優惠券: [
    /* 藥妝 */
    { 店: '唐吉訶德 下通り店', 類: '藥妝', 連結: 'https://japanportal.donki-global.com/coupon/?ptcd=0099000401', 期限: '2030/12/31',
      折扣: '未稅 1萬 5%・3萬 7%',
      熊本: '下通（安政町）',
      注意: '結帳時打開官方頁面給店員掃條碼，截圖不收；要免稅結帳、帶護照' },
    { 店: '松本清・Cocokara Fine', 類: '藥妝', 連結: 'https://tw.matsumotokiyoshi.net/coupon', 期限: '2027/03/31',
      折扣: '1萬 3%・3萬 5%・5萬 7%',
      熊本: '松本清 サクラマチ店（到 22:00）、下通店；Cocokara 下通店、上通店',
      注意: '兩家各有自己的條碼，都在這一頁；要打開網頁給店員掃，截圖、列印不收。退稅會扣 3.3% 手續費' },
    { 店: '下川藥局', 類: '藥妝', 連結: 'https://matcha-jp.com/tw/coupon/150', 期限: '2027/06/30',
      折扣: '含稅 1萬 3%・3萬 5%・5萬 7%',
      熊本: 'サクラマチ B1（有免稅櫃台）、下通店',
      注意: '結帳前先出示、要護照；部分化妝品、酒、米不折' },
    { 店: 'Sundrug・Drug Tops', 類: '藥妝', 圖: 'coupons/sundrug.jpg', 期限: '2027/12/31',
      折扣: '未稅 1萬 3%・3萬 5%・5萬 7%',
      熊本: '上通り店（上通入口）、南熊本店',
      注意: '只限免稅結帳；部分品牌化妝品不折' },
    { 店: 'Bic Camera・Kojima', 類: '家電', 圖: 'coupons/bic.jpg', 期限: '2027/04/30',
      折扣: '家電 3C 7%・藥妝日用品 5%・清酒 3%',
      熊本: '飯店旁 JR熊本白川ビル（10:00–20:00）、コジマ×ビックカメラ 熊本店',
      注意: '免稅結帳才能用，折完要滿 ¥5,000；①② 兩個條碼都要掃。Apple、遊戲機、DJI 等不折' },
    /* 家電、其他 */
    { 店: '山田電機 YAMADA', 類: '家電', 圖: 'coupons/yamada.jpg', 期限: '2027/03/31',
      折扣: '免稅後再 7% OFF',
      熊本: 'ベスト電器 熊本本店；Tecc LIFE SELECT 熊本春日店（離飯店約 1 公里，能不能用先問店員）',
      注意: '免稅結帳才能用；Apple、遊戲機、中古品等不折' },
    { 店: 'EDION 愛電王', 類: '家電', 圖: 'coupons/edion.jpg', 期限: '2027/12/31',
      折扣: '家電 相機 手錶 7%・食品藥妝 5%',
      熊本: '熊本本店（東區）、サンリブシティくまなん店、イオンモール熊本店（都離市區遠）',
      注意: '①② 兩個條碼都要掃；同店同天未稅滿 ¥5,000 才能免稅' },
    { 店: 'Snow Peak アミュプラザ', 類: '其他', 連結: 'https://livejapan.com/zh-tw/in-tokyo/in-pref-other/in-pref-kumamoto/spot-lj0138828/coupon/', 期限: '2027/03/31',
      折扣: '含稅 1萬起 5–7%',
      熊本: '飯店旁アミュプラザ',
      注意: '戶外用品；可以跟店內特價一起用' },
    { 店: 'Alpen・Sports Depo・Golf5', 類: '其他', 圖: 'coupons/alpen.jpg', 期限: '2027/06/30',
      折扣: '運動用品 5% OFF',
      注意: '免稅要滿 ¥5,000；不能跟其他折扣一起用' },
    { 店: 'SUGI 杉藥局', 類: '藥妝', 圖: 'coupons/sugi.jpg', 期限: '2027/02/28',
      折扣: '含稅 1萬 4%・3萬 6%・5萬 8%',
      熊本: '熊本站、市區附近沒找到店',
      注意: '只限免稅結帳；處方藥、百貨化妝品、一般食品不折' },
    { 店: 'Kokumin 國民藥妝', 類: '藥妝', 圖: 'coupons/kokumin.jpg',
      折扣: '1–3萬 5%・3萬以上 8%',
      熊本: '熊本站、市區附近沒找到店',
      注意: '結帳前先給店員掃；部分商品不折' },
    { 店: '大丸・松坂屋百貨', 類: '其他', 圖: 'coupons/daimaru.jpg', 期限: '2027/08/31',
      折扣: '5% OFF＋送美食券',
      熊本: '這趟用不到（熊本沒有分店）',
      注意: '要出示護照；含稅滿 ¥3,000 掃條碼。食品、餐廳不折' },
    { 店: '京王百貨 新宿店', 類: '其他', 圖: 'coupons/keio.jpg', 期限: '2027/03/31',
      折扣: '5% OFF（優待番号 76-232）',
      熊本: '這趟用不到（只有東京新宿）',
      注意: '未稅滿 ¥3,000；食品、特價品不折' }
  ],

  /* ── 🗺️ 行程地圖的座標（行程表「地點」欄的文字 → [緯度, 經度]）──────
     從 Google 地圖查好的。這裡沒有的地點，網站會自己用 OpenStreetMap 查（查不到就只列在清單裡） */
  座標: {
    "臺灣桃園國際機場 第一航廈": [25.081705, 121.2391126],
    "阿蘇くまもと空港": [32.8349978, 130.8589779],
    "熊本駅": [32.7901933, 130.6899154],
    "THE BLOSSOM KUMAMOTO": [32.7888267, 130.6887611],
    "アミュプラザくまもと": [32.7890049, 130.6886689],
    "ビックカメラ アミュプラザくまもと店": [32.7909844, 130.6897699],
    "辛島町電停": [32.7995586, 130.7050874],
    "シャワー通り 熊本": [32.7980602, 130.7072007],
    "上乃裏通り 熊本": [32.806419, 130.7128256],
    "下通アーケード 熊本": [32.8018853, 130.7089638],
    "下通 熊本市": [32.7981873, 130.7088858],
    "1 Chome-11-27 Kokubu, Chuo Ward, 熊本市中央区 Kumamoto 862-0949日本": [32.7930025, 130.7266812],
    "井手製菓 熊本市中央区国府2-17-20": [32.7871996, 130.7310543],
    "〒862-0956 熊本県熊本市中央区水前寺公園８−1": [32.7917964, 130.7344961],
    "熊本城・市役所前電停": [32.8032503, 130.7072607],
    "〒860-0002 熊本県熊本市中央区本丸１−1": [32.8061828, 130.7058974],
    "〒860-0008 熊本県熊本市中央区二の丸１−1-2": [32.8040969, 130.7036221],
    "上通商店街 熊本": [32.8044078, 130.7108414],
    "〒860-0047 熊本県熊本市西区春日３丁目１５−26": [32.7890049, 130.6886689],
    "日本〒860-0803 Kumamoto, Chuo Ward, Shinshigai, 3−11 ロゼ花畑館 5階": [32.7997459, 130.7073706],
    "〒860-0047 熊本県熊本市西区春日２丁目３−23": [32.7890136, 130.6900374],
    "〒860-0047 熊本県熊本市西区春日１丁目８−16": [32.7931132, 130.6916802],
    "〒860-0027 熊本県熊本市中央区西唐人町20": [32.7976085, 130.6966883],
    "びぷれす熊日会館": [32.8034093, 130.7109455],
    "Licht 熊本 カフェ": [32.7884126, 130.6901697],
    "〒860-0806 熊本県熊本市中央区花畑町７−7": [32.7994525, 130.70486],
    "〒860-0805 熊本県熊本市中央区桜町３−10": [32.8003709, 130.7037298],
    "焼肉の本丸 熊本": [32.7845233, 130.6909804],
    "熊本駅前 バス停": [32.7904824, 130.6903364],
    "1751 Oyatsu, Mashiki, Kamimashiki District, Kumamoto 861-2204日本": [32.8313063, 130.8627347],
    "大観峰 阿蘇市": [32.9963701, 131.0673096],
    "〒869-1505 熊本県阿蘇郡阿蘇市草千里ヶ浜": [32.8818249, 131.0533279],
    "Flower Goodies 南阿蘇村中松3883-1": [32.8368562, 131.0603556],
    "日本〒869-1412 Kumamoto, Aso District, Minamiaso, Hisaishi, 2784 道の駅 あそ望の郷くぎの内": [32.8187611, 131.0415094],
    "Calpe Diem Flower Shop 大津町室963": [32.8771612, 130.8538906],
    "Inaho 寿司 熊本": [32.8004046, 130.7065742],
    "BIZcomfort熊本城前 熊本市中央区花畑町10-26": [32.8016637, 130.7063436],
    "スターバックス 蔦屋書店 熊本三年坂": [32.8019348, 130.7097984],
    "熊本桜町バスターミナル": [32.8003709, 130.7037298]
  },

  /* ── 📷 每個地點的照片（行程表「地點」欄的文字 → [照片網址, 中文名稱]）──────
     照片是 Google 地圖上那個地點的封面照，網站直接連過去顯示；之後照片失效就自動不顯示 */
  照片: {
    "阿蘇くまもと空港": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Whc0J3wY7aK-ZVxrNNzyxbr54hUIlyEVFk5DrxdYW7rt3dYqVC09YdvqoaDh2H_oI2Phi65mhvucCnDz-6E-shksFSUtJw6olWUal3aL8HysuvIE5cQcSRl1LIKG-5_flY88HzBeF3BnE4", "熊本機場"],
    "熊本駅": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WiYNOP8Hs5YamHWHbHjikLGNF7rlgUuEvS-80k_sx4qR50D_hJJWmHgiwukjnMjejOFHGaNAMekfcmusVjaRFFNGcQS8Kd6-5X20I5PK5Q3ED1NVz1xm6amlqQkHDUTmfoUyoe6kA", "JR 熊本車站"],
    "THE BLOSSOM KUMAMOTO": ["https://lh3.googleusercontent.com/gps-proxy/AKm6D5aZlxRpcG5fe-rlJcXA-ELC73wiD10sc5ra0cvL2lVSP9NPib3xmcHqUxQ31nhD1a7uypYGW0BZTeniU_zpMVaFcTl_nVdngoHO9wKIcde9Gq-bN01ao9TTJaymYWIpnXgkkJBM6vfFChVKbdGL_pQ22_tABFJmSSt6T4ir3J_pIw_w1wP_T3M", "THE BLOSSOM KUMAMOTO（住的飯店）"],
    "アミュプラザくまもと": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WiAqaEJ7hKuZp1HRoPBalWAqUtXe37JkN1Pcd-oxXdLIPVvvY3ZNf9Qgk7lVZtb8nPqx1zENMfz-KbpP51FyJPKICs4tHA61xxhIZz6p99WWXYWD4Y5Z9r8GbHmPQ-cLpE6jriPaRkU7cw", "AMU PLAZA 熊本（車站百貨商場）"],
    "〒860-0047 熊本県熊本市西区春日３丁目１５−26": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WiAqaEJ7hKuZp1HRoPBalWAqUtXe37JkN1Pcd-oxXdLIPVvvY3ZNf9Qgk7lVZtb8nPqx1zENMfz-KbpP51FyJPKICs4tHA61xxhIZz6p99WWXYWD4Y5Z9r8GbHmPQ-cLpE6jriPaRkU7cw", "AMU PLAZA 熊本（車站百貨商場）"],
    "ビックカメラ アミュプラザくまもと店": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WhE6RvmuNLt-jsDoBuXb8G-oR3ptXLIUYgySSwq5cqrXzzSljNMFgHNXttsB5cpbffqJMH0QcBT9rO9CzB9wFa8qaRVoj07X5MMn6dpUATDCZvo6yxVcdZC1Scn2WILlhY-q6tG0Om95-mO", "Bic Camera（家電・藥妝）"],
    "下通アーケード 熊本": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WgeHXahq0AF16ar3apgWfPnAghEarZzvxYUfU69_PeqgT_tMrjovZHZYRqUhyGgC3eBWhNCfa9ivdk_brJxm_8ZkPTerS2SfT8O5X6fqoYXKWB5ZTb2b0bKpgKElkSI964lxK8", "下通商店街（有屋頂的購物街）"],
    "下通 熊本市": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WgeHXahq0AF16ar3apgWfPnAghEarZzvxYUfU69_PeqgT_tMrjovZHZYRqUhyGgC3eBWhNCfa9ivdk_brJxm_8ZkPTerS2SfT8O5X6fqoYXKWB5ZTb2b0bKpgKElkSI964lxK8", "下通商店街（有屋頂的購物街）"],
    "1 Chome-11-27 Kokubu, Chuo Ward, 熊本市中央区 Kumamoto 862-0949日本": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WgBDS0tf3XxG37LzFpB1s9hIyGoBnqspHnXATx6Sax7MMljI9WhwU5wUQNgOZA_jqKKbS4sPFu1bmRa8urRp_ylLJPIAp4cELoeYra5Pvc8wtLt9QeHxYROXydhylmMxqzn2VH4brpvrvM", "味の明太子 きくや（明太子麵包店）"],
    "井手製菓 熊本市中央区国府2-17-20": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wg8uaMNNw29Q85H8QmfM7xCqC-tmJzSyKqDNqTgqX8wObheBvUJF9u7zmi_zECu5pnBnK0O5FULOnbnTqM9q2JoOVvLakvhtiH-3ydtBXrKJJkTOzc5IPgjrNFaaSUt10WfxVTG9tTFtfnE", "井手製菓（和菓子店：栗子紅豆銅鑼燒）"],
    "〒862-0956 熊本県熊本市中央区水前寺公園８−1": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wj6I0OiwTv8uAMiUNRAlggJHIkrP9fK8OevU7nD7wu4VOLpwiUQ3m9_1B9RKbdTFzw-DS1VeiUZI-O0FYOQxKQdsXrnidIetHLWtv2W_zepi19LcykB5jEV3V4N9ekeQPXYwgc", "水前寺成趣園（日式庭園）"],
    "〒860-0002 熊本県熊本市中央区本丸１−1": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WgWnSg7bJaX4REVzwhekSG2JMwCbxre_eSRcGfWNyk_BZAWO2htUibbFbOd5GwY3M7xd52Ba7j2Pe2aQhsAaowGr4bzGb4Dglz0E8cVyWNzjqhwNM4dy7P8fqvWDhm7w62Hz6H-fFxN270", "熊本城"],
    "〒860-0008 熊本県熊本市中央区二の丸１−1-2": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wi5iaSabcw3sdCxOX-BFZnuWSrQTIYpOEexdq3QxC1zE2Ju44JKSHmPdM8tvZJXy425qvfINcLVgVscA3y7MGKYXEgvNPrVLIh8DVeJ8OQg445xbC1AZtrFyK8nBSZfByeVR-pjAw", "櫻之馬場 城彩苑（城下町小吃街）"],
    "上通商店街 熊本": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wgdgc2GYR78aCR0YB0mCm722d7pOI5mXU7ihvZeVLnqubCGW-XbMpXjJG5OSr9QMANYyBeaja-3CyLk9YfVuJlQlmFfpRYnIdq5hoA5F-HMMaGVXJIfCZRP5jG9Ucb5sMQb6HCe_pzNANqq", "上通商店街（購物街）"],
    "日本〒860-0803 Kumamoto, Chuo Ward, Shinshigai, 3−11 ロゼ花畑館 5階": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WhCBxurO8L68A8uym4Q8WG64j5rMp0MAhqe6YhdIW6GCiUQSu1NIqCfv8TFhFiaEsdVBAwZ1vws1iCiA3RsukqrvnOMSRjalL-NKjvx30w-XYSs-KN6rZm51BnTAi7bNkxMqpY", "凛音（餐廳，12/21 晚上 7 點）"],
    "〒860-0047 熊本県熊本市西区春日２丁目３−23": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WiU_bvxw6a99blgtN72sX9IwZlt6G5J3YzHzVto9EyUz2IJsaRxHUkl4B9DVedvHtnam-GT3mIfrBFWVzK2VEdzwbFtXoCirb9TPOYXNHQtnG__4mb5u7yDeat15VgtiMJP4LU", "Tarachine Breakfast（早餐店）"],
    "〒860-0047 熊本県熊本市西区春日１丁目８−16": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WjGHYT_52Iy7P_OUBvAThOlx2h6c7Opff1VdowKlGDYLN-n99VBOJX7qRx1g4-L_q8cK8WAzcPKJfW3Vkh2SHPxTqR0CO5M-mw89dLzIwv9OHYZK_ef6yteeejdESzuGmuHg_-xhzgENLBN", "北岡神社（夫妻樹）"],
    "〒860-0027 熊本県熊本市中央区西唐人町20": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WhOyhqR16NjpTn6ps4DoaakdpL3D60ucN-DTQyMjmgAbwLqoSE2PLwVO706hrMuNG1O35xeclv2iJpLkmUVObhftKt7r2gpkMG71opjkcTahHxCu_bmDnXskgb45OnFmbQlR8I0", "咖啡迴廊（百年町屋老咖啡館）"],
    "Licht 熊本 カフェ": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Whe0z7hdGBy6_hj38zUXIaEkSGMeMVbM_wiw6saVh2iZc8JMSuLoC0VpOjWATSqL0eDcJS8IvQQtZH6t3cl-FedTHRLixlKc2rVGA-DFUw-_UucU-gIVm3lTJQAyA9EcycWfNt7Mpgp1mnz", "Licht（咖啡・蛋糕）"],
    "〒860-0806 熊本県熊本市中央区花畑町７−7": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WgjJk6svzJIDGkC85C2ajJEkvER1_8Si40t9SqBlH9v0W3iHK7jWfSM-4Gil5xqPpA7LNPaOo9Qsa6_OMTyEe06cKT1nqgJ7m-hEjC28psOhSbn983H8-pVzrjmiyFIzVvKl4M", "花畑廣場（聖誕市集）"],
    "〒860-0805 熊本県熊本市中央区桜町３−10": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WhQWSPV79vo_UtRfKXeKfgiDWe3HsXYwV4bco8dt0tG_G70eHPap4FjrcqGjQUWqtGdQoXZUigxzAKGzxJjpGylSdv2WlxAEoJ2zluOvPoDt3F1kukOyX3qQU5sBmIr5rJ48mCxpRJBXBo", "SAKURA MACHI 櫻町熊本（商場）"],
    "焼肉の本丸 熊本": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wh4m7DFFfHxZ4m36yW7anJNlFvPSFHxXEZNmwP_YQ4luu-KSh4qqTWaaANelAa4GzgFFkFA0P6cmeiRbr0f7UP-nqAJtkhWiPMyooLjxsCmqm6Rdda2DEn8BrJFaKSfqAWI2R8", "焼肉の本丸（燒肉店）"],
    "1751 Oyatsu, Mashiki, Kamimashiki District, Kumamoto 861-2204日本": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WiQ3wLtxm6vfZE2HV7WRKRQ05MW_y9j4uHu7oI5Ttp52mGUQ_h4rcTYvL4uK29Z8ZEVKLsf74vyHJp8omiMXSB7DLS0cbXMl_NkjwXkzvl0DeVhRo4InWycbjSjN4GA2uvuB5lkRuD_jKrb", "TOYOTA 租車 熊本機場店"],
    "大観峰 阿蘇市": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wh4Fj-GBIKBmj3s0ZFfSbpBMtii1FdHVe1RUhpdaTWiMga3RJR2TdT2VPjX9AkBp_fjapbiXzfwYaSXgm6wb_OhcVzK35mYssMrH_kEVfuFeezyfvsiuYWY0CJk4HSdmxNcRihOdthOwWeV", "大觀峰（阿蘇展望台）"],
    "〒869-1505 熊本県阿蘇郡阿蘇市草千里ヶ浜": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WitQLmrTQXbZNMwpYwowJ-nsvopUC4-riE31VRavL9uccnq-pBWfHoXT1F8NtHmvnwqyoOxqMUmeAsE8JVZgFCEuKu1z5MnzlGr02r9Q_w7KelitRv2nJmTwtsPXuq-RSSD-ASRfA", "草千里（火山草原）"],
    "Flower Goodies 南阿蘇村中松3883-1": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WgQEXe_ikI8HXuuIoUcRuGYsGkQu7N0w5vuB836Lcn7TKyLtLInxcEQC2MkpntVE-yl7lTgOyuYcBwhmIm5OR8DoSzWOW8dSgA0k2hD0G2hlqrwrsweLUZxyouZj1uolUGwAX7EyNfUe6w", "Flower Goodies（美式二手店）"],
    "日本〒869-1412 Kumamoto, Aso District, Minamiaso, Hisaishi, 2784 道の駅 あそ望の郷くぎの内": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WhfSk0-uy7hci6bYBfeFGgvfu6pHPc5snDrdG1rDAurLT_Sw7eVj1cJxY0Uy4M9HwCoBhv5dMT9KUntKGOU397MqSss-OvPtq0xqFAqY-1qdZnx0Qanbv7xjHI0lVa1nZbhOviwww", "道の駅 くぎの（公路休息站，Montbell 在裡面）"],
    "Calpe Diem Flower Shop 大津町室963": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wg-RnSJvm17UfYO_gDI0HrAIaorlJYKqNL2qMhJoL4-eP85UhmwFGaZY53TElfjlsmLMWBZ-G6fZS6BjOCabakLF7B1agmKp_YkI1aIUIuGNrjRv4CVR0MM4kMqZH6IWEJ41Ugt7bUdIf4", "Calpe Diem（花店）"],
    "Inaho 寿司 熊本": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wg8KVMgvnF2-CJoCY2TnRn-GV80PVm5lK8EmvW5BTSj_-6IjhGCF0AcA56Kol70oqWBN7JaB3bOusrfCePTDxRkvyOFcemMBoUfKXZZbReBwBdYs1maWs4pn0g4VLRbw2vGpjOz", "Inaho（壽司店）"],
    "BIZcomfort熊本城前 熊本市中央区花畑町10-26": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WjNV0QgdcG_fxp7Eg0N3bYgZihejh119nYR--DoCrcYUI54B3h6WAwzurVNo4nzVQAiDaBpxFyCS2tXALfSW2glnciXKyQlST1jP-yvGpTTcju8q2M33EO7Ew2P8iE_qjJ0NkNgmD4X0iRl", "BIZcomfort 熊本城前（一人工作室，開會用）"],
    "スターバックス 蔦屋書店 熊本三年坂": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wi3uROF2hY6ktrm0uo4KQW14lf8KmF3OglxoR1FgFvVd_vpPdiSPa58y_991ME9Q8UHftICPvY3Q7Dqlt-h7mp65LwYDUwtgZ3PRNClvZ2YJJYuJf2zA3hRIvlq-CGeNM2WLTq8YpN4cgY", "星巴克 蔦屋書店 熊本三年坂店"]
  }

};
