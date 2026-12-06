// 長野県のスキー場データ（2026-12-06 調査・追加）
// 書き方は data.js と同じです。分からない項目は書かずに省略しています（画面では「未確認」と表示されます）。
// 位置（lat, lng）は地図上のおおよその位置です。

(function () {
  const N = { pref: "長野県", region: "関東・甲信越", island: "honshu", checked: "2026-12-06" };
  const add = (r) => RESORTS.push(Object.assign({}, N, r));

  // ---- 北信（野沢・飯山・志賀・北志賀・戸隠・黒姫） ----
  add({
    id: "nozawa", name: "野沢温泉スキー場", lat: 36.92, lng: 138.47, url: "https://nozawaski.com/",
    season: "2026年11月28日〜2027年5月5日（12/6から積雪不足で一時休止中・再開日未定）",
    hours: "ゴンドラ 8:30〜15:30前後（リフトにより異なる）。ナイターあり",
    car: "上信越道 豊田飯山ICが最寄り（所要時間は未掲載）", train: "村内・場内のバスは一部有料",
    priceAdult: 7800, priceAdultNote: "1日券（全日同額）", priceChild: 4700, priceChildNote: "中学生以下",
    preschool: "大人1名につき1名無料（大人と一緒にゲート通過）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "日影キッズパーク（そり場無料）",
    daycare: "あり", daycareNote: "託児所「ゆ〜みん」1〜6歳、1日7,000円",
    kidsSchool: "あり", escalator: "あり", escalatorNote: "ナスキーウェイ（2時間1,500円）",
    nursing: "あり", nursingNote: "日影インフォメーションセンター2F",
    rental: "あり", onsen: "未確認", onsenNote: "村内に日帰り温泉・外湯",
    sources: [
      { label: "トップ（休止のお知らせ）", url: "https://nozawaski.com/" },
      { label: "リフト料金", url: "https://nozawaski.com/winter/lift_price/" },
      { label: "リフト営業時間", url: "https://nozawaski.com/winter/lift_price/lift_time/" },
      { label: "託児・キッズ施設", url: "https://nozawaski.com/winter/facilities/takuji/" },
      { label: "アクセス", url: "https://nozawaski.com/winter/access/" }
    ]
  });
  add({
    id: "togari", name: "戸狩温泉スキー場", lat: 36.94, lng: 138.4, url: "https://togari.jp/winter/",
    season: "2026年12月19日〜（予定）", hours: "8:30〜16:30。ナイターは特定日",
    car: "上信越道 豊田飯山ICから約25分", train: "北陸新幹線 飯山駅からシャトルバス約20分（大人500円）",
    freeShuttle: false, nearShinkansen: true,
    priceAdult: 5800, priceAdultNote: "1日券（全日同額）。Web購入は最大500円引き", priceChild: 3500, priceChildNote: "小学生",
    preschool: "無料", preschoolFree: true, kidsSchool: "あり", kidsSchoolNote: "スノーボードのキッズプライベートなど",
    rental: "あり", rentalNote: "セット1日 大人7,200円・子供6,500円",
    onsen: "あり", onsenNote: "ゲレンデから徒歩1分の天然温泉", courses: 15,
    sources: [
      { label: "トップ", url: "https://togari.jp/winter/" },
      { label: "オープン予定", url: "https://togari.jp/winter/1331/" },
      { label: "料金", url: "https://togari.jp/winter/price/" },
      { label: "アクセス", url: "https://togari.jp/winter/access/" },
      { label: "レンタル", url: "https://togari.jp/winter/rental/" }
    ]
  });
  add({
    id: "madarao", name: "斑尾高原スキー場", lat: 36.85, lng: 138.33, url: "https://www.madarao.jp/ski",
    season: "2026年12月12日〜2027年3月28日", hours: "8:30〜16:30前後（リフトにより異なる）。ナイターあり",
    train: "飯山駅からバス（周遊バスは1,400円）", freeShuttle: false,
    priceAdult: 9000, priceAdultNote: "マウンテンパス1日券（斑尾＋タングラム共通）", priceChild: 6000, priceChildNote: "6〜12歳",
    preschool: "5歳以下は1日1,000円", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "MADARAO SNOW BASE（1日3,500円）",
    kidsSchool: "あり", escalator: "あり", escalatorNote: "雪遊びエリアに100mのムービングベルト",
    rental: "あり", courses: 52,
    sources: [
      { label: "2026-27営業予定", url: "https://www.madarao.jp/11200" },
      { label: "料金", url: "https://www.madarao.jp/ski/price" },
      { label: "スクール", url: "https://www.madarao.jp/ski/school" },
      { label: "アクセス", url: "https://www.madarao.jp/ski/access" }
    ]
  });
  add({
    id: "ryuoo", name: "竜王スキーパーク", lat: 36.79, lng: 138.45, url: "https://ryuoo.com/winter/",
    season: "2026年12月5日〜2027年4月4日", hours: "8:15〜17:00。ナイターあり",
    car: "上信越道 信州中野ICから16km", train: "長野電鉄 湯田中駅から無料シャトル約30分（12/19〜）", freeShuttle: true,
    priceAdult: 6200, priceAdultNote: "土日祝（通常期）。平日6,000円", priceChild: 3200, priceChildNote: "4歳以上・土日祝。平日3,000円",
    kidsPark: "あり", kidsParkNote: "キッズパーク（4歳以上1,500円）",
    kidsSchool: "あり", kidsSchoolNote: "スノボデビューレッスン（無料）",
    rental: "あり", rentalNote: "スキーセット1日 大人6,000円・ジュニア4,500円",
    sources: [
      { label: "料金・営業期間", url: "https://ryuoo.com/winter/price_w/" },
      { label: "施設（キッズパーク・レンタル）", url: "https://ryuoo.com/winter/facility/" },
      { label: "アクセス", url: "https://ryuoo.com/access/" }
    ]
  });
  add({
    id: "shiga-kogen", name: "志賀高原（中央エリア）", lat: 36.71, lng: 138.5, url: "https://shigakogen.co.jp/",
    season: "2026年12月5日〜（中央エリア券は12/19〜3/31）", hours: "多くのゲレンデで8:30〜16:30。ナイターあり",
    train: "長野駅から急行バス（有料）。ゲレンデ間の無料シャトルあり",
    priceAdult: 7500, priceAdultNote: "中央エリア1日券（12/19〜3/31）。Web6,800円", priceChild: 3750,
    preschool: "大人1名につき1名無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "丸池スノーランド（こども1,500円、3歳以下無料）",
    daycare: "あり", daycareNote: "高天ヶ原マンモスの託児所（完全予約制）",
    rental: "あり", onsen: "未確認", onsenNote: "山内のホテル・旅館で日帰り入浴可",
    courses: 33, ratioNote: "13のゲレンデの合計",
    sources: [
      { label: "トップ", url: "https://shigakogen.co.jp/" },
      { label: "リフト料金", url: "https://shigakogen.co.jp/lift-price/" },
      { label: "コース・キッズ", url: "https://shigakogen.co.jp/course/" },
      { label: "よくある質問（託児）", url: "https://shigakogen.co.jp/faq/" },
      { label: "アクセス", url: "https://shigakogen.co.jp/access/" }
    ]
  });
  add({
    id: "okushiga", name: "奥志賀高原スキー場", lat: 36.76, lng: 138.52, url: "http://okushigakogenresort.com/winter/ski",
    season: "2026年12月12日〜2027年5月5日", hours: "平日8:30〜16:00、土日祝8:00〜16:00",
    car: "上信越道 信州中野ICから約50分", train: "長野駅から急行バス（有料）",
    priceAdult: 6700, priceAdultNote: "トップシーズン（12/20〜3/31）", priceChild: 3300, priceChildNote: "小学生以下",
    preschool: "大人1名につき1名無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "センターハウス前（無料）",
    kidsSchool: "あり", kidsSchoolNote: "4〜12歳", escalator: "あり", escalatorNote: "ベルト式の動く歩道",
    rental: "あり", rentalNote: "スキーセット1日 大人6,500円・子供4,500円",
    courses: 9, ratio: [63, 13, 25], ratioNote: "区分のある8本から計算（初中級は初級、中上級は中級に含む）",
    sources: [
      { label: "スキー場（料金・期間・コース）", url: "http://okushigakogenresort.com/winter/ski" },
      { label: "キッズ", url: "http://okushigakogenresort.com/winter/ski/kids" },
      { label: "レンタル", url: "http://okushigakogenresort.com/winter/ski/rental" },
      { label: "アクセス", url: "http://okushigakogenresort.com/winter/access" }
    ]
  });
  add({
    id: "yokoteyama", name: "横手山・渋峠スキー場", lat: 36.67, lng: 138.52, url: "https://yokoteyama2307.com/",
    season: "2026年11月21日〜（春スキーあり）", car: "上信越道 信州中野ICから国道292号",
    train: "湯田中駅から無料シャトル（1日1往復・完全予約制）", freeShuttle: true,
    priceAdult: 7000, priceAdultNote: "ハイシーズン（12/19〜3/31）", priceChild: 3700, priceChildNote: "小学生",
    rental: "あり", rentalNote: "スキーセット1日 大人4,500円・子供4,000円",
    sources: [
      { label: "料金", url: "https://yokoteyama2307.com/price/" },
      { label: "シャトルバス", url: "https://yokoteyama2307.com/shuttle_bus/" },
      { label: "コース", url: "https://yokoteyama2307.com/course/" },
      { label: "レンタル", url: "https://yokoteyama2307.com/ski_rental/" }
    ]
  });
  add({
    id: "kumanoyu", name: "熊の湯スキー場", lat: 36.69, lng: 138.51, url: "https://www.kumanoyu.co.jp/",
    season: "2026年12月5日〜2027年5月5日（志賀高原共通料金の期間）",
    priceAdult: 7000, priceAdultNote: "熊の湯限定1日券。志賀高原共通1日券9,500円", priceChild: 3300, priceChildNote: "小学生以下",
    preschool: "大人1名につき1名無料", preschoolFree: true,
    sources: [ { label: "リフト料金", url: "https://www.kumanoyu.co.jp/lift/" } ]
  });
  add({
    id: "yomase", name: "よませ温泉スキー場", lat: 36.76, lng: 138.42, url: "https://x-jam.jp/",
    season: "2026年12月23日〜2027年3月22日（予定）", hours: "8:15〜16:20",
    car: "上信越道 信州中野ICから", train: "湯田中駅からタクシー約12分",
    priceAdult: 5200, priceAdultNote: "X-JAM高井富士との共通1日券", priceChild: 2500, priceChildNote: "小学生",
    preschool: "無料（未就学児券を受け取り）", preschoolFree: true, kidsSchool: "あり",
    rental: "あり", rentalNote: "3点セット1日 大人3,500円・子供2,500円",
    courses: 13, ratio: [30, 50, 20], ratioNote: "公式の構成比",
    sources: [
      { label: "リフト料金", url: "https://x-jam.jp/liftpass/" },
      { label: "アクセス", url: "https://x-jam.jp/access" },
      { label: "コース", url: "https://x-jam.jp/trail" },
      { label: "施設", url: "https://x-jam.jp/facility/" }
    ]
  });
  add({
    id: "xjam", name: "X-JAM高井富士", lat: 36.77, lng: 138.43, url: "https://x-jam.jp/",
    season: "2026年12月23日〜2027年3月28日（予定）", hours: "8:15〜16:20",
    car: "上信越道 信州中野ICから", train: "湯田中駅からタクシー約20分",
    priceAdult: 5200, priceAdultNote: "よませとの共通1日券", priceChild: 2500, priceChildNote: "小学生",
    preschool: "無料（未就学児券を受け取り）", preschoolFree: true, kidsSchool: "あり",
    rental: "あり", rentalNote: "スキー3点セット1日 3,000円",
    courses: 13, ratio: [50, 40, 10], ratioNote: "公式の構成比",
    sources: [
      { label: "リフト料金", url: "https://x-jam.jp/liftpass/" },
      { label: "アクセス", url: "https://x-jam.jp/access" },
      { label: "コース", url: "https://x-jam.jp/trail" }
    ]
  });
  add({
    id: "minenohara", name: "峰の原高原スキー場", lat: 36.58, lng: 138.37, url: "https://minenoharakogen.com/",
    season: "2026年12月12日〜（予定）", hours: "8:30〜16:30",
    car: "上信越道 須坂長野東ICから20km（約25分）", train: "須坂駅・上田駅からタクシー約30分",
    priceAdult: 4900, priceAdultNote: "1日券（18歳以上）。Web前売4,400円", priceChild: 2500, priceChildNote: "4歳〜小学生",
    preschool: "3歳まで無料", preschoolFree: false,
    kidsPark: "あり", kidsSchool: "あり", kidsSchoolNote: "未就学児のマンツーマンレッスンあり",
    nursing: "あり", nursingNote: "森Café内", rental: "あり", courses: 10,
    sources: [
      { label: "トップ（アクセス）", url: "https://minenoharakogen.com/" },
      { label: "料金", url: "https://minenoharakogen.com/price/" },
      { label: "施設", url: "https://minenoharakogen.com/facility/" },
      { label: "よくある質問", url: "https://minenoharakogen.com/faq/" }
    ]
  });
  add({
    id: "komaruyama", name: "小丸山スキー場", lat: 36.78, lng: 138.43, url: "https://www.komaruyama.jp/",
    season: "未確認（今季の営業告知は未掲載）", hours: "8:00〜17:00（リフトにより異なる）。ナイターあり",
    train: "冬季シャトルバスあり（有料・予約制）", freeShuttle: false,
    priceAdult: 4000, priceAdultNote: "1日券（掲載に年度表記なし）", priceChild: 2000, priceChildNote: "6歳〜小学生",
    kidsSchool: "あり", rental: "あり", rentalNote: "3点セット 大人・Jrとも3,500円",
    courses: 5,
    sources: [ { label: "小丸山スキー場", url: "https://www.komaruyama.jp/komaruyama/" } ]
  });
  add({
    id: "yamaboku", name: "YAMABOKUワイルドスノーパーク", lat: 36.66, lng: 138.42, url: "http://www.yamaboku.co.jp/",
    season: "2026年12月19日〜2027年3月末（予定）", hours: "平日9:00〜16:00、土日祝8:30〜16:00",
    car: "上信越道 須坂長野東ICから約40分", train: "須坂駅からバス、山田温泉からシャトル約10分",
    priceAdult: 4500, priceAdultNote: "土日祝。平日3,000円", priceChild: 3000, priceChildNote: "4歳〜小学生・土日祝。平日1,000円",
    kidsPark: "あり", kidsSchool: "あり", rental: "あり", courses: 19, ratioNote: "非圧雪が12本の上級者向け",
    sources: [
      { label: "トップ", url: "http://www.yamaboku.co.jp/" },
      { label: "料金", url: "http://www.yamaboku.co.jp/price/" },
      { label: "コース", url: "http://www.yamaboku.co.jp/course/" },
      { label: "アクセス", url: "http://www.yamaboku.co.jp/access/" }
    ]
  });
  add({
    id: "romance", name: "スノーリゾート ロマンスの神様（木島平）", lat: 36.86, lng: 138.38, url: "https://kijimadaira-ski.com/",
    season: "2026年12月12日〜2027年4月4日", train: "北陸新幹線 飯山駅から無料送迎バス（毎日）",
    freeShuttle: true, nearShinkansen: true,
    priceAdult: 6200, priceAdultNote: "土日祝。平日5,500円", priceChild: 3000, priceChildNote: "小学生",
    preschool: "無料（ICカード保証料500円）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "KIDSWEET（無料）",
    kidsSchool: "あり", kidsSchoolNote: "3歳から", escalator: "あり", escalatorNote: "キッズパークに50mの動く歩道",
    rental: "あり", rentalNote: "セット1日 大人5,000円・小学生以下3,500円",
    onsen: "未確認", onsenNote: "スキー場直結ホテルで日帰り入浴",
    courses: 10, ratio: [30, 50, 20], ratioNote: "ゲレンデ紹介の本数から計算",
    sources: [
      { label: "トップ", url: "https://kijimadaira-ski.com/" },
      { label: "料金", url: "https://kijimadaira-ski.com/charge" },
      { label: "アクセス", url: "https://kijimadaira-ski.com/access" },
      { label: "ゲレンデ", url: "https://kijimadaira-ski.com/gelande" },
      { label: "スクール", url: "https://kijimadaira-ski.com/school" }
    ]
  });
  add({
    id: "togakushi", name: "戸隠スキー場", lat: 36.75, lng: 138.07, url: "https://www.togakusi.com/ski/",
    season: "2026年12月12日〜（予定）", car: "上信越道 信濃町ICが最寄り。駐車場無料",
    train: "長野駅からバス（バス＋リフトのパック7,100円）", freeShuttle: false,
    priceAdult: 7000, priceAdultNote: "1日券（全日同額）。Web6,500円", priceChild: 4500, priceChildNote: "中学生以下",
    preschool: "無料（発行手数料200円）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "キッズパーク500円（リフト券があれば無料）",
    daycare: "あり", daycareNote: "1歳半〜未就学児、半日4,000円（土日祝・要予約）",
    escalator: "あり", escalatorNote: "キッズパークに30mの動く歩道", nursing: "あり", nursingNote: "ゲストハウス岩戸",
    rental: "あり", rentalNote: "スキーセット1日 大人5,500円・小人4,000円",
    sources: [
      { label: "料金", url: "https://www.togakusi.com/ski/charge/" },
      { label: "キッズ・ファミリー", url: "https://www.togakusi.com/ski/kids_family/" },
      { label: "アクセス", url: "https://www.togakusi.com/ski/access/" },
      { label: "レンタル・施設", url: "https://www.togakusi.com/ski/rental/" }
    ]
  });
  add({
    id: "kurohime", name: "黒姫高原スノーパーク", lat: 36.8, lng: 138.17, url: "https://kurohime-kogen.co.jp/",
    season: "2026年12月24日〜2027年3月22日（予定）", hours: "8:30〜16:30（平日は短縮）",
    car: "上信越道 信濃町ICから5km（約6分）", train: "黒姫駅からタクシー約10分",
    priceAdult: 6400, priceAdultNote: "土日祝。平日5,900円", priceChild: 3500, priceChildNote: "3歳〜小学生・土日祝。平日3,200円",
    kidsPark: "あり", kidsParkNote: "黒姫ファミリーパーク（パーク内リフト乗り放題）",
    rental: "あり", rentalNote: "セット1日 一般5,900円・ジュニア4,500円",
    sources: [
      { label: "料金", url: "https://kurohime-kogen.co.jp/winter/fee-guide/" },
      { label: "営業時間", url: "https://kurohime-kogen.co.jp/winter/business-hours/" },
      { label: "ファミリーパーク", url: "https://kurohime-kogen.co.jp/winter/kfp/" },
      { label: "アクセス", url: "https://kurohime-kogen.co.jp/winter/access/" }
    ]
  });
  add({
    id: "iizuna", name: "いいづなリゾートスキー場", lat: 36.73, lng: 138.15, url: "https://iizunaresort.com/",
    season: "2026年12月24日〜2027年3月22日（予定）", hours: "8:30〜16:00。ナイター18:00〜22:00",
    car: "長野市街から約30分。駐車場無料",
    priceAdult: 4800, priceAdultNote: "1日券（全日同額）", priceChild: 2800, priceChildNote: "3歳〜中学生",
    preschool: "3歳から子ども料金", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "1回目1,500円", kidsSchool: "あり",
    rental: "あり", rentalNote: "セット1日 大人4,000円・こども3,000円",
    courses: 15, ratio: [40, 40, 20], ratioNote: "公式の斜度構成",
    sources: [
      { label: "料金・営業期間", url: "https://iizunaresort.com/reservation" },
      { label: "ゲレンデ", url: "https://iizunaresort.com/gerende" },
      { label: "オープン予定", url: "https://iizunaresort.com/news/1292/" }
    ]
  });

  // ---- 白馬・大町 ----
  add({
    id: "happo", name: "白馬八方尾根スキー場", lat: 36.7, lng: 137.83, url: "https://www.happo-one.jp/",
    season: "2026年11月22日〜2027年5月5日", train: "土日祝は駐車場・八方バスターミナルから無料シャトル",
    priceAdult: 9800, priceAdultNote: "ハイシーズン（12/19〜3/22）", priceChild: 4900, priceChildNote: "6〜17歳",
    preschool: "6歳未満は無料（発券が必要）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "なきやまスノーランド", kidsSchool: "あり", rental: "あり",
    courses: 16, ratio: [30, 50, 20], ratioNote: "公式の構成比",
    sources: [
      { label: "トップ", url: "https://www.happo-one.jp/" },
      { label: "リフト券", url: "https://www.happo-one.jp/ticket" },
      { label: "ゲレンデ", url: "https://www.happo-one.jp/gelande" },
      { label: "スクール", url: "https://www.happo-one.jp/school/" }
    ]
  });
  add({
    id: "iwatake", name: "白馬岩岳スノーフィールド", lat: 36.72, lng: 137.86, url: "https://iwatake-mountain-resort.com/winter",
    season: "2026年12月18日〜2027年3月28日（予定）",
    car: "長野IC・安曇野IC・糸魚川ICから約60分", train: "JR白馬駅から無料シャトル（期間限定）", freeShuttle: true,
    priceAdult: 7500, priceAdultNote: "1日券。前売6,800円", priceChild: 4300, priceChildNote: "小学生",
    preschool: "大人1名につき1名無料", preschoolFree: true,
    kidsSchool: "あり", kidsSchoolNote: "5歳以上", rental: "あり",
    onsen: "未確認", onsenNote: "岩岳の湯（白馬姫川温泉）",
    sources: [
      { label: "冬トップ", url: "https://iwatake-mountain-resort.com/winter" },
      { label: "料金", url: "https://iwatake-mountain-resort.com/winter/rates" },
      { label: "アクセス", url: "https://iwatake-mountain-resort.com/access/" },
      { label: "スクール", url: "https://iwatake-mountain-resort.com/winter/school" }
    ]
  });
  add({
    id: "goryu", name: "エイブル白馬五竜", lat: 36.66, lng: 137.83, url: "https://www.hakubagoryu.jp/?season=winter",
    season: "2026年11月21日〜2027年5月5日", train: "JR白馬駅・神城駅。白馬五竜無料シャトル（冬季）", freeShuttle: true,
    priceAdult: 10000, priceAdultNote: "窓口（当日）。オンライン9,500円", priceChild: 4500, priceChildNote: "6〜12歳（窓口）",
    preschool: "0〜5歳は窓口500円", preschoolFree: false,
    kidsPark: "あり", daycare: "あり", daycareNote: "託児所あり（料金・年齢は未確認）", kidsSchool: "あり", rental: "あり",
    onsen: "あり", onsenNote: "エスカルプラザ内「竜神の湯」", courses: 24, ratioNote: "Hakuba47との合計",
    sources: [
      { label: "トップ", url: "https://www.hakubagoryu.jp/?season=winter" },
      { label: "リフト券", url: "https://www.hakubagoryu.jp/ski/pricing/lift-tickets/" },
      { label: "アクセス", url: "https://www.hakubagoryu.jp/getting-here/" }
    ]
  });
  add({
    id: "hakuba47", name: "Hakuba47マウンテンリゾート", lat: 36.67, lng: 137.82, url: "https://hakuba47.co.jp/ja/",
    season: "オープン済み〜2027年5月5日（予定）", train: "JR白馬駅が最寄り",
    priceAdult: 10000, priceAdultNote: "窓口（当日）。オンライン9,500円", priceChild: 4500, priceChildNote: "6〜12歳（窓口）",
    preschool: "5歳以下は窓口500円", preschoolFree: false,
    kidsSchool: "あり", rental: "あり", rentalNote: "スキーセット1日 大人6,500円・子供4,500円",
    sources: [
      { label: "リフト券", url: "https://hakuba47.co.jp/ja/lift-tickets" },
      { label: "アクセス", url: "https://hakuba47.co.jp/ja/getting-here" },
      { label: "レンタル", url: "https://hakuba47.co.jp/ja/rentals" }
    ]
  });
  add({
    id: "tsugaike", name: "つがいけマウンテンリゾート", lat: 36.77, lng: 137.86, url: "https://www.tsugaike.gr.jp/",
    season: "2026年12月12日〜（1日券の窓口販売は3/22まで）", train: "JR南小谷駅から路線バス", freeShuttle: false,
    priceAdult: 9800, priceAdultNote: "1日券（窓口）", priceChild: 7000, priceChildNote: "小学生",
    preschool: "無料", preschoolFree: true,
    daycare: "あり", daycareNote: "かねなるキッズセンター（1歳半〜6歳、要予約）", kidsSchool: "あり", rental: "あり",
    onsen: "なし", onsenNote: "足湯のみ",
    sources: [
      { label: "料金", url: "https://www.tsugaike.gr.jp/price" },
      { label: "スクール・託児", url: "https://www.tsugaike.gr.jp/school" },
      { label: "アクセス", url: "https://www.tsugaike.gr.jp/access" },
      { label: "施設", url: "https://www.tsugaike.gr.jp/facility" }
    ]
  });
  add({
    id: "hakunori", name: "白馬乗鞍温泉スキー場", lat: 36.8, lng: 137.86, url: "https://www.hakunori.com/",
    season: "2026年12月12日〜2027年4月4日", car: "北陸道 糸魚川ICから約40分",
    train: "JR南小谷駅。HakubaValleyシャトルは有料", freeShuttle: false,
    priceAdult: 6500, priceAdultNote: "白馬コルチナとの共通1日券", priceChild: 3800, priceChildNote: "小学生",
    preschool: "無料（保護者と同乗）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "キッズパーク（無料）", rental: "あり",
    onsen: "あり", onsenNote: "若栗温泉の立ち寄り湯",
    courses: 12, ratio: [33, 42, 25], ratioNote: "コース一覧の本数から計算（初中は初級、中上は中級に含む）",
    sources: [
      { label: "リフト券", url: "https://www.hakunori.com/ticket/?id=lift" },
      { label: "営業期間", url: "https://www.hakunori.com/ticket/?id=open" },
      { label: "キッズパーク・コース", url: "https://www.hakunori.com/guide/?id=park_kids" },
      { label: "施設・温泉", url: "https://www.hakunori.com/facility/" },
      { label: "アクセス", url: "https://www.hakunori.com/access/" }
    ]
  });
  add({
    id: "cortina", name: "白馬コルチナスキー場", lat: 36.81, lng: 137.85, url: "https://www.hgp.co.jp/cortina/ski/",
    season: "2026年12月12日〜（予定）",
    priceAdult: 6500, priceAdultNote: "白馬乗鞍との共通1日券（公式サイトはメンテナンス中）", priceChild: 3800, priceChildNote: "小学生",
    sources: [
      { label: "公式（メンテナンス告知・オープン予定）", url: "https://www.hgp.co.jp/cortina/ski/" },
      { label: "共通券（白馬乗鞍側）", url: "https://www.hakunori.com/ticket/?id=lift" }
    ]
  });
  add({
    id: "sanosaka", name: "白馬さのさかスキー場", lat: 36.62, lng: 137.85, url: "https://sanosaka.jp/",
    season: "2026年12月18日〜2027年3月22日（予定）", car: "長野道 安曇野ICから約60分",
    priceAdult: 5700, priceAdultNote: "1日券（窓口）。Web5,300円", priceChild: 1500, priceChildNote: "小学生",
    preschool: "無料（リフト券は必要）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "スノーフレンズパーク1,000円", kidsSchool: "あり", kidsSchoolNote: "幼児から",
    escalator: "あり", escalatorNote: "キッズパークにムービングベルト", rental: "あり",
    courses: 10, ratio: [40, 40, 20], ratioNote: "公式の構成比",
    sources: [
      { label: "リフト券", url: "https://sanosaka.jp/lift/" },
      { label: "コース・キッズパーク", url: "https://sanosaka.jp/course/" },
      { label: "アクセス", url: "https://sanosaka.jp/access/" },
      { label: "スクール", url: "https://sanosaka.jp/school/" }
    ]
  });
  add({
    id: "kashimayari", name: "鹿島槍スキー場ファミリーパーク", lat: 36.6, lng: 137.84, url: "https://www.kashimayari.net/snow/",
    season: "2026年12月12日〜2027年3月22日", hours: "8:30〜16:00",
    car: "長野道 安曇野ICから", train: "JR信濃大町駅から無料シャトル（予約不要）", freeShuttle: true,
    priceAdult: 6200, priceAdultNote: "1日券（全日同額）。親子セット7,500円", priceChild: 3500, priceChildNote: "小学生",
    preschool: "無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "ポケモンスノーアドベンチャー（未就学児無料）",
    daycare: "あり", daycareNote: "1歳6か月〜6歳、2時間4,000円（完全予約制）",
    escalator: "あり", rental: "あり", rentalNote: "スキーセット1日 大人5,500円・子ども4,000円",
    sources: [
      { label: "リフト券", url: "https://www.kashimayari.net/snow/tickets/" },
      { label: "キッズ・託児", url: "https://www.kashimayari.net/snow/kids/" },
      { label: "アクセス", url: "https://www.kashimayari.net/snow/access/" },
      { label: "レンタル", url: "https://www.kashimayari.net/snow/rental/" }
    ]
  });
  add({
    id: "jiigatake", name: "爺ガ岳スキー場", lat: 36.57, lng: 137.82, url: "https://jiigatake.com/",
    season: "2026年12月11日〜", hours: "8:30〜16:00。ナイターは金土・祝前日",
    car: "長野道 安曇野ICから約40分", train: "JR信濃大町駅から無料シャトル（約30分）", freeShuttle: true,
    priceAdult: 5500, priceAdultNote: "通常期。平日4,900円", priceChild: 3300, priceChildNote: "3歳〜中学生。平日2,900円",
    preschool: "3歳未満は無料", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "300円（リフト券があれば無料）", escalator: "あり", escalatorNote: "キッズパーク横",
    rental: "あり", rentalNote: "スキーセット1日 大人4,500円・小人3,500円", ratioNote: "公式は「初心者向け70%」",
    sources: [
      { label: "料金・キッズパーク", url: "https://jiigatake.com/beginner/" },
      { label: "アクセス", url: "https://jiigatake.com/access/" },
      { label: "トップ", url: "https://jiigatake.com/" }
    ]
  });

  // ---- 東信（菅平・湯の丸・小諸・佐久・蓼科・八ヶ岳） ----
  add({
    id: "sugadaira", name: "菅平高原スノーリゾート", lat: 36.53, lng: 138.33, url: "https://sugadaira-snowresort.com/",
    season: "2026年11月28日〜4月中旬（例年）", hours: "8:30〜16:30（初滑り期は15:30まで）",
    train: "上田駅から路線バス約50分（有料）", freeShuttle: false,
    priceAdult: 6200, priceAdultNote: "1日券（全日同額）。Web5,800円", priceChild: 3800, priceChildNote: "4歳〜小学生",
    preschool: "3歳以下は無料（発券・保証金500円）", preschoolFree: false, rental: "あり", courses: 60,
    sources: [
      { label: "チケット", url: "https://sugadaira-snowresort.com/ticket/" },
      { label: "アクセス", url: "https://sugadaira-snowresort.com/access/" },
      { label: "よくある質問", url: "https://sugadaira-snowresort.com/faq/" }
    ]
  });
  add({
    id: "yunomaru", name: "湯の丸スキー場", lat: 36.43, lng: 138.41, url: "http://www.yunomaru.co.jp/",
    season: "2026年11月下旬〜2027年4月4日", hours: "8:30〜16:30",
    car: "上信越道 東部湯の丸ICから約20分", train: "滋野駅・田中駅からタクシー約30分",
    priceAdult: 5600, priceAdultNote: "1日券（全日同額）", priceChild: 3000, priceChildNote: "小学生以下",
    preschool: "3歳以下は無料（保護者同伴）", preschoolFree: false, kidsSchool: "あり",
    rental: "あり", rentalNote: "スキーセット1日 大人4,500円・子供3,500円",
    onsen: "あり", onsenNote: "湯の丸高原ホテルの日帰り入浴", courses: 12,
    sources: [
      { label: "トップ", url: "http://www.yunomaru.co.jp/" },
      { label: "リフト料金", url: "http://www.yunomaru.co.jp/lift/" },
      { label: "アクセス", url: "http://www.yunomaru.co.jp/access/" },
      { label: "レンタル", url: "http://www.yunomaru.co.jp/rental/" }
    ]
  });
  add({
    id: "takamine", name: "高峰マウンテンパーク", lat: 36.41, lng: 138.48, url: "https://asama2000.com/",
    season: "2026年11月23日〜2027年4月18日（予定）。12/6に臨時クローズの可能性を告知",
    train: "佐久平駅からJRバス（1日1便）", freeShuttle: false,
    priceAdult: 5500, priceAdultNote: "レギュラー期（全日同額）。指定平日は4,600円", priceChild: 3500, priceChildNote: "小学生",
    preschool: "発券が必要（料金は未掲載）",
    kidsPark: "あり", kidsParkNote: "FUN FUN PARK 800円（4歳以上）", kidsSchool: "あり",
    rental: "あり", rentalNote: "スキーセット1日 大人6,800円・子供5,400円",
    sources: [
      { label: "トップ", url: "http://www.asama2000.com/" },
      { label: "リフト料金", url: "https://asama2000.com/lift.html" },
      { label: "アクセス", url: "https://asama2000.com/access.html" },
      { label: "レンタル", url: "https://asama2000.com/rental.html" }
    ]
  });
  add({
    id: "parada", name: "佐久スキーガーデン パラダ", lat: 36.29, lng: 138.47, url: "https://www.saku-parada.jp/ski/",
    season: "2026年12月18日〜（予定）", hours: "土休日8:30〜16:30、平日9:00〜16:30",
    car: "上信越道 佐久平スマートICから約5分", train: "北陸新幹線 佐久平駅から無料シャトルバス",
    freeShuttle: true, nearShinkansen: true,
    priceAdult: 5900, priceAdultNote: "土日祝。平日5,600円", priceChild: 3500, priceChildNote: "小中学生・土日祝",
    preschool: "キンダー料金 土日祝2,500円", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "キッズランド（土日祝3,500円、2歳以下無料）",
    daycare: "あり", daycareNote: "2〜6歳、1日8,000円（土日祝）",
    kidsSchool: "あり", kidsSchoolNote: "年中から",
    rental: "あり", rentalNote: "スキーセット1日 大人5,200円・子供4,200円",
    onsen: "あり", onsenNote: "南パラダ内「みはらしの湯」", courses: 7,
    sources: [
      { label: "スキー場トップ（料金・託児）", url: "https://www.saku-parada.jp/ski/" },
      { label: "レンタル", url: "https://www.saku-parada.jp/ski/rental.html" },
      { label: "スクール", url: "https://www.saku-parada.jp/ski/school_ski.html" }
    ]
  });
  add({
    id: "yachiho", name: "八千穂高原スキー場", lat: 36.13, lng: 138.44, url: "https://yachiho-kogen.com/ski/",
    season: "2026年11月30日〜2027年4月4日（予定）", hours: "8:30〜16:30前後",
    car: "中部横断道 八千穂高原ICから約13.6km（約17分）",
    priceAdult: 4800, priceAdultNote: "土日祝。平日4,300円", priceChild: 2000, priceChildNote: "小中学生",
    preschool: "幼児1,000円", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "キッズランド（4歳以上 土日祝800円、リフト券があれば無料）",
    kidsSchool: "あり", escalator: "あり", escalatorNote: "キッズランドの動く歩道（土日祝）",
    rental: "あり", rentalNote: "セット1日 大人4,000円・子供3,000円",
    sources: [
      { label: "営業期間・時間", url: "https://yachiho-kogen.com/ski/open.html" },
      { label: "料金", url: "https://yachiho-kogen.com/ski/charge.html" },
      { label: "キッズランド", url: "https://yachiho-kogen.com/ski/klf.html" },
      { label: "アクセス", url: "https://yachiho-kogen.com/ski/access.html" }
    ]
  });
  add({
    id: "nobeyama", name: "シャトレーゼスキーバレー野辺山", lat: 35.93, lng: 138.47, url: "https://nobeyama.chateraiseski.jp/",
    season: "2026年12月19日〜2027年3月28日", hours: "8:30〜16:30",
    car: "中央道 須玉ICから24km（約30分）。駐車場無料", train: "JR野辺山駅から車で約5分",
    priceAdult: 5300, priceAdultNote: "1日券（現地）。Web5,200円", priceChild: 3800, priceChildNote: "小中学生",
    preschool: "未就学児2,500円", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "1,000円（3歳以下・1日券があれば無料）",
    kidsSchool: "あり", kidsSchoolNote: "キンダー 4歳から", nursing: "あり", nursingNote: "簡易授乳室",
    rental: "あり", rentalNote: "スキーセット1日 大人4,500円・子供3,500円",
    courses: 5, ratio: [40, 40, 20], ratioNote: "コースの本数から計算",
    sources: [
      { label: "トップ", url: "https://nobeyama.chateraiseski.jp/" },
      { label: "リフト料金", url: "https://nobeyama.chateraiseski.jp/fee/lift/" },
      { label: "アクセス", url: "https://nobeyama.chateraiseski.jp/access/" },
      { label: "スクール", url: "https://nobeyama.chateraiseski.jp/school/" },
      { label: "よくある質問", url: "https://nobeyama.chateraiseski.jp/faq/" }
    ]
  });
  add({
    id: "koumi", name: "シャトレーゼスキーバレー小海", lat: 36.05, lng: 138.48, url: "https://koumi.chateraiseski.jp/",
    season: "2026年12月15日〜2027年3月25日（予定）", hours: "8:30〜16:30前後",
    car: "中部横断道 八千穂高原ICから15km（約15分）", train: "JR小海駅からタクシー約20分、町営バス400円",
    priceAdult: 5300, priceAdultNote: "1日券（現地）。Web5,200円", priceChild: 3800, priceChildNote: "小中学生",
    preschool: "未就学児2,500円", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "そり広場500円（3歳以下・1日券があれば無料）",
    kidsSchool: "あり", kidsSchoolNote: "キンダー 4〜6歳",
    rental: "あり", rentalNote: "スキーセット1日 大人4,500円・子供3,500円",
    onsen: "あり", onsenNote: "天然温泉「星空の湯」",
    sources: [
      { label: "営業期間", url: "https://koumi.chateraiseski.jp/fee/" },
      { label: "リフト料金", url: "https://koumi.chateraiseski.jp/fee/lift/" },
      { label: "アクセス", url: "https://koumi.chateraiseski.jp/access/" },
      { label: "スクール", url: "https://koumi.chateraiseski.jp/school/" }
    ]
  });

  // ---- 中信・諏訪（白樺湖・車山・蓼科・富士見） ----
  add({
    id: "shirakaba-kokusai", name: "白樺高原国際スキー場", lat: 36.12, lng: 138.25, url: "https://whitebirch.co.jp/kokusai",
    season: "2026年12月12日〜2027年3月28日", hours: "8:30〜16:30",
    train: "茅野駅から路線バス。白樺湖周辺の巡回バスは有料（共通1日券で無料）", freeShuttle: false,
    priceAdult: 6400, priceAdultNote: "休日（しらかば2in1と共通）。平日5,760円", priceChild: 3520, priceChildNote: "12歳以下・休日",
    preschool: "大人1名につき1名無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "キッズパーク500円、ビギナーパーク1日3,000円",
    kidsSchool: "あり", kidsSchoolNote: "3歳から", escalator: "あり", escalatorNote: "ビギナーパークの動く歩道",
    rental: "あり", courses: 8,
    sources: [
      { label: "トップ", url: "https://whitebirch.co.jp/kokusai" },
      { label: "リフト料金", url: "https://whitebirch.co.jp/winter-season/ski-price2023-24/" },
      { label: "キッズパーク", url: "https://whitebirch.co.jp/winter-season/kidspark/" },
      { label: "スクール", url: "https://whitebirch.co.jp/winter-season/kokusai-school/" }
    ]
  });
  add({
    id: "shirakaba-2in1", name: "しらかば2in1スキー場", lat: 36.12, lng: 138.24, url: "https://whitebirch.co.jp/shirakaba2in1/",
    season: "2026年11月27日〜2027年3月28日", hours: "8:30〜16:30（初滑り期は9:00〜15:00）",
    train: "茅野駅から路線バス。巡回バスは共通1日券で無料", freeShuttle: false,
    priceAdult: 6400, priceAdultNote: "休日（白樺高原国際と共通）。平日5,760円", priceChild: 3520, priceChildNote: "12歳以下・休日",
    preschool: "大人1名につき1名無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "ちびっこパーク（そり）", rental: "あり",
    courses: 13, ratio: [31, 46, 23], ratioNote: "コース一覧の本数から計算（初中級は初級、中上級は上級に含む）",
    sources: [
      { label: "トップ", url: "https://whitebirch.co.jp/shirakaba2in1/" },
      { label: "リフト料金", url: "https://whitebirch.co.jp/winter-season/ski-price2023-24/" }
    ]
  });
  add({
    id: "ikenotaira", name: "白樺リゾート池の平スノーパーク", lat: 36.11, lng: 138.21, url: "https://www.shirakabaresort.jp/snowpark/",
    season: "2026年12月19日〜2027年3月31日", hours: "8:30〜16:30",
    train: "無料シャトルバスあり（乗車場所は公式でご確認ください）", freeShuttle: true,
    priceAdult: 4200, priceAdultNote: "1日券", priceChild: 3200, priceChildNote: "3歳〜小学生",
    preschool: "3歳から小人料金", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "ポタスノーランド1,000円（3歳から）",
    kidsSchool: "あり", kidsSchoolNote: "4歳から", escalator: "あり", escalatorNote: "そり専用ゲレンデ",
    rental: "あり", rentalNote: "セット1日 大人4,500円・小人3,500円",
    onsen: "あり", onsenNote: "湖天の湯（ゲレンデ直結）", courses: 3,
    sources: [
      { label: "トップ", url: "https://www.shirakabaresort.jp/snowpark/" },
      { label: "料金・営業", url: "https://www.shirakabaresort.jp/snowpark/about/" },
      { label: "ポタスノーランド", url: "https://www.shirakabaresort.jp/snowpark/snowland/" }
    ]
  });
  add({
    id: "royalhill", name: "白樺湖ロイヤルヒルスキー場", lat: 36.1, lng: 138.22, url: "https://royalhill.co.jp/",
    season: "2026年12月12日〜2027年3月31日", hours: "8:30〜16:45。ナイターは金土日",
    car: "中央道 諏訪ICから約40分。駐車場無料", train: "JR茅野駅から路線バス約50分", freeShuttle: false,
    priceAdult: 6000, priceAdultNote: "1日券（全日同額）", priceChild: 1300, priceChildNote: "小学6年生まで",
    preschool: "大人券1枚で子ども2名無料の特典あり", kidsPark: "なし", kidsParkNote: "ホテル内にキッズルーム",
    kidsSchool: "あり", kidsSchoolNote: "5歳以上", escalator: "あり", escalatorNote: "150m（1日1,500円）",
    rental: "あり", rentalNote: "スキーセット1日 大人4,900円・小学生以下3,700円",
    courses: 8, ratio: [38, 38, 25], ratioNote: "コースの本数から計算",
    sources: [
      { label: "トップ（料金・コース）", url: "https://royalhill.co.jp/" },
      { label: "スクール", url: "https://royalhill.co.jp/school/" },
      { label: "レンタル", url: "https://royalhill.co.jp/rental/" }
    ]
  });
  add({
    id: "kurumayama", name: "車山高原SKYPARKスキー場", lat: 36.1, lng: 138.19, url: "https://winter.kurumayama-skypark.com/",
    season: "2026年12月12日〜2027年3月31日（予定）", hours: "8:30〜16:30",
    train: "JR茅野駅から路線バス約60分", freeShuttle: false,
    priceAdult: 5500, priceAdultNote: "1日券（全日同額）", priceChild: 3500, priceChildNote: "小学生",
    preschool: "無料（リフト券不要）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "アドベンチャーランド（土日祝2,500円、リフト券で無料）",
    daycare: "あり", daycareNote: "2〜6歳、1時間1,500円（掲載は前シーズン期間）",
    escalator: "あり", escalatorNote: "スノーウォーカー",
    rental: "あり", rentalNote: "スキーセット1日 大人5,000円・ジュニア4,000円",
    sources: [
      { label: "トップ", url: "https://winter.kurumayama-skypark.com/" },
      { label: "チケット", url: "https://winter.kurumayama-skypark.com/ticket" },
      { label: "キッズパーク", url: "https://winter.kurumayama-skypark.com/kidspark" },
      { label: "託児", url: "https://winter.kurumayama-skypark.com/takuji" },
      { label: "アクセス", url: "https://winter.kurumayama-skypark.com/access" }
    ]
  });
  add({
    id: "kirigamine", name: "ファミリーフィールド霧ヶ峰高原", lat: 36.08, lng: 138.17, url: "https://kirigamine.jp/",
    season: "2026年12月24日〜2027年3月22日", hours: "8:30〜16:30。1〜2月は水木休み",
    car: "中央道 諏訪ICから約40分",
    priceAdult: 3000, priceAdultNote: "1日券（大人・高校生）", priceChild: 2500, priceChildNote: "中学生以下",
    kidsPark: "あり", kidsParkNote: "キッズパーク800円",
    sources: [ { label: "トップ（料金・期間）", url: "https://kirigamine.jp/" } ]
  });
  add({
    id: "blanche", name: "ブランシュたかやまスキーリゾート", lat: 36.15, lng: 138.24, url: "https://blanche-ski.com/",
    car: "中央道 岡谷ICなどから30〜60分", train: "JR茅野駅から路線バス",
    priceAdult: 6000, priceAdultNote: "1日券（全日同額）", priceChild: 3500, priceChildNote: "小学生",
    preschool: "無料（発券が必要）", preschoolFree: true, kidsPark: "あり", kidsParkNote: "わんぱーく",
    daycare: "あり", daycareNote: "1〜6歳、1時間1,000円〜",
    rental: "あり", rentalNote: "スキーセット1日 大人5,000円・小学生以下3,600円",
    courses: 9, ratio: [33, 33, 33], ratioNote: "コースの本数から計算",
    sources: [
      { label: "料金", url: "https://blanche-ski.com/winter/fee/" },
      { label: "託児", url: "https://blanche-ski.com/winter/nursery/" },
      { label: "コース", url: "https://blanche-ski.com/winter/course/" },
      { label: "アクセス", url: "https://blanche-ski.com/winter/access/" }
    ]
  });
  add({
    id: "pilatus", name: "ピラタス蓼科スノーリゾート", lat: 36.05, lng: 138.31, url: "https://www.pilatus.jp/",
    season: "2026年12月12日〜2027年4月4日（予定）", hours: "9:00〜16:00",
    car: "中央道 諏訪ICから約40分", train: "JR茅野駅から路線バス約50分", freeShuttle: false,
    priceAdult: 6500, priceAdultNote: "1日券（中学生以上）", priceChild: 3000, priceChildNote: "小学生",
    preschool: "6歳未満は保護者1名につき2名まで無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "キッズエリア（入場無料）", escalator: "あり", escalatorNote: "スノーウォーカー（1日500円）",
    rental: "あり", rentalNote: "スキーセット1日 大人5,000円・小学生以下3,500円",
    courses: 7, ratio: [43, 29, 29], ratioNote: "コースの本数から計算（初中級は初級、中上級は中級に含む）",
    sources: [
      { label: "トップ", url: "https://www.pilatus.jp/" },
      { label: "料金", url: "https://www.pilatus.jp/price/" },
      { label: "ゲレンデ", url: "https://www.pilatus.jp/gelande/" },
      { label: "アクセス", url: "https://www.pilatus.jp/access/" },
      { label: "レンタル", url: "https://www.pilatus.jp/rental/" }
    ]
  });
  add({
    id: "tateshina-tokyu", name: "蓼科東急スキー場", lat: 36.06, lng: 138.29, url: "https://www.tateshina-tokyu.com/ski/",
    season: "2026年12月18日〜2027年3月7日（祝日を除く月〜木曜は休み）", hours: "9:00〜16:00",
    car: "中央道 諏訪ICから約30分",
    priceAdult: 4600, priceAdultNote: "1日券（中学生以上）", priceChild: 3800, priceChildNote: "小学生",
    preschool: "4歳〜未就学児1,700円", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "雪遊び広場（そりレンタル500円）",
    kidsSchool: "あり", kidsSchoolNote: "キッズ 4〜6歳", escalator: "あり",
    rental: "あり", rentalNote: "セット1日 大人5,000円・子供4,500円",
    courses: 3, ratio: [33, 33, 33], ratioNote: "コースの本数から計算",
    sources: [
      { label: "トップ", url: "https://www.tateshina-tokyu.com/ski/" },
      { label: "料金・ゲレンデ", url: "https://www.tateshina-tokyu.com/ski/ski-slope/" },
      { label: "スクール", url: "https://www.tateshina-tokyu.com/ski/school/" },
      { label: "アクセス", url: "https://www.tateshina-tokyu.com/ski/access/" }
    ]
  });
  add({
    id: "fujimi-kogen", name: "富士見高原スキー場", lat: 35.93, lng: 138.3, url: "https://fujimikogen-ski.jp/",
    season: "2026年12月19日〜（予定）", hours: "土日祝9:00〜16:20、平日9:00〜15:50",
    car: "中央道 小淵沢ICから約8分",
    priceAdult: 5000, priceAdultNote: "1日券。親子ペア7,500円", priceChild: 3400, priceChildNote: "3歳〜小学生",
    preschool: "3歳未満は無料", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "COFUJI FAMILY VILLAGE 1,800円（2歳以下無料）",
    kidsSchool: "あり", kidsSchoolNote: "キンダー 4〜6歳",
    nursing: "あり", nursingNote: "ほっとルーム",
    rental: "あり", rentalNote: "スキーセット1日 大人4,800円・子供3,300円", onsen: "なし",
    sources: [
      { label: "トップ", url: "https://fujimikogen-ski.jp/" },
      { label: "料金", url: "https://fujimikogen-ski.jp/guide/charge.html" },
      { label: "キッズ", url: "https://fujimikogen-ski.jp/kidsland.html" },
      { label: "子ども連れの方へ", url: "https://fujimikogen-ski.jp/guide/safetychildren.html" },
      { label: "アクセス", url: "https://fujimikogen-ski.jp/access.html" }
    ]
  });

  // ---- 松本・木曽・南信 ----
  add({
    id: "norikura", name: "Mt.乗鞍スノーリゾート", lat: 36.12, lng: 137.63, url: "https://www.brnorikura.jp/",
    season: "2026年12月12日〜（予定）", hours: "8:45〜16:30（リフトにより異なる）",
    car: "長野道 松本ICから60分", train: "松本エリア4か所から無料シャトル（要予約）", freeShuttle: true,
    priceAdult: 6200, priceAdultNote: "ピーク日。日によって3,700〜6,200円", priceChild: 0, priceChildNote: "18歳以下は無料",
    preschool: "無料（18歳以下無料）", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "のりくランド（無料・そり無料貸出）", escalator: "なし",
    rental: "あり", rentalNote: "スキーセット1日 大人5,400円・中学生以下4,600円",
    onsen: "なし", onsenNote: "車で3分に湯けむり館",
    courses: 16, ratio: [38, 38, 25], ratioNote: "コース一覧の本数から計算",
    sources: [
      { label: "料金", url: "https://www.brnorikura.jp/price/" },
      { label: "アクセス", url: "https://www.brnorikura.jp/access/" },
      { label: "コース", url: "https://www.brnorikura.jp/course/" },
      { label: "キッズ", url: "https://www.brnorikura.jp/kids/" },
      { label: "レンタル", url: "https://www.brnorikura.jp/rental/" }
    ]
  });
  add({
    id: "asahi-prime", name: "あさひプライムスキー場", lat: 36.17, lng: 137.93, url: "https://asahivalley.jp/",
    season: "2026年12月19日〜（予定）",
    priceAdult: 4600, priceAdultNote: "1日券（掲載に年度表記なし）", priceChild: 3100, priceChildNote: "3歳〜小学生",
    preschool: "0〜2歳は無料", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "700円", kidsSchool: "あり", kidsSchoolNote: "4歳から",
    rental: "あり", rentalNote: "3点セット1日 大人4,100円・子ども3,600円",
    sources: [
      { label: "トップ（料金・スクール）", url: "https://asahivalley.jp/" },
      { label: "オープン予定", url: "https://asahivalley.jp/winter/info/1138/" }
    ]
  });
  add({
    id: "hijiri", name: "聖高原スキー場", lat: 36.46, lng: 138.04, url: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko66.html",
    season: "12月下旬〜3月中旬（掲載は前シーズン情報の可能性）", hours: "8:40〜16:30",
    priceAdult: 3000, priceAdultNote: "休日。平日2,000円", priceChild: 2000, priceChildNote: "中学生以下",
    kidsPark: "あり", kidsParkNote: "無料のそりコース", kidsSchool: "あり", rental: "あり",
    courses: 3, ratio: [33, 33, 33], ratioNote: "コースの本数から計算",
    sources: [ { label: "麻績村 観光案内（聖高原スキー場）", url: "https://www.vill.omi.nagano.jp/kanko/guide/enjoy/kanko66.html" } ]
  });
  add({
    id: "ontake", name: "御嶽スキー場", lat: 35.86, lng: 137.53, url: "https://ontakeskijo.com/",
    season: "2026年12月12日〜2027年4月4日（予定）", hours: "8:30〜16:00",
    car: "中央道 中津川ICから国道19号経由", train: "JR木曽福島駅から送迎バス（電話予約）",
    priceAdult: 5500, priceAdultNote: "1日券。毎週火曜は3,900円", priceChild: 1500, priceChildNote: "小・中学生",
    preschool: "無料", preschoolFree: true, kidsSchool: "あり", kidsSchoolNote: "キッズレッスン 5〜6歳",
    rental: "あり", rentalNote: "セット1日 大人5,000円・小人3,500円",
    onsen: "あり", onsenNote: "三笠の湯（大人600円）",
    courses: 16, ratio: [38, 38, 25], ratioNote: "ゲレンデ状況の本数から計算",
    sources: [
      { label: "営業期間・料金", url: "https://ontakeskijo.com/season-pricing/" },
      { label: "アクセス", url: "https://ontakeskijo.com/access/" },
      { label: "トップ", url: "https://ontakeskijo.com/" }
    ]
  });
  add({
    id: "kisofukushima", name: "木曽福島スキー場", lat: 35.88, lng: 137.63, url: "https://kisofukushima-ski.com/",
    season: "2026年12月19日〜2027年3月22日", hours: "8:30〜16:30（リフトにより異なる）",
    train: "JR木曽福島駅から無料シャトル（行きのみ・要予約）", freeShuttle: true,
    priceAdult: 5500, priceAdultNote: "1日券。水曜は4,000円", priceChild: 2800, priceChildNote: "小中学生",
    preschool: "無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "ウインキーパーク（小学生以上500円）", kidsSchool: "あり", kidsSchoolNote: "未就学児のキッズレッスンあり",
    escalator: "あり", nursing: "あり", nursingNote: "ウインキーパーク内キッズルーム", courses: 8,
    sources: [
      { label: "営業・料金", url: "https://kisofukushima-ski.com/service/" },
      { label: "キッズ", url: "https://kisofukushima-ski.com/service/kids/" },
      { label: "エリアマップ", url: "https://kisofukushima-ski.com/area-map/" },
      { label: "アクセス", url: "https://kisofukushima-ski.com/access/" }
    ]
  });
  add({
    id: "yabuhara", name: "やぶはら高原スキー場", lat: 35.98, lng: 137.8, url: "https://www.yabuhara-kogen.jp/",
    season: "2026年12月19日〜2027年3月28日（予定）", hours: "8:30〜16:30",
    car: "国道19号から約10分", train: "JR薮原駅から100円バス", freeShuttle: false,
    priceAdult: 5600, priceAdultNote: "1日券。水曜は3,600円", priceChild: 2800, priceChildNote: "小中学生",
    preschool: "3歳以下は無料。未就学児1,000円", preschoolFree: false,
    kidsPark: "あり", kidsParkNote: "丸山ゲレンデ（そり可）", kidsSchool: "あり", kidsSchoolNote: "4歳から",
    rental: "あり", rentalNote: "スキーセット1日 大人4,000円・小人3,000円",
    courses: 15, ratio: [20, 33, 47], ratioNote: "ゲレンデガイドの本数から計算",
    sources: [
      { label: "料金・営業", url: "https://www.yabuhara-kogen.jp/charge/" },
      { label: "アクセス", url: "https://www.yabuhara-kogen.jp/access/" },
      { label: "スクール", url: "https://www.yabuhara-kogen.jp/school/" },
      { label: "ゲレンデガイド", url: "https://www.yabuhara-kogen.jp/slope-guide/" }
    ]
  });
  add({
    id: "inaski", name: "中央道伊那スキーリゾート", lat: 35.8, lng: 137.88, url: "https://inaski.com/",
    season: "2026年12月19日〜2027年3月22日（予定）", hours: "土日祝8:30〜17:00、平日9:00〜16:00。ナイターあり",
    car: "中央道 小黒川スマートICから8分",
    priceAdult: 5100, priceAdultNote: "1日券（窓口）。オンライン4,900円", priceChild: 3000,
    kidsPark: "あり", kidsParkNote: "キッズスノーパーク・屋内のHaHaHa（2歳以下無料）", rental: "あり",
    sources: [
      { label: "料金", url: "https://inaski.com/price" },
      { label: "営業案内", url: "https://inaski.com/parkinfo" },
      { label: "キッズパーク", url: "https://inaski.com/kidspark" },
      { label: "アクセス", url: "https://inaski.com/access" }
    ]
  });
  add({
    id: "komagane", name: "駒ヶ根高原スキー場", lat: 35.73, lng: 137.88, url: "https://komaganeski.com/",
    season: "2026年12月25日〜2027年3月7日", hours: "8:30〜16:00",
    car: "中央道 駒ヶ根ICから約2km。駐車場無料",
    priceAdult: 4400, priceAdultNote: "1日券", priceChild: 2500, priceChildNote: "小学生以下",
    kidsPark: "あり", kidsParkNote: "わくわくランド1,000円", kidsSchool: "あり",
    escalator: "あり", escalatorNote: "楽ちんベルト50m",
    rental: "あり", rentalNote: "スキーセット1日 大人4,600円・こども3,700円",
    onsen: "なし", onsenNote: "車で2分に日帰り温泉", courses: 2,
    sources: [
      { label: "トップ", url: "https://komaganeski.com/" },
      { label: "料金", url: "https://komaganeski.com/price/" },
      { label: "施設", url: "https://komaganeski.com/facility/" }
    ]
  });
  add({
    id: "jibuzaka", name: "治部坂高原スキー場", lat: 35.3, lng: 137.7, url: "https://www.jibuzaka.co.jp/",
    season: "2026年12月18日〜2027年3月25日（予定）", hours: "8:15〜16:30（平日8:30〜）",
    car: "中央道 飯田山本ICから約25分",
    priceAdult: 4700, priceAdultNote: "土日祝。平日4,200円", priceChild: 3800, priceChildNote: "小中学生・土日祝。平日3,300円",
    preschool: "園児以下は無料", preschoolFree: true,
    kidsPark: "あり", kidsParkNote: "500円（3歳以上）", kidsSchool: "あり", kidsSchoolNote: "4歳以上",
    escalator: "あり", escalatorNote: "キッズパークの動く歩道",
    rental: "あり", rentalNote: "スキーセット1日 大人4,600円・子供3,500円",
    sources: [
      { label: "トップ", url: "http://www.jibuzaka.co.jp/" },
      { label: "料金", url: "https://www.jibuzaka.co.jp/price" },
      { label: "キッズパーク", url: "https://www.jibuzaka.co.jp/kids-park" },
      { label: "スクール", url: "https://www.jibuzaka.co.jp/school" },
      { label: "レンタル", url: "https://www.jibuzaka.co.jp/rental" }
    ]
  });
})();
