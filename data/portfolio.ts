import type { Lang, RoleKey } from "./translations";

export const DEFAULT_THUMBNAIL = "/swingbyicon.webp";

export const CATEGORIES = [
  "ALL",
  "PRODUCTION",
  "SHOOTING",
  "EDIT",
  "COLOR GRADING",
  "D.I.T",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type WorkCategory = Exclude<Category, "ALL">;

export interface Project {
  id: string;
  titles: Record<Lang, string>;
  roleKey: RoleKey;
  cats: WorkCategory[];
  link?: string;
  thumbnail?: string;
  isPortrait?: boolean;
  comingSoon?: boolean;
}

export function getYoutubeId(url?: string): string | null {
  if (!url) return null;
  const regExp =
    /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]{11}).*/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

export const portfolioData: readonly Project[] = [
  {
    id: "009-civil-complaint-unit",
    titles: {
      KR: "009:민원처리반",
      EN: "009: Civil Complaint Unit",
      JP: "009:苦情処理班",
    },
    roleKey: "role_on_set_edit_color_dit",
    cats: ["EDIT", "COLOR GRADING", "D.I.T"],
    comingSoon: true,
  },
  {
    id: "no-one-knows",
    titles: {
      KR: "아무도 모르는",
      EN: "No One Knows",
      JP: "誰も知らない",
    },
    roleKey: "role_color",
    cats: ["COLOR GRADING"],
    thumbnail: "/no-one-knows.jpg",
    isPortrait: true,
    comingSoon: true,
  },
  {
    id: "real-world-tokyo",
    titles: {
      KR: "리얼월드 도쿄",
      EN: "Real World Tokyo",
      JP: "リアルワールド東京",
    },
    roleKey: "role_shooting_edit",
    cats: ["SHOOTING", "EDIT"],
    link: "https://www.youtube.com/watch?v=Dd-6xObN1zU",
    thumbnail: "https://img.youtube.com/vi/Dd-6xObN1zU/maxresdefault.jpg",
  },
  {
    id: "valorant-shinpai-muyou",
    titles: {
      KR: "발로란트 CM SHINPAI MUYOU",
      EN: "VALORANT CM SHINPAI MUYOU",
      JP: "VALORANT CM 心配無用",
    },
    roleKey: "role_camera_crew",
    cats: ["SHOOTING"],
    link: "https://www.youtube.com/watch?v=NrSUELYnt0s",
    thumbnail: "https://img.youtube.com/vi/NrSUELYnt0s/maxresdefault.jpg",
  },
  {
    id: "2025-fst-teaser",
    titles: {
      KR: "2025 FST 공식 데일리 티저",
      EN: "2025 FST Official Daily Teaser",
      JP: "2025 FST 公式デイリーティーザー",
    },
    roleKey: "role_edit",
    cats: ["EDIT"],
    link: "https://youtu.be/uWRB7jJIdVI",
    thumbnail: "/fst.jpg",
  },
  {
    id: "maybe-happy-ending",
    titles: {
      KR: "어쩌면 해피엔딩",
      EN: "Maybe Happy Ending",
      JP: "たぶんハッピーエンド",
    },
    roleKey: "role_on_set",
    cats: ["EDIT", "COLOR GRADING"],
    thumbnail: "/MFLS_compressed.jpg",
    isPortrait: true,
  },
  {
    id: "toxic-parents",
    titles: {
      KR: "독친",
      EN: "Toxic Parents",
      JP: "毒親",
    },
    roleKey: "role_drone",
    cats: ["SHOOTING"],
    thumbnail: "/Toxic_compressed.jpg",
    isPortrait: true,
  },
  {
    id: "under-your-bed",
    titles: {
      KR: "under your bed",
      EN: "Under Your Bed",
      JP: "under your bed",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    thumbnail: "/UYB.jpeg",
    isPortrait: true,
  },
  {
    id: "you-will-die-in-6-hours",
    titles: {
      KR: "6시간 후 너는 죽는다",
      EN: "You Will Die in 6 Hours",
      JP: "6時間後に君は死ぬ",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    thumbnail: "/6hours.jpeg",
    isPortrait: true,
  },
  {
    id: "the-loop",
    titles: {
      KR: "루프",
      EN: "The Loop",
      JP: "ループ",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    thumbnail: "/Loop.jpeg",
    isPortrait: true,
  },
  {
    id: "the-shrine",
    titles: {
      KR: "신사 : 악귀의 속삭임",
      EN: "The Shrine",
      JP: "神社：悪鬼の囁き",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    thumbnail: "/shrine.jpg",
    isPortrait: true,
  },
  {
    id: "detective-agency",
    titles: {
      KR: "흥신소",
      EN: "Detective Agency",
      JP: "興信所",
    },
    roleKey: "role_complex",
    cats: ["D.I.T", "EDIT", "COLOR GRADING"],
    thumbnail: "/흥신소.jpg",
    isPortrait: true,
  },
  {
    id: "oksusu-ive-cf",
    titles: {
      KR: "옥수수수염차 - IVE CF",
      EN: "Oksusu Suyeom Cha - IVE CF",
      JP: "とうもろこしひげ茶 - IVE CM",
    },
    roleKey: "role_making",
    cats: ["PRODUCTION"],
    link: "https://youtu.be/aulQMA8J5l8",
    thumbnail: "https://img.youtube.com/vi/aulQMA8J5l8/maxresdefault.jpg",
  },
  {
    id: "grilly-making",
    titles: {
      KR: "그릴리 - 정경호 CF (Making)",
      EN: "Grilly - Jung Kyung-ho CF (Making Film)",
      JP: "Grilly - チョン・ギョンホ CM (メイキング)",
    },
    roleKey: "role_making",
    cats: ["PRODUCTION"],
    link: "https://youtu.be/ivg4GFTbTAc",
    thumbnail: "https://img.youtube.com/vi/ivg4GFTbTAc/maxresdefault.jpg",
  },
  {
    id: "grilly-shortform",
    titles: {
      KR: "그릴리 - 정경호 CF (Shortform)",
      EN: "Grilly - Jung Kyung-ho Shortform CF",
      JP: "Grilly - チョン・ギョンホ ショートフォーム CM",
    },
    roleKey: "role_production",
    cats: ["PRODUCTION"],
    link: "https://youtube.com/embed/TNKk8ohUL1I",
    thumbnail: "https://img.youtube.com/vi/TNKk8ohUL1I/maxresdefault.jpg",
  },
  {
    id: "kb-direct-kim-yuna",
    titles: {
      KR: "KB다이렉트자동차보험 - 김연아 CF",
      EN: "KB Direct Car Insurance - Kim Yuna CF",
      JP: "KBダイレクト自動車保険 - キム・ヨナ CM",
    },
    roleKey: "role_production",
    cats: ["PRODUCTION"],
    link: "https://youtube.com/embed/8YOYu1gh1tI",
    thumbnail: "https://img.youtube.com/vi/8YOYu1gh1tI/maxresdefault.jpg",
  },
  {
    id: "pepsi-chae-soobin",
    titles: {
      KR: "펩시 - 채수빈 CF",
      EN: "Pepsi - Chae Soo-bin CF",
      JP: "ペプシ - チェ・スビン CM",
    },
    roleKey: "role_pepsi",
    cats: ["D.I.T", "EDIT"],
    link: "https://www.youtube.com/watch?v=85w6KAXCl9I",
    thumbnail: "https://img.youtube.com/vi/85w6KAXCl9I/maxresdefault.jpg",
  },
  {
    id: "pokemon-card",
    titles: {
      KR: "포켓몬카드 - 김효연, 노혜성",
      EN: "Pokemon Card - Kim Hyo-yeon, Noh Hye-seong",
      JP: "ポケモンカード - キム・ヒョヨン, ノ・ヘソン",
    },
    roleKey: "role_pepsi",
    cats: ["D.I.T", "EDIT"],
    link: "https://www.youtube.com/watch?v=DM4sNZUA-T0",
    thumbnail: "https://img.youtube.com/vi/DM4sNZUA-T0/maxresdefault.jpg",
  },
  {
    id: "heuhike-fashion-film",
    titles: {
      KR: "Heuhike 패션필름",
      EN: "Heuhike Fashion Film",
      JP: "Heuhike ファッションフィルム",
    },
    roleKey: "role_color",
    cats: ["COLOR GRADING"],
    link: "https://www.youtube.com/watch?v=GrDRMbdkFfw",
    thumbnail: "https://img.youtube.com/vi/GrDRMbdkFfw/maxresdefault.jpg",
  },
  {
    id: "gibbscam-yoonjin",
    titles: {
      KR: "깁스캠 - (주)윤진 홍보영상",
      EN: "GibbsCAM - Yoonjin Promo",
      JP: "GibbsCAM - ユンジン 広報映像",
    },
    roleKey: "role_edit_color",
    cats: ["EDIT", "COLOR GRADING"],
    link: "https://youtu.be/EmZE-zBupZY",
    thumbnail: "https://img.youtube.com/vi/EmZE-zBupZY/maxresdefault.jpg",
  },
  {
    id: "cineq-mullae",
    titles: {
      KR: "씨네큐 - 문래창작촌 홍보영상",
      EN: "CineQ - Mullae Art Village CF",
      JP: "CineQ - 文来創作村 CM",
    },
    roleKey: "role_production",
    cats: ["PRODUCTION"],
    link: "https://youtu.be/cMssFFhas4E",
    thumbnail: "https://img.youtube.com/vi/cMssFFhas4E/maxresdefault.jpg",
  },
  {
    id: "shortform-camouflage",
    titles: {
      KR: "숏폼드라마 - 카모플라쥬",
      EN: "Short-form Drama: Camouflage",
      JP: "ショートフォームドラマ - カモフラージュ",
    },
    roleKey: "role_shooting_color",
    cats: ["SHOOTING", "COLOR GRADING"],
    thumbnail: "/카모플라쥬.webp",
    isPortrait: true,
  },
  {
    id: "shortform-keep-deluding-me",
    titles: {
      KR: "숏폼드라마 - 계속 나를 망상해줘요",
      EN: "Short-form Drama: Keep Deluding Me",
      JP: "ショートフォームドラマ - 私を妄想し続けて",
    },
    roleKey: "role_color",
    cats: ["COLOR GRADING"],
    thumbnail: "/망상1.webp",
    isPortrait: true,
  },
  {
    id: "shortform-divorced-princess",
    titles: {
      KR: "숏폼드라마 - 이혼당한 공주님의 달콤한 재혼",
      EN: "Short-form Drama: The Divorced Princess's Sweet Remarriage",
      JP: "ショートフォームドラマ - 捨てられたお嬢様のスイートな彼",
    },
    roleKey: "role_shooting",
    cats: ["SHOOTING"],
    link: "https://www.youtube.com/watch?v=UaGy-L3Ts6Q",
    thumbnail: "https://img.youtube.com/vi/UaGy-L3Ts6Q/maxresdefault.jpg",
  },
  {
    id: "kbsn-real-green-lunchbox",
    titles: {
      KR: "KBSN - 리얼그린도시락패밀리",
      EN: "KBSN - Real Green Lunchbox Family",
      JP: "KBSN - リアルグリーンお弁当ファミリー",
    },
    roleKey: "role_total_edit",
    cats: ["EDIT"],
    thumbnail: "/도시락_compressed.jpg",
  },
  {
    id: "tiktok-irene-goods",
    titles: {
      KR: "TikTok - Irene 굿즈행사 스케치영상",
      EN: "TikTok - Irene Goods Event Sketch",
      JP: "TikTok - Irene グッズイベント スケッチ映像",
    },
    roleKey: "role_production",
    cats: ["PRODUCTION"],
    link: "https://youtu.be/dYPIjBO7W6w",
    thumbnail: "/틱톡.jpg",
  },
  {
    id: "mv-the-bowls-mr-love",
    titles: {
      KR: "[MV] The Bowls - Mr.Love",
      EN: "[MV] The Bowls - Mr.Love",
      JP: "[MV] The Bowls - Mr.Love",
    },
    roleKey: "role_assistant_director",
    cats: ["PRODUCTION"],
    link: "https://www.youtube.com/watch?v=fCF-7ZW7KNQ",
    thumbnail: "https://img.youtube.com/vi/fCF-7ZW7KNQ/maxresdefault.jpg",
  },
  {
    id: "mv-max-old-fashion",
    titles: {
      KR: "[MV] MAX - Old Fashion (Feat. Young ill)",
      EN: "[MV] MAX - Old Fashion (Feat. Young ill)",
      JP: "[MV] MAX - Old Fashion (Feat. Young ill)",
    },
    roleKey: "role_color",
    cats: ["COLOR GRADING"],
    link: "https://www.youtube.com/watch?v=kwIS8Q0MHyk",
    thumbnail: "https://img.youtube.com/vi/kwIS8Q0MHyk/maxresdefault.jpg",
  },
  {
    id: "hyundai-elevator-chungju",
    titles: {
      KR: "현대엘리베이터 - 충주시",
      EN: "Hyundai Elevator - Chungju City",
      JP: "現代エレベーター - 忠州市",
    },
    roleKey: "role_shooting",
    cats: ["SHOOTING"],
    link: "https://www.youtube.com/watch?v=Yj7hYwzyKP8",
    thumbnail: "/충주맨.jpg",
  },
  {
    id: "hyundai-elevator-smart-campus",
    titles: {
      KR: "현대엘리베이터 | 충주 스마트캠퍼스 - 디지털 투어",
      EN: "Hyundai Elevator Chungju Smart Campus - Digital Tour",
      JP: "現代エレベーター | 忠州スマートキャンパス - デジタルツアー",
    },
    roleKey: "role_shooting",
    cats: ["SHOOTING"],
    link: "https://www.youtube.com/watch?v=rbV8okPYLO4",
    thumbnail: "https://img.youtube.com/vi/rbV8okPYLO4/maxresdefault.jpg",
  },
  {
    id: "its-samgyeopsal",
    titles: {
      KR: "삼겹살입니다만",
      EN: "It's Samgyeopsal",
      JP: "サムギョプサルですが",
    },
    roleKey: "role_rough_cut",
    cats: ["EDIT"],
    thumbnail: "/삼겹살.jpg",
  },
  {
    id: "guardian-angels-korea",
    titles: {
      KR: "가디언엔젤스코리아 스케치영상",
      EN: "Guardian Angels Korea Sketch Video",
      JP: "ガーディアンエンジェルス・コリア スケッチ映像",
    },
    roleKey: "role_production",
    cats: ["PRODUCTION"],
    link: "https://youtu.be/msDcJcXktjQ",
    thumbnail: "https://img.youtube.com/vi/msDcJcXktjQ/maxresdefault.jpg",
  },
  {
    id: "kinder-foret-genie",
    titles: {
      KR: "킨더포레지니 영어유치원 홍보영상",
      EN: "Kinder Foret Genie English Kindergarten Promo",
      JP: "キンダーフォレジニ 英語幼稚園 広報映像",
    },
    roleKey: "role_production",
    cats: ["PRODUCTION"],
    link: "https://youtu.be/jn_m8G7yQnA",
    thumbnail: "https://img.youtube.com/vi/jn_m8G7yQnA/maxresdefault.jpg",
  },
  {
    id: "niziu-dear-mv",
    titles: {
      KR: "NiziU - 'Dear...' 뮤직비디오",
      EN: "NiziU - 'Dear...' Music Video",
      JP: "NiziU - 'Dear...' ミュージックビデオ",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    link: "https://www.youtube.com/watch?v=59dVIJn0q78",
    thumbnail: "https://img.youtube.com/vi/59dVIJn0q78/maxresdefault.jpg",
  },
  {
    id: "nerd-rhapsody",
    titles: {
      KR: "너드랩소디",
      EN: "Nerd Rhapsody",
      JP: "ナードラプソディ",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    comingSoon: true,
  },
  {
    id: "the-haunted-house",
    titles: {
      KR: "유령의집",
      EN: "The Haunted House",
      JP: "ゴーストハウス",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    comingSoon: true,
  },
  {
    id: "i-hear-you",
    titles: {
      KR: "I HEAR YOU",
      EN: "I Hear You",
      JP: "I HEAR YOU",
    },
    roleKey: "role_dit",
    cats: ["D.I.T"],
    comingSoon: true,
  },
];
