import { Badge } from "@/components/ui/badge";

const features = [
  {
    badge: "커뮤니티",
    title: "함께하니까 계속됩니다",
    description:
      "같은 시간, 같은 장소에서 함께 운동합니다. 서로의 존재가 가장 강력한 동기부여가 됩니다.",
  },
  {
    badge: "코칭",
    title: "전문 코치가 매 수업 함께합니다",
    description:
      "자세 교정부터 프로그램 설계까지. 방치하지 않습니다. 모든 수업에 코치가 직접 리드합니다.",
  },
  {
    badge: "프로그래밍",
    title: "매일 다른, 검증된 프로그램",
    description:
      "뭘 해야 할지 고민할 필요 없습니다. 과학적으로 설계된 WOD가 매일 준비됩니다.",
  },
  {
    badge: "성장",
    title: "눈에 보이는 변화",
    description:
      "기록이 쌓이고, 실력이 늘어나고, 몸이 바뀝니다. 숫자로 확인되는 성장은 중독됩니다.",
  },
];

export function Differentiation() {
  return (
    <section className="py-24 md:py-32 bg-zinc-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-600 font-bold text-sm tracking-widest uppercase mb-4">
            Difference
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-zinc-900 leading-tight">
            여기는 <span className="text-red-600">혼자</span>가 아닙니다
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl leading-relaxed">
            함께하는 구조가 다릅니다
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group p-8 rounded-2xl bg-white border border-zinc-200 hover:border-red-300 hover:shadow-lg transition-all duration-300"
            >
              <Badge className="mb-5 bg-red-100 text-red-700 border-red-200 hover:bg-red-100 text-sm px-3 py-1">
                {feature.badge}
              </Badge>
              <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-red-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-zinc-600 text-base leading-[1.8]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
