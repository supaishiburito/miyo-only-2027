type SaleStatus = "preparing" | "selling" | "soldout" | "ended";

interface Sale {
  enabled: boolean;
  status: SaleStatus;
  price: number | null;
}

interface EventConfig {
  name: string;
  shortName: string;
  subtitle: string;
  homeTitle: string;
  homeSubtitle: string;
  description: string;
  date: string | null;
  dateEstimate: string;
  hours: string | null;
  organizer: string | null;
  venue: {
    name: string | null;
    address: string | null;
    station: string | null;
    directions: string | null;
    entrance: string | null;
    mapUrl: string | null;
    mapEmbedUrl?: string | null;
  };
  contact: {
    email: string | null;
    formUrl: string | null;
    xUrl: string | null;
  };
  images: {
    main: string;
    mainSize?: { width: number; height: number };
    logo: string;
    alt: string;
    credit: string | null;
  };
  ticket: {
    presale: Sale & {
      url: string | null;
      startDate: string | null;
      endDate: string | null;
    };
    onsite: Sale & { paymentMethods: string[] };
    qrInstructions: string | null;
    reentry: string | null;
    refund: string | null;
    rules: string | null;
  };
  circle: {
    status: "preparing" | "open" | "closed";
    url: string | null;
    startDate: string | null;
    deadline: string | null;
    spaces: number | null;
    fee: number | null;
    eligibility: string | null;
    cut: string | null;
    works: string | null;
    adultWorks: string | null;
    cancellation: string | null;
    reviewAndPayment: string | null;
  };
  afterParty: {
    fee: number | null;
    date: string | null;
    venue: string | null;
    application: string | null;
  };
  schedule: { time: string; label: string }[];
  privacy: string | null;
}

export const event: EventConfig = {
  name: "Miyo Only 2027",
  shortName: "Miyo Only",
  subtitle: "桜井ミヨ オンリーイベント",
  homeTitle: "キミと綴るプロット",
  homeSubtitle: "A Plot Penned With You",
  description:
    "『ブルーアーカイブ』の桜井ミヨをテーマにした非公式の同人誌即売会。2027年8月28日に開催します。アフターパーティーも予定しています。",
  date: "2027年8月28日",
  dateEstimate: "2027年8月28日開催予定",
  hours:
    "前半 11:00〜13:30（成人向け頒布OK）/ 後半 15:00〜17:30（成人向け頒布NG）",
  organizer: "桜井ミヨオンリー同人誌即売会準備会",
  venue: {
    name: "イベントスペースリドル",
    address: "〒144-0035 東京都大田区南蒲田2丁目12-5 エクステンドベーター B1F",
    station: null,
    directions: null,
    entrance: null,
    mapUrl: null,
    mapEmbedUrl:
      "https://www.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%A4%A7%E7%94%B0%E5%8C%BA%E5%8D%97%E8%92%B2%E7%94%B02%E4%B8%81%E7%9B%AE12-5&output=embed",
  },
  contact: {
    email: "miyo34only@gmail.com",
    formUrl: null,
    xUrl: "https://x.com/miyo_only",
  },
  images: {
    main: "/images/main-visual.webp",
    mainSize: { width: 1050, height: 1485 },
    logo: "/images/event-logo.svg",
    alt: "桜井ミヨ",
    credit: "イラスト：@supaishiburito",
  },
  ticket: {
    presale: {
      enabled: false,
      status: "preparing",
      price: null,
      url: null,
      startDate: null,
      endDate: null,
    },
    onsite: {
      enabled: true,
      status: "preparing",
      price: 1000,
      paymentMethods: [],
    },
    qrInstructions: null,
    reentry: null,
    refund: null,
    rules: null,
  },
  circle: {
    status: "preparing",
    url: null,
    startDate: "2027年1月11日",
    deadline: "2027年5月23日",
    spaces: 20,
    fee: 4500,
    eligibility: null,
    cut: null,
    works: null,
    adultWorks:
      "前半（11:00〜13:30）のみ頒布できます。後半（15:00〜17:30）は成人向け作品の頒布はできません。",
    cancellation: null,
    reviewAndPayment: null,
  },
  afterParty: {
    fee: 500,
    date: null,
    venue: null,
    application: null,
  },
  schedule: [],
  privacy: null,
};

export const tba = "詳細は後日公開予定です。";
export const disclaimer =
  "本イベントは有志による非公式のファン企画です。ゲーム公式および関係各社とは一切関係ありません。";
