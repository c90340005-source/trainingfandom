import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Differentiation } from "@/components/sections/differentiation";
import { Solution } from "@/components/sections/solution";
import { Authority } from "@/components/sections/authority";
import { Reframe } from "@/components/sections/reframe";
import { CTA, StickyCTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <main>
      {/* 1. 문제제기 - 공감과 후킹 */}
      <Hero />

      {/* 2. 동종업계 문제점 - 기존 선택 부정 */}
      <Problem />

      {/* 3. 차별화 - USP 강조 */}
      <Differentiation />

      {/* 4. 해결방안 - 시스템 설명 */}
      <Solution />

      {/* 5. 권위세우기 - 신뢰와 후기 */}
      <Authority />

      {/* 6. 또다른 문제제기 - 손실 회피 심리 */}
      <Reframe />

      {/* 7. CTA - 최종 전환 */}
      <CTA />

      {/* Sticky CTA */}
      <StickyCTA />

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-600 py-8 pb-20 text-center text-sm border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-bold text-zinc-400 mb-2">CrossFit Fandom</p>
          <p>© {new Date().getFullYear()} CrossFit Fandom. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
