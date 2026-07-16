import JewelSwatch from "@/components/JewelSwatch";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const values = [
  {
    title: "정제된 디자인",
    body: "불필요한 장식을 덜어내고 라인과 비율에 집중해 시간이 지나도 질리지 않는 디자인을 추구합니다.",
  },
  {
    title: "믿을 수 있는 소재",
    body: "18K 골드와 엄선된 스톤만을 사용하며, 모든 제품은 국내 자체 공방에서 한 점씩 제작됩니다.",
  },
  {
    title: "일상 속의 스페셜",
    body: "특별한 날이 아니어도 매일 착용할 수 있는 무게감과 편안함을 최우선으로 고려합니다.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <JewelSwatch tone={["#e6dcc8", "#a97c50"]} className="absolute inset-0" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <span className="text-white/80 text-[11px] tracking-[0.3em] uppercase mb-5">
            Our Story
          </span>
          <h1 className="font-serif text-white text-4xl md:text-5xl max-w-xl leading-tight">
            오브샬롯이 만드는
            <br />
            조용한 반짝임
          </h1>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="text-[#5a5346] leading-loose text-[15px] md:text-base">
            오브샬롯(OF CHARLOTTE)은 한 사람의 이름, &lsquo;샬롯(Charlotte)&rsquo;에서 출발한 브랜드입니다.
            거창한 장식 대신, 착용한 사람의 존재감을 은은하게 드러내는 주얼리를 만듭니다.
            모든 제품은 서울의 자체 공방에서 소량으로 제작되며, 각 라인은 소재와 비율에 대한
            긴 논의를 거쳐 완성됩니다.
          </p>
        </Reveal>
      </section>

      <section className="px-6 md:px-10 pb-24 md:pb-32">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} className="text-center md:text-left">
              <span className="font-serif text-3xl text-[#c9a66b]">0{i + 1}</span>
              <h3 className="font-serif text-xl text-[#1a1a1a] mt-4 mb-3">{v.title}</h3>
              <p className="text-sm text-[#6b6455] leading-relaxed">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#14120f] py-24 md:py-32 px-6">
        <Reveal className="max-w-2xl mx-auto text-center">
          <SectionHeading
            dark
            eyebrow="Craftsmanship"
            title="한 점씩, 손끝에서 완성됩니다"
            description="오브샬롯의 모든 주얼리는 주문 제작 방식으로 진행되어 재고 부담 없이 최상의 품질을 유지합니다. 사이즈 조절과 각인 서비스를 통해 나만의 주얼리로 완성해보세요."
          />
        </Reveal>
      </section>
    </div>
  );
}
