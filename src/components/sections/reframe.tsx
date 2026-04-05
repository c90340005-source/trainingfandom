import { Button } from "@/components/ui/button";

export function Reframe() {
  return (
    <section className="py-24 md:py-32 bg-zinc-950 text-white relative overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-700 via-red-500 to-red-700" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-red-600/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-red-400 font-bold text-sm tracking-widest uppercase mb-6">
          Think Again
        </p>

        <h2 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
          지금 멈추면
          <br />
          <span className="text-red-400">다시 원점</span>입니다
        </h2>

        <div className="max-w-2xl mx-auto space-y-6 text-zinc-300 text-xl leading-relaxed">
          <p>
            &ldquo;다음 달부터 해야지&rdquo;
            <br />
            &ldquo;좀 더 준비되면 시작해야지&rdquo;
          </p>
          <p className="text-white font-black text-2xl">
            그 &lsquo;다음&rsquo;은 오지 않습니다.
          </p>
          <p>
            1년 뒤에도 지금과 같은 몸, 같은 고민을 반복하고 싶으신가요?
            <br />
            변화는{" "}
            <strong className="text-red-400 font-bold">시작하는 순간</strong>{" "}
            일어납니다.
          </p>
        </div>

        {/* Comparison */}
        <div className="mt-14 grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <div className="p-7 rounded-2xl bg-zinc-900 border border-zinc-700">
            <div className="text-zinc-400 font-bold text-lg mb-4">
              지금 시작하지 않으면
            </div>
            <ul className="text-left space-y-3 text-zinc-400 text-base">
              <li className="flex gap-2 items-start">
                <span className="text-red-500 shrink-0">✕</span>
                3개월 후에도 같은 체중
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-red-500 shrink-0">✕</span>
                또 포기한 자신에 대한 자괴감
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-red-500 shrink-0">✕</span>
                건강 문제의 시작
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-red-500 shrink-0">✕</span>
                반복되는 작심삼일
              </li>
            </ul>
          </div>
          <div className="p-7 rounded-2xl bg-red-600/15 border border-red-500/40">
            <div className="text-red-300 font-bold text-lg mb-4">
              지금 시작하면
            </div>
            <ul className="text-left space-y-3 text-zinc-200 text-base">
              <li className="flex gap-2 items-start">
                <span className="text-green-400 shrink-0">✓</span>
                3개월 후 눈에 보이는 변화
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-green-400 shrink-0">✓</span>
                함께하는 동료와 새로운 일상
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-green-400 shrink-0">✓</span>
                에너지 넘치는 하루
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-green-400 shrink-0">✓</span>
                자신감의 회복
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <Button
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white text-lg px-12 py-7 rounded-full font-bold shadow-lg shadow-red-600/30 transition-all hover:scale-105"
            asChild
          >
            <a href="#cta">지금 바로 시작하기</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
