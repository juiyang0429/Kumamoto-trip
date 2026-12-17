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
      備註: '預報下雨：走有屋頂的下通・上通拱廊｜サクラマチ午餐 → 14:00 熊本熊上台 → 上通 → 下通・藥妝 → 回熊本站 Bic、AMU、晚餐' },
    { key: 'D2', 日期: '2026/12/21', 地點: '熊本城', 交通: '市電',
      備註: '明太子麵包、井手製菓 → 水前寺公園 → 熊本城、城彩苑 → 上通・並木坂 → Licht → アミュプラザ → 19:00 凛音' },
    { key: 'D3', 日期: '2026/12/22', 地點: '熊本 工作日', 交通: '市電・步行',
      備註: '咖啡迴廊 → 11:00 會議（コメダ珈琲 下通）→ 蔦屋 Starbucks 工作 → 17:00–19:00 會議（BIG ECHO；小茹逛サクラマチ）→ 聖誕市集 → 20:15 焼肉の本丸' },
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
      熊本: 'アルペンアウトドアーズ 熊本New-S店（上通入口，10:30–19:30，有 Snow Peak 專區）；能不能用結帳前先問',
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
  // ── 熊本站 アミュプラザくまもと 樓層導覽（2026/12 抓官網 jrkumamotocity.com/floor/）──
  //    店：[日文店名, 中/英文名（沒有就空字串）, 中文類別, 推薦說明（可省略）]
  アミュ: {
    名稱: 'アミュプラザくまもと',
    副: '熊本站 AMU PLAZA・住的 THE BLOSSOM 就在 9F',
    來源: 'https://www.jrkumamotocity.com/floor/',
    時間: [
      ['1–6F 商店', '10:00–20:00'],
      ['6–7F 餐廳', '11:00–22:00（部分店不同）'],
      ['肥後よかモン市場', '商店 9:00–20:00・餐廳 11:00–23:00'],
      ['駅から百八歩横丁', '11:00–24:00'],
      ['Bic Camera', '10:00–20:00'],
      ['3F 屋頂花園', '10:00–20:00（天候可能關閉）']
    ],
    服務: [
      ['info', '1F 服務台 10:00–20:00：問路、借嬰兒車、輪椅（096-206-2800）'],
      ['wifi', 'AMU 和よかモン市場全館免費 Wi-Fi'],
      ['box', '投幣置物櫃在よかモン市場裡；市場關門後改用 JR 熊本站白川口／新幹線口的置物櫃'],
      ['card', 'ATM：よかモン市場（7-11、AEON、肥後銀行等）、高架下北（8:00–21:00）'],
      ['receipt', '免稅：2026/11 起日本改新制，結帳先付含稅價，出境時給海關確認後退稅；結帳記得出示護照']
    ],
    重點: [
      { 名: '有折價券', 圖: 'ticket', 券: true },
      { 名: '藥妝・美妝', 圖: 'bag', 店: ['アインズ＆トルペ', 'ドラッグイレブン', 'プラザ'] },
      { 名: '伴手禮', 圖: 'box', 店: ['熊本銘品蔵', 'くまもと旬彩館', 'お菓子の香梅', 'フジバンビ', '長寿庵', 'おだ商店', 'アソミルク阿部牧場'] },
      { 名: '熊本拉麵', 圖: 'food', 店: ['味千拉麺', '桂花ラーメン', '天外天'] },
      { 名: '美食街', 圖: 'food', 樓: '6F' },
      { 名: '餐廳', 圖: 'food', 樓: '7F' },
      { 名: '超市・百元', 圖: 'bag', 店: ['ハローデイ', 'キャンドゥ', 'キタノ エース'] },
      { 名: 'UNIQLO・GU', 圖: 'bag', 店: ['ユニクロ', 'ジーユー', 'ABCマート'] },
      { 名: '生活雜貨', 圖: 'home', 店: ['ハンズ ビー', '中川政七商店', 'フランフラン', 'ケユカ', 'ニコアンド'] },
      { 名: '咖啡', 圖: 'cup', 店: ['スターバックス コーヒー', 'ニコアンドコーヒー', 'ドトール珈琲店', 'シアトルズベストコーヒー', '岡田珈琲', 'ゴンチャ'] },
      { 名: '角色・扭蛋', 圖: 'star', 店: ['キデイランド', 'ワンピース 麦わらストア', 'スヌーピータウンショップ', 'ガチャランド by キデイランド', 'シープラ'] },
      { 名: '戶外', 圖: 'mount', 店: ['スノーピーク', 'シェルパ'] }
    ],
    樓層: [
      { 樓: '9F', 名: '飯店・餐廳', 註: '住的 THE BLOSSOM KUMAMOTO 飯店櫃台在這層', 區: [
        { 店: [['九州創作 千山万水', '', '九州創作料理・餐酒館']] } ] },
      { 樓: '8F', 名: '婚宴', 區: [
        { 店: [['ザ・フォレストテラス熊本', '', '婚宴會館']] } ] },
      { 樓: '7F', 名: '餐廳街・電影院', 註: '餐廳 11:00–22:00', 區: [
        { 名: 'ひのくにダイニング（餐廳街）', 店: [
          ['とんかつ 勝烈亭', '', '炸豬排', '熊本有名的豬排店'],
          ['和牛焼肉リーベ', '', '黑毛和牛燒肉'],
          ['黒のハンバーグ', '', '漢堡排・牛排'],
          ['しゃぶしゃぶ美山', '', '涮涮鍋・壽喜燒'],
          ['海鮮家 福伸', '', '天草海鮮'],
          ['うまや', '', '和食・雞料理'],
          ['そば茶屋 華元 本膳庵', '', '蕎麥麵'],
          ['月島もんじゃ くうや', '', '文字燒'],
          ['鉄板焼天神ホルモン', '', '鐵板內臟燒'],
          ['ピエトロ', 'PIETRO', '義大利麵'],
          ['イゾラ クマモト', '', '拿坡里披薩・義式'],
          ['韓国料理 ビビム', '', '韓國料理'],
          ['インディアンレストラン ビスヌ', '', '印度料理'],
          ['Once upon an egg 喫茶室', '', '蛋料理・甜點・咖啡'],
          ['ドトール珈琲店', 'Doutor', '咖啡・輕食'] ] },
        { 名: '其他', 店: [['熊本ピカデリー', '', '電影院 8:00–24:00']] } ] },
      { 樓: '6F', 名: '美食街・角色商品・書店', 註: '美食街 10:00–20:00・餐廳 11:00–22:00', 區: [
        { 名: 'うまかモンテラス（美食街）', 店: [
          ['味千拉麺', '味千拉麵', '熊本拉麵・太平燕', '熊本拉麵代表，太平燕是熊本特有的冬粉湯'],
          ['豚肉料理ぼたん', '', '豬肉料理'],
          ['三笠うどん', '', '烏龍麵・蕎麥麵'],
          ['牛角焼肉食堂', '牛角', '燒肉定食・燒肉丼'],
          ['リンガーハット', 'Ringer Hut', '長崎強棒麵・煎餃'],
          ['築地銀だこ', '', '章魚燒'],
          ['ケンタッキー', '肯德基', '炸雞'],
          ['サーティワン', '31 冰淇淋', '冰淇淋'],
          ['フタバフルーツパーラー', '', '水果可麗餅'] ] },
        { 名: 'ひのくにダイニング（餐廳）', 店: [
          ['阿蘇はなびし', '', '阿蘇赤牛料理', '熊本赤牛丼'],
          ['廻る寿司 めっけもん', '', '迴轉壽司'],
          ['みのる食堂', '', '定食・沙拉吧'],
          ['チーズ＆ドリア.スイーツ', '', '焗烤飯・甜點'],
          ['マクドナルド', '麥當勞', '漢堡'] ] },
        { 名: '角色・書店', 店: [
          ['キデイランド', 'KIDDY LAND', '角色・玩具雜貨'],
          ['ワンピース 麦わらストア', '航海王專賣店', '角色商品'],
          ['スヌーピータウンショップ', 'Snoopy', '角色商品'],
          ['メトロ書店', '', '書店・文具'],
          ['カードラボ', '', '集換式卡牌'],
          ['ギーゴ', '', '遊樂場・兒童空間'],
          ['ギーゴコラボカフェスタンド', '', '聯名飲料'],
          ['ひごのみらいば by 肥後銀行', '', '肥後銀行'] ] } ] },
      { 樓: '5F', 名: 'GU・星巴克・男裝・眼鏡', 區: [
        { 店: [
          ['ジーユー', 'GU', '男女童裝'],
          ['スターバックス コーヒー', '星巴克', '咖啡'],
          ['ガチャランド by キデイランド', '', '扭蛋・角色雜貨'],
          ['シープラ', '', '扭蛋'],
          ['ABCマートグランドステージ', 'ABC-MART', '鞋・服飾'],
          ['スリーピー', '', '生活雜貨'],
          ['オンデーズ', 'OWNDAYS', '眼鏡'],
          ['メガネのヨネザワ', '', '眼鏡・助聽器'],
          ['コンタクトのアイシティ', '', '隱形眼鏡'],
          ['ジーワン', '', '手機殼・保護貼'],
          ['メンズビギ', "MEN'S BIGI", '男裝'],
          ['ティーケー タケオキクチ', 'tk.TAKEO KIKUCHI', '男裝'],
          ['トルネード マート', '', '男裝'],
          ['コール＆レスポンス', '', '男裝'],
          ['トップ オブ ザ ヒル', '', '男女童裝'],
          ['マーキーズ', "MARKEY'S", '童裝・女裝'],
          ['ブリーズ', 'BREEZE', '童裝'],
          ['プティマイン', 'petit main', '童裝'],
          ['ラフィネ', 'Raffine', '按摩放鬆'],
          ['コメ兵買取センター', 'KOMEHYO', '精品收購'],
          ['フォルムアイ×リッシュ', '', '修改衣服・修鞋'],
          ['みどりアイクリニック', '', '眼科'],
          ['熊本パール総合歯科', '', '牙科'],
          ['保険クリニック', '', '保險'],
          ['JQ CARD 櫃台（AEON・EPOS）', '', '信用卡櫃台'] ] } ] },
      { 樓: '4F', 名: 'UNIQLO・藥妝・女裝', 區: [
        { 店: [
          ['ユニクロ', 'UNIQLO', '男女童裝'],
          ['アインズ＆トルペ', 'AINZ & TULPE', '藥妝・美妝', '離飯店最近的藥妝'],
          ['ABCマート', 'ABC-MART', '鞋'],
          ['チュチュアンナ', 'tutuanna', '襪子・內衣・家居服'],
          ['ウィゴー', 'WEGO', '男女服飾・古著'],
          ['スピンズ', 'SPINNS', '男女服飾・古著'],
          ['ローリーズファーム', 'LOWRYS FARM', '女裝'],
          ['ジーナシス', 'JEANASIS', '女裝'],
          ['アース ミュージック＆エコロジー', 'earth music&ecology', '女裝'],
          ['ハニーズ', 'Honeys', '女裝'],
          ['ページボーイ', 'PAGEBOY', '女裝'],
          ['ヘザー', 'Heather', '女裝'],
          ['クリア', 'CLEAR', '女裝'],
          ['レトロガール', 'RETRO GIRL', '女裝'],
          ['マジェスティックレゴン', '', '女裝'],
          ['ランダ', 'RANDA', '女鞋・女裝'],
          ['エメフィール', 'aimerfeel', '內衣'],
          ['ルナアース', '', '飾品・包包'],
          ['トーキョーグラスカンパニー', '', '眼鏡'],
          ['キモノハーツ', '', '和服租借・拍照'],
          ['JQ CARD セゾンカウンター', '', '信用卡櫃台'] ] } ] },
      { 樓: '3F', 名: 'Snow Peak・Hands・生活家居', 註: '戶外有屋頂花園（おおやねテラス）', 區: [
        { 店: [
          ['スノーピーク', 'Snow Peak', '戶外用品・服飾', '含稅滿 1 萬日圓 5–7% OFF，可以跟店內特價一起用', 'Snow Peak アミュプラザ'],
          ['スノーピークカフェ', 'Snow Peak Café', '露營風料理'],
          ['ハンズ ビー', 'Hands Be', '生活雜貨・文具'],
          ['ニコアンド', 'niko and ...', '男女服飾・雜貨・家具'],
          ['ニコアンドコーヒー', 'niko and ... COFFEE', '咖啡・熱狗堡'],
          ['シェルパ', '', '戶外用品・服飾'],
          ['ゾフ', 'Zoff', '眼鏡・太陽眼鏡'],
          ['ヨギボーストア', 'Yogibo', '懶骨頭・居家'],
          ['ボーコンセプト', 'BoConcept', '家具'],
          ['ビーデザイン ホーム', '', '寢具・家飾'],
          ['フェルナンダ', 'Fernanda', '香氛・美妝'],
          ['漢方みず堂薬局 同仁堂', '', '漢方藥局'],
          ['エステプロ・ラボ', '', '保健食品・蛋白粉'],
          ['リー', 'Lee', '男女童裝'],
          ['イッカ', 'ikka', '男女童裝'],
          ['コーエン', 'coen', '男女服飾'],
          ['センスオブプレイス', 'SENSE OF PLACE', '男女服飾'],
          ['レイジブルー', 'RAGEBLUE', '男女服飾'],
          ['スーツセレクト', 'SUIT SELECT', '西裝'],
          ['オペークドットクリップ', 'OPAQUE.CLIP', '女裝'],
          ['エー・アール アザレア ローズ', '', '女裝'],
          ['オリエンタルトラフィック', 'ORiental TRaffic', '女鞋'],
          ['インティミッシミ', 'intimissimi', '內衣'],
          ['HIPSHOP', '', '男性內褲'],
          ['コトモノマルシェ', '', '飾品雜貨'],
          ['ポルカドット', '', '帽子・雜貨'],
          ['エイチエムエスアーカイブ', '', '手錶'] ] } ] },
      { 樓: '2F', 名: 'PLAZA・雜貨・飾品・包包', 區: [
        { 店: [
          ['プラザ', 'PLAZA', '美妝・生活雜貨・零食', '日系美妝、可愛雜貨'],
          ['リファ', 'ReFa', '美容儀・吹風機・美髮'],
          ['中川政七商店', '', '日式生活雜貨', '質感日式雜貨，適合送禮'],
          ['フランフラン', 'Francfranc', '居家雜貨'],
          ['ケユカ', 'KEYUCA', '居家雜貨'],
          ['倭物や カヤ', '', '和風雜貨・服飾'],
          ['アンカーストア', 'Anker', '行動電源・充電器・耳機'],
          ['ラボット ストア', 'LOVOT', '陪伴機器人'],
          ['靴下屋', 'Tabio', '襪子'],
          ['コスメ・ド・ロゼリ', '', '美妝'],
          ['シナボン＆シアトルズベストコーヒー', 'Cinnabon', '肉桂捲・咖啡'],
          ['オリジナルパンケーキハウス', 'Original Pancake House', '鬆餅・咖啡'],
          ['エース バッグス＆ラゲージ', 'ACE', '包包・行李箱'],
          ['ドラスティックザバゲージ／キソラ', '', '包包・皮件'],
          ['フリースピリッツ', '', '皮夾・包・名片夾'],
          ['アネモネ', '', '飾品・包包'],
          ['カナル4℃', '', '珠寶飾品'],
          ['エテ', 'ete', '珠寶飾品'],
          ['ザ・キッス', 'THE KISS', '珠寶飾品'],
          ['フェスタリアボヤージュ', '', '珠寶飾品'],
          ['時計倶楽部', '', '手錶・換電池'],
          ['ダイアナ', 'DIANA', '女鞋・包'],
          ['エスペランサ', '', '女鞋・包'],
          ['プラステ', 'PLST', '男女服飾'],
          ['ハレ', 'HARE', '男女服飾'],
          ['ベイフロー', 'BAYFLOW', '男女服飾・雜貨'],
          ['bingo BAYBROOK', '', '男女服飾・鞋包'],
          ['デッサン', 'Dessin', '男女童裝'],
          ['セロシア', '', '女裝'],
          ['ミルラ', '', '女裝'],
          ['ラトカーレ', '', '女裝'],
          ['グレディブリリアン', '', '女裝'],
          ['サンアイリゾート ノーザリー', '', '內衣・泳裝'],
          ['トータルセラピー', '', '按摩放鬆'],
          ['ティグル アイラッシュ＆ネイル', '', '美睫・美甲'],
          ['駅前留学 NOVA', '', '英語補習班'] ] } ] },
      { 樓: '1F', 名: '超市・甜點熟食・品牌服飾', 註: '服務台、正面入口在這層', 區: [
        { 名: 'ひごマルシェ（食品街）', 店: [
          ['ハローデイ', 'Halloday', '超市', '買零食、水果、飲料、便當'],
          ['アソミルク阿部牧場', '阿部牧場', '泡芙・霜淇淋', '阿蘇牛奶泡芙'],
          ['ちーずとけーき。', '', '起司蛋糕'],
          ['スイス', '', '西點蛋糕'],
          ['御菓子司 きくもとや', '', '和菓子'],
          ['リンツ ショコラ ブティック', 'Lindt', '巧克力'],
          ['ステラおばさんのクッキー', '', '餅乾'],
          ['ジャック イン ザ ドーナツ', '', '甜甜圈'],
          ['ゴンチャ', '貢茶 Gong cha', '手搖茶'],
          ['岡田珈琲', '', '咖啡・西點'],
          ['キタノ エース', 'KITANO ACE', '進口食品・調味料'],
          ['やきとり鶏むら', '', '烤雞串・雞肉熟食'],
          ['とんかつ新宿さぼてん', '', '炸豬排便當'],
          ['加茂川', '', '肉類熟食'],
          ['泰豊閣', '', '中華熟食'],
          ['梅の花／古市庵', '', '豆腐料理・壽司外帶'] ] },
        { 名: '服飾・美妝', 店: [
          ['パン・オ・ルヴァン', '', '麵包・咖啡'],
          ['ビームス', 'BEAMS', '男女服飾'],
          ['ビューティー＆ユース', 'BEAUTY&YOUTH', '男女童裝'],
          ['アーバンリサーチストア', 'URBAN RESEARCH', '男女服飾'],
          ['アダム エ ロペ', 'ADAM ET ROPÉ', '男女服飾'],
          ['ドレステリア', 'DRESSTERIOR', '男女服飾'],
          ['タケオキクチ', 'TAKEO KIKUCHI', '男裝'],
          ['ルーニィ', 'LOUNIE', '女裝'],
          ['テンシャル', 'TENTIAL', '機能服・寢具・拖鞋'],
          ['イル ビゾンテ', 'IL BISONTE', '皮件包包'],
          ['アルフルール', '', '美妝'],
          ['フルーツギャザリング', 'Fruits Gathering', '美妝'] ] } ] },
      { 樓: '市場', 長: '肥後よかモン市場', 名: '伴手禮・拉麵・藥妝（站內高架下 1F）', 註: '商店 9:00–20:00・餐廳 11:00–23:00', 區: [
        { 名: '伴手禮・銘菓', 店: [
          ['熊本銘品蔵', '', '綜合伴手禮', '熊本伴手禮最齊的一間'],
          ['くまもと旬彩館', '', '綜合伴手禮'],
          ['ファミリーマート銘品蔵 新幹線口店', '', '伴手禮＋便利商店'],
          ['お菓子の香梅', '', '熊本銘菓', '名物「誉の陣太鼓」'],
          ['フジバンビ', '', '熊本銘菓', '名物黑糖甜甜圈棒'],
          ['長寿庵', '', '和菓子・いきなり団子', '熊本名物地瓜紅豆饅頭'],
          ['阿部牧場プラス', '', '起司蛋糕・布丁・烤點心'],
          ['くまもと菓房', '', '熊本銘菓'],
          ['あんたがたどこさ', '', '熊本銘菓'],
          ['福田屋 熊本和栗庵', '', '和栗甜點'],
          ['くまもと銀彩庵', '', '熊本銘菓'],
          ['清正製菓', '', '銘菓・西點'],
          ['菓舗 古今堂', '', '銘菓・西點'],
          ['口福堂', '', '和菓子'],
          ['風雅', '', '海苔零食'],
          ['杉養蜂園', '', '蜂蜜'],
          ['林檎堂', '', '蘋果糖'],
          ['ザ サンズ トーク', '', '烤點心・麵包・茶'] ] },
        { 名: '熟食・特產', 店: [
          ['おだ商店', '', '辣味蓮藕・熟食', '熊本名物からし蓮根'],
          ['馬肉専門店 菅乃屋', '', '馬肉・馬肉加工品'],
          ['阿蘇の逸品', '', '火腿・培根'],
          ['珍味 古じょう庵', '', '珍味・高菜漬'],
          ['お茶の泉園', '', '茶葉'],
          ['うしじま酒店', '', '酒・站著喝'],
          ['おべんとうのヒライ', '', '熟食・便當'],
          ['吉祥庵', '', '糯米飯・便當'],
          ['コロッケのころっ家', '', '可樂餅'],
          ['トランドール', '', '麵包・咖啡'] ] },
        { 名: '拉麵', 店: [
          ['桂花ラーメン', '', '熊本拉麵', '熊本拉麵老店'],
          ['天外天', '', '熊本拉麵'],
          ['富喜製麺研究所', '', '中華そば・沾麵'],
          ['麺場 田所商店', '', '味噌拉麵'] ] },
        { 名: '餐廳・居酒屋', 店: [
          ['馬肉料理 菅乃屋', '', '馬肉料理', '想吃馬肉刺身來這'],
          ['黒酢チキン南蛮定食 たかもとや', '', '黑醋南蠻雞・牛排'],
          ['天草ヒーロー鮨 牛深丸', '', '壽司'],
          ['大漁食堂 ヒーロー海', '', '海鮮居酒屋'],
          ['竹乃屋', '', '烤雞串・居酒屋'],
          ['炉端焼き 酒湊', '', '爐端燒居酒屋'],
          ['天ぷら串焼海鮮 米福', '', '天婦羅・串燒・海鮮'],
          ['串カツ田中', '', '炸串'],
          ['センターリバージュニア', '', '漢堡排・牛排'],
          ['韓国酒場 コッキオ', '', '韓式居酒屋'],
          ['吉野家', '', '牛丼'] ] },
        { 名: '咖啡・輕食', 店: [
          ['スターバックス コーヒー', '星巴克', '咖啡'],
          ['シアトルズベストコーヒー', '', '咖啡'],
          ['ミスタードーナツ', 'Mister Donut', '甜甜圈'],
          ['モスバーガー', 'MOS', '漢堡'] ] },
        { 名: '生活・服務', 店: [
          ['ドラッグイレブン', 'Drug eleven', '藥妝店'],
          ['キャンドゥ', 'Can★Do', '百元商店'],
          ['ファミリーマート 白川口店', '全家', '便利商店'],
          ['ヤマト運輸', '黑貓宅急便', '宅配'],
          ['ATM（7-11・AEON・熊本銀行・肥後銀行）', '', 'ATM'],
          ['ジュエルカフェ', '', '精品收購'],
          ['スマホ修理工房', '', '手機維修'],
          ['ホワイト急便', '', '洗衣'],
          ['チャンスセンター', '', '彩券'] ] } ] },
      { 樓: '橫丁', 長: '駅から百八歩横丁', 名: '居酒屋小巷（春日南ビル 1F）', 註: '11:00–24:00', 區: [
        { 店: [
          ['炭火焼き・郷土料理 ざっくばらん', '', '炭火燒・熊本鄉土料理'],
          ['すし天串酒場ぜんや', '', '壽司・天婦羅串'],
          ['ヒーロー海 はなれ', '', '和食・海鮮'],
          ['バードマン', '', '烤雞串・蔬菜捲'],
          ['やきとり吉鳥 BURARI', '', '烤雞串'],
          ['焼肉 ブギウギ ホルモン', '', '豬內臟・燒肉'] ] } ] },
      { 樓: '站北', 長: 'JR熊本駅 高架下北', 名: '便利商店・郵局・ATM', 區: [
        { 店: [
          ['ファミリーマート JR熊本駅前店', '全家', '便利商店 6:00–23:00'],
          ['Qワークス熊本', 'Q-Works', '共享辦公・1 人個室', '開會備案：個室每 30 分 ¥385'],
          ['熊本駅内郵便局', '', '郵局（週末休）'],
          ['ATM・くまモン IC 卡儲值機', '', 'ATM 8:00–21:00'] ] } ] },
      { 樓: 'Bic', 長: 'Bic Camera', 名: '家電 3C（隔壁 JR熊本白川ビル）', 註: '10:00–20:00・全年無休', 區: [
        { 店: [['ビックカメラ', 'Bic Camera', '家電・3C', '免稅結帳：3C 7%、藥妝日用品 5%，兩個條碼都要掃', 'Bic Camera・Kojima']] } ] }
    ]
  },

  座標: {
    "臺灣桃園國際機場 第一航廈": [25.081705, 121.2391126],
    "阿蘇くまもと空港": [32.8349978, 130.8589779],
    "熊本駅": [32.7901933, 130.6899154],
    "サクラマチクマモト": [32.8001831, 130.7038171],
    "くまモンスクエア 熊本市中央区手取本町8-2": [32.8018121, 130.712455],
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
    "Q-Works KUMAMOTO 熊本市西区春日3-15-55 JR熊本駅高架下北": [32.790514, 130.6891985],
    "コメダ珈琲店 熊本下通店 熊本市中央区下通1-10-1": [32.8004846, 130.7084127],
    "カラオケ ビッグエコー熊本下通り店 熊本市中央区下通1-4-15": [32.801669, 130.708472],
    "スターバックス 蔦屋書店 熊本三年坂": [32.8019348, 130.7097984],
    "熊本桜町バスターミナル": [32.8003709, 130.7037298]
  },

  /* ── 📷 每個地點的照片（行程表「地點」欄的文字 → [照片網址, 中文名稱]）──────
     照片是 Google 地圖上那個地點的封面照，網站直接連過去顯示；之後照片失效就自動不顯示 */
  照片: {
    "阿蘇くまもと空港": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Whc0J3wY7aK-ZVxrNNzyxbr54hUIlyEVFk5DrxdYW7rt3dYqVC09YdvqoaDh2H_oI2Phi65mhvucCnDz-6E-shksFSUtJw6olWUal3aL8HysuvIE5cQcSRl1LIKG-5_flY88HzBeF3BnE4", "熊本機場"],
    "熊本駅": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WiYNOP8Hs5YamHWHbHjikLGNF7rlgUuEvS-80k_sx4qR50D_hJJWmHgiwukjnMjejOFHGaNAMekfcmusVjaRFFNGcQS8Kd6-5X20I5PK5Q3ED1NVz1xm6amlqQkHDUTmfoUyoe6kA", "JR 熊本車站"],
    "サクラマチクマモト": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WhQWSPV79vo_UtRfKXeKfgiDWe3HsXYwV4bco8dt0tG_G70eHPap4FjrcqGjQUWqtGdQoXZUigxzAKGzxJjpGylSdv2WlxAEoJ2zluOvPoDt3F1kukOyX3qQU5sBmIr5rJ48mCxpRJBXBo", "SAKURA MACHI 櫻町熊本（商場＋巴士總站）"],
    "くまモンスクエア 熊本市中央区手取本町8-2": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WhvChYlR74-y_4Yvg4wWHLFiA57_miE-R-1GWo4Hasj1ETbpK5aQw0YkLEULKiYal95gXU0o84B14g67Pmo4RsJmTLQpxlitKLDirt-8ZpyvOIDE9QIai4MR7fRZ4CdbqPYTUlaHMY8iH8U", "くまモンスクエア（熊本熊廣場，熊本熊會上台）"],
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
    "Q-Works KUMAMOTO 熊本市西区春日3-15-55 JR熊本駅高架下北": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WilODIM4nmARK8hXE68vAzRhrBIYF0mvjz7o81WGpx0UD2Txd4FKDyzZrTlDKu_LVQ_5Im0ZFdiptNg573QjVMuRQUqyse6scoNZSiUfbjy0B5YEzdgfWMNhsrwHmI4sL5znZrXo5d0JkVi", "Q-Works KUMAMOTO（熊本站的個室工作空間，開會用）"],
    "コメダ珈琲店 熊本下通店 熊本市中央区下通1-10-1": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WglnYE2NuSjgoaypdPybBs_dJIQ81xFQnw_vqwJCi0LFJrFJz18pfZhAVm3gBxiMWH6W6ucHiKMYgWIGmDaaHkhZmNjdE42LJatofpA3EMT4GoQ-pvoVIL7mwNBBFlQ-Xq-syzkPcvjNVLJ", "コメダ珈琲店 熊本下通店（沙發卡座咖啡廳，早上開會）"],
    "カラオケ ビッグエコー熊本下通り店 熊本市中央区下通1-4-15": ["https://lh3.googleusercontent.com/grass-cs/AL4_8WjSoCjEGj-z0aPTf-1sGjyJ37ae-ZkXvSnTAdCq2wocJ_Bx_4mC0yfKySMZNkVDxJcbVQsQXtKYUBJhFyhv3Ll7XP_ysMA_AiWxmjzNisM9UsJZDiysewtGRAkS1fd_XLtTDzaMhXdEEAup", "BIG ECHO 熊本下通り店（卡拉OK 的一人工作室，下午開會）"],
    "スターバックス 蔦屋書店 熊本三年坂": ["https://lh3.googleusercontent.com/grass-cs/AL4_8Wi3uROF2hY6ktrm0uo4KQW14lf8KmF3OglxoR1FgFvVd_vpPdiSPa58y_991ME9Q8UHftICPvY3Q7Dqlt-h7mp65LwYDUwtgZ3PRNClvZ2YJJYuJf2zA3hRIvlq-CGeNM2WLTq8YpN4cgY", "星巴克 蔦屋書店 熊本三年坂店"]
  }

};
