import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "김민수",
    role: "6개월 회원",
    initials: "민",
    text: "헬스장 3번 포기했었는데, 여기는 빠지면 사람들이 물어봐요. \"오늘 왜 안 왔어?\" 이 한 마디가 지금까지 오게 만들었습니다.",
  },
  {
    name: "박서연",
    role: "1년 회원",
    initials: "서",
    text: "처음엔 크로스핏이 무서웠어요. 근데 코치님이 모든 동작을 제 수준에 맞춰주시더라고요. 지금은 턱걸이 10개 합니다.",
  },
  {
    name: "이정환",
    role: "2년 회원",
    initials: "정",
    text: "다이어트 목적으로 왔다가 인생이 바뀌었습니다. 체중 15kg 감량은 덤이고, 여기서 만난 사람들이 진짜 재산입니다.",
  },
];

const stats = [
  { value: "12년", label: "현장 운영 경력" },
  { value: "1,200+", label: "누적 회원 수" },
  { value: "83%", label: "재등록률" },
  { value: "4.9", label: "평점 (5점 만점)" },
];

export function Authority() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-600 font-bold text-sm tracking-widest uppercase mb-4">
            Proven Results
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-zinc-900 leading-tight">
            <span className="text-red-600">12년</span> 현장에서 만든 시스템
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl leading-relaxed">
            검증된 결과가 말해줍니다
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="text-center p-6 bg-zinc-50 rounded-2xl border border-zinc-200"
            >
              <div className="text-3xl md:text-4xl font-black text-red-600 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-zinc-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-red-200 hover:shadow-lg transition-all duration-300"
            >
              {/* Stars */}
              <div className="text-amber-400 text-xl mb-5 tracking-wider">
                {"★★★★★"}
              </div>
              <p className="text-zinc-700 leading-[1.8] mb-6 text-base">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-zinc-200">
                <Avatar className="h-11 w-11">
                  <AvatarFallback className="bg-red-100 text-red-700 font-bold text-base">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-bold text-zinc-900">{t.name}</div>
                  <div className="text-zinc-500 text-sm">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
