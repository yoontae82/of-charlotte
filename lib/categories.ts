import { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "necklace",
    name: "목걸이",
    englishName: "Necklaces",
    description: "쇄골선을 따라 흐르는 섬세한 라인의 목걸이 컬렉션",
    tone: ["#d9c7a3", "#b8935f"],
  },
  {
    slug: "ring",
    name: "반지",
    englishName: "Rings",
    description: "손끝의 디테일을 완성하는 시그니처 반지",
    tone: ["#e6dcc8", "#c9a66b"],
  },
  {
    slug: "earring",
    name: "귀걸이",
    englishName: "Earrings",
    description: "얼굴선을 밝히는 미니멀한 이어웨어",
    tone: ["#ead9c2", "#a97c50"],
  },
  {
    slug: "bracelet",
    name: "팔찌",
    englishName: "Bracelets",
    description: "손목 위에 남기는 절제된 반짝임",
    tone: ["#dfd0b0", "#bd9862"],
  },
  {
    slug: "wedding",
    name: "웨딩 · 커플",
    englishName: "Wedding & Couple",
    description: "두 사람의 시간을 담은 예물 라인",
    tone: ["#f0e6d2", "#cbb07e"],
  },
  {
    slug: "men",
    name: "남성 주얼리",
    englishName: "Men's",
    description: "절제된 볼륨감의 남성 컬렉션",
    tone: ["#c7bca8", "#8a7a5c"],
  },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
