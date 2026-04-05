const problems = [
  {
    icon: "👤",
    title: "혼자 운동하는 환경",
    description:
      "혼자 시작해서 혼자 포기합니다. 아무도 확인하지 않고, 아무도 응원하지 않습니다.",
  },
  {
    icon: "📋",
    title: "프로그램 없는 운동",
    description:
      "유튜브 따라하기, 매번 다른 루틴. 체계 없는 운동은 결과도 없습니다.",
  },
  {
    icon: "🏢",
    title: "관리 없는 시설",
    description:
      '등록만 받고 방치합니다. 한 달 뒤 "왜 안 오세요?"라는 문자 한 통이 전부입니다.',
  },
  {
    icon: "📉",
    title: "동기부여의 부재",
    description:
      "시작할 땐 의욕 넘치지만, 2주가 지나면 핑계가 시작됩니다. 시스템이 없으니까요.",
  },
];

export function Problem() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-600 font-bold text-sm tracking-widest uppercase mb-4">
            Problem
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-zinc-900 leading-tight">
            헬스장은 많은데,
            <br />왜 계속 <span className="text-red-600">실패</span>할까요?
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            방치되는 운동 환경이 문제입니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="p-7 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-red-300 hover:bg-red-50/40 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">
                {problem.title}
              </h3>
              <p className="text-zinc-600 text-base leading-[1.8]">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-zinc-500 text-lg">
            이 중 하나라도 해당된다면, 당신 잘못이 아닙니다.
          </p>
          <p className="text-zinc-900 text-2xl font-black mt-3">
            구조의 문제입니다.
          </p>
        </div>
      </div>
    </section>
  );
}
