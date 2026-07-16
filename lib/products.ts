import { Product } from "./types";

export const products: Product[] = [
  {
    slug: "lumen-necklace",
    name: "루멘 네크리스",
    englishName: "Lumen Necklace",
    category: "necklace",
    price: 328000,
    material: "18K 옐로우 골드, 다이아몬드 0.03ct",
    description: "빛 한 줄기를 목선에 얹은 듯한 미니멀 펜던트 목걸이.",
    detail:
      "얇은 체인과 작은 다이아몬드 하나로 완성한 데일리 목걸이입니다. 어떤 룩에도 은은하게 스며들도록 두께와 광택을 세심하게 조정했습니다.",
    tone: ["#e6d7b8", "#b8935f"],
    isNew: true,
    isSignature: true,
    options: [
      { name: "체인 길이", choices: ["40cm", "45cm"] },
      { name: "골드 컬러", choices: ["옐로우 골드", "화이트 골드", "로즈 골드"] },
    ],
  },
  {
    slug: "veil-necklace",
    name: "베일 네크리스",
    englishName: "Veil Necklace",
    category: "necklace",
    price: 412000,
    material: "18K 화이트 골드, 진주",
    description: "겹겹이 겹치는 레이어드 실루엣의 진주 목걸이.",
    detail:
      "두 개의 체인이 서로 다른 길이로 떨어지며 목선에 자연스러운 그림자를 만듭니다. 담수 진주를 사용해 은은한 광택을 더했습니다.",
    tone: ["#f2eee2", "#cfc6ab"],
  },
  {
    slug: "aria-ring",
    name: "아리아 반지",
    englishName: "Aria Ring",
    category: "ring",
    price: 256000,
    material: "18K 로즈 골드",
    description: "손가락 마디를 따라 곡선을 그리는 웨이브 반지.",
    detail:
      "물결치는 라인이 손을 움직일 때마다 다른 각도로 빛을 반사합니다. 단독 착용은 물론 레이어링에도 잘 어울립니다.",
    tone: ["#e9c9c2", "#c98f7b"],
    isNew: true,
    options: [{ name: "반지 사이즈", choices: ["9호", "10호", "11호", "12호", "13호"] }],
  },
  {
    slug: "halo-ring",
    name: "헤일로 반지",
    englishName: "Halo Ring",
    category: "ring",
    price: 498000,
    material: "18K 화이트 골드, 다이아몬드 0.15ct",
    description: "중앙 스톤을 감싸는 클래식 헤일로 세팅.",
    detail:
      "중심 다이아몬드를 작은 스톤들이 둘러싸 존재감을 배가시키는 시그니처 세팅입니다. 약혼, 프러포즈 링으로 사랑받는 디자인입니다.",
    tone: ["#f5f2ea", "#d8d0bd"],
    isSignature: true,
  },
  {
    slug: "drift-earring",
    name: "드리프트 이어링",
    englishName: "Drift Earring",
    category: "earring",
    price: 189000,
    material: "18K 옐로우 골드",
    description: "귓불 아래로 부드럽게 흔들리는 드롭 이어링.",
    detail:
      "가벼운 무게감으로 오래 착용해도 편안합니다. 걸을 때마다 은은하게 흔들리며 빛을 머금습니다.",
    tone: ["#ecdcb8", "#ad8a4e"],
  },
  {
    slug: "spark-earring",
    name: "스파크 이어링",
    englishName: "Spark Earring",
    category: "earring",
    price: 158000,
    material: "18K 화이트 골드, 큐빅 지르코니아",
    description: "작은 스터드에 담은 선명한 반짝임.",
    detail:
      "귓볼에 밀착되는 스터드 타입으로 데일리 착용에 최적화했습니다. 오피스룩부터 이브닝룩까지 두루 어울립니다.",
    tone: ["#eef0ee", "#c7cbc4"],
    isNew: true,
  },
  {
    slug: "orbit-bracelet",
    name: "오르빗 팔찌",
    englishName: "Orbit Bracelet",
    category: "bracelet",
    price: 298000,
    material: "18K 로즈 골드",
    description: "손목을 감싸는 얇고 유연한 체인 팔찌.",
    detail:
      "부드럽게 손목에 감기는 슬림 체인으로, 여러 겹 레이어드했을 때 가장 아름답습니다.",
    tone: ["#e8cfc6", "#b9836c"],
  },
  {
    slug: "linear-bracelet",
    name: "리니어 팔찌",
    englishName: "Linear Bracelet",
    category: "bracelet",
    price: 342000,
    material: "18K 화이트 골드, 다이아몬드 0.08ct",
    description: "일직선으로 배열한 스톤이 만드는 라인.",
    detail:
      "손목 안쪽까지 이어지는 다이아몬드 라인이 팔을 움직일 때마다 부드러운 궤적을 남깁니다.",
    tone: ["#f0efe9", "#cfcabb"],
    isSignature: true,
  },
  {
    slug: "vow-band-set",
    name: "보우 웨딩밴드 세트",
    englishName: "Vow Band Set",
    category: "wedding",
    price: 890000,
    material: "18K 옐로우 골드 · 화이트 골드 (2ea 세트)",
    description: "두 사람을 위한 심플하고 균형 잡힌 웨딩밴드.",
    detail:
      "서로 다른 넓이로 제작되어 각자의 손에 맞춘 균형감을 줍니다. 각인 서비스를 통해 완성도를 더할 수 있습니다.",
    tone: ["#f1e6cd", "#cba86e"],
    isSignature: true,
  },
  {
    slug: "promise-ring",
    name: "프로미스 링",
    englishName: "Promise Ring",
    category: "wedding",
    price: 312000,
    material: "18K 화이트 골드, 다이아몬드 0.05ct",
    description: "프러포즈를 위한 섬세한 솔리테어 링.",
    detail:
      "작지만 또렷한 스톤 하나로 마음을 전하는 프러포즈 링입니다. 사이즈 조절 서비스가 함께 제공됩니다.",
    tone: ["#f3eee1", "#d6cba8"],
    isNew: true,
  },
  {
    slug: "signet-ring-men",
    name: "시그넷 링",
    englishName: "Signet Ring",
    category: "men",
    price: 372000,
    material: "18K 옐로우 골드",
    description: "묵직한 볼륨감의 남성용 시그넷 반지.",
    detail:
      "넓은 면적의 톱 디자인에 이니셜 각인이 가능해 개인화된 스타일을 완성할 수 있습니다.",
    tone: ["#d8c9a4", "#96793f"],
  },
  {
    slug: "bar-bracelet-men",
    name: "바 브레이슬릿",
    englishName: "Bar Bracelet",
    category: "men",
    price: 268000,
    material: "925 실버, 18K 골드 플레이팅",
    description: "직선의 바 디테일이 포인트인 남성 팔찌.",
    detail:
      "두꺼운 체인과 절제된 바 장식의 조합으로 캐주얼과 포멀 룩 모두에 어울립니다.",
    tone: ["#dcdad3", "#8f8c80"],
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getProductsByCategory = (category: string) =>
  products.filter((p) => p.category === category);

export const newProducts = products.filter((p) => p.isNew);
export const signatureProducts = products.filter((p) => p.isSignature);

export const formatPrice = (price: number) => `${price.toLocaleString("ko-KR")}원`;
