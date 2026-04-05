import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const solutions = [
  {
    value: "coach",
    label: "전문 코치",
    title: "자격을 갖춘 전문 코치진",
    description:
      "CrossFit Level 2 이상의 자격을 보유한 코치가 모든 수업을 리드합니다. 개인별 수준에 맞춘 스케일링으로 초보자도 안전하게 시작할 수 있습니다.",
    stats: [
      { label: "평균 코칭 경력", value: "8년+" },
      { label: "자격 보유", value: "CF-L2" },
      { label: "수업당 인원", value: "12명" },
    ],
  },
  {
    value: "community",
    label: "커뮤니티",
    title: "서로를 끌어주는 커뮤니티",
    description:
      "클래스 기반 운동으로 자연스럽게 동료가 생깁니다. 혼자였다면 포기했을 순간, 옆 사람이 끝까지 밀어줍니다. 운동 후 커피 한잔까지, 라이프스타일이 바뀝니다.",
    stats: [
      { label: "월 평균 출석률", value: "87%" },
      { label: "커뮤니티 이벤트", value: "월 2회" },
      { label: "평균 유지 기간", value: "14개월" },
    ],
  },
  {
    value: "program",
    label: "프로그램",
    title: "매일 새로운, 검증된 프로그램",
    description:
      "뭘 해야 할지 고민하지 마세요. 역도, 체조, 유산소를 과학적으로 배합한 WOD(Workout of the Day)가 매일 준비됩니다. 지루할 틈이 없습니다.",
    stats: [
      { label: "주간 프로그램", value: "6일" },
      { label: "운동 종류", value: "300+" },
      { label: "레벨 구분", value: "3단계" },
    ],
  },
];

export function Solution() {
  return (
    <section id="solution" className="py-24 md:py-32 bg-zinc-900 text-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-400 font-bold text-sm tracking-widest uppercase mb-4">
            System
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            계속하게 만드는 <span className="text-red-400">시스템</span>
          </h2>
          <p className="text-zinc-300 text-lg md:text-xl leading-relaxed">
            코치 + 커뮤니티 + 프로그램, 3가지가 만드는 차이
          </p>
        </div>

        <Tabs defaultValue="coach" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-zinc-800 mb-8 h-14 rounded-xl p-1">
            {solutions.map((s) => (
              <TabsTrigger
                key={s.value}
                value={s.value}
                className="text-base font-bold text-zinc-400 rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all"
              >
                {s.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {solutions.map((s) => (
            <TabsContent key={s.value} value={s.value}>
              <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-8 md:p-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  {s.title}
                </h3>
                <p className="text-zinc-300 text-lg leading-[1.8] mb-8">
                  {s.description}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {s.stats.map((stat, j) => (
                    <div
                      key={j}
                      className="text-center p-5 bg-zinc-900 rounded-xl border border-zinc-700"
                    >
                      <div className="text-2xl md:text-3xl font-black text-red-400">
                        {stat.value}
                      </div>
                      <div className="text-sm text-zinc-400 mt-2 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
