"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";

export function CTA() {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      program: formData.get("program"),
    };

    setLoading(true);
    setError("");

    try {
      if (!GOOGLE_SCRIPT_URL) {
        console.log("Form data (no API URL set):", data);
        setSubmitted(true);
        return;
      }

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      setSubmitted(true);
    } catch {
      setError("전송에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="cta"
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-red-600 font-bold text-sm tracking-widest uppercase mb-4">
            Early Bird
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6 leading-tight">
            얼리버드 혜택으로 신청하기
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl leading-relaxed max-w-xl mx-auto">
            리모델링 완료 후 오픈 전 가장 먼저 연락드립니다.
            <br />
            지금 신청하시면 얼리버드 특별 혜택을 받으실 수 있어요.
          </p>
        </div>

        {/* Form card */}
        <div className="max-w-lg mx-auto">
          {submitted ? (
            <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-10 text-center">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                신청이 완료되었습니다!
              </h3>
              <p className="text-zinc-600 text-base leading-relaxed">
                빠른 시일 내에 연락드리겠습니다.
                <br />
                감사합니다.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 md:p-10 space-y-6"
            >
              {/* 이름 */}
              <div>
                <label className="block text-base font-bold text-zinc-900 mb-2">
                  이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="성함을 입력해주세요"
                  className="w-full h-14 px-4 rounded-xl border border-zinc-300 bg-white text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
                />
              </div>

              {/* 연락처 */}
              <div>
                <label className="block text-base font-bold text-zinc-900 mb-2">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="010-0000-0000"
                  className="w-full h-14 px-4 rounded-xl border border-zinc-300 bg-white text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all"
                />
              </div>

              {/* 관심 프로그램 */}
              <div>
                <label className="block text-base font-bold text-zinc-900 mb-2">
                  관심 프로그램 <span className="text-red-500">*</span>
                </label>
                <select
                  name="program"
                  required
                  defaultValue=""
                  className="w-full h-14 px-4 rounded-xl border border-zinc-300 bg-white text-base text-zinc-900 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2371717a%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat"
                >
                  <option value="" disabled className="text-zinc-400">
                    관심 프로그램을 선택해주세요
                  </option>
                  <option value="crossfit">크로스핏</option>
                  <option value="pt">퍼스널 트레이닝 (PT)</option>
                  <option value="group">그룹 운동</option>
                  <option value="diet">다이어트 프로그램</option>
                  <option value="etc">기타 / 상담 후 결정</option>
                </select>
              </div>

              {/* 개인정보 동의 */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-zinc-300 text-red-600 focus:ring-red-500 cursor-pointer accent-red-600"
                  />
                  <div>
                    <p className="text-zinc-700 text-sm leading-relaxed">
                      개인정보(이름, 연락처) 수집 및 상담 연락에 동의합니다.
                    </p>
                    <p className="text-zinc-400 text-xs mt-1">
                      수집된 정보는 상담 목적 외 사용되지 않습니다.
                    </p>
                  </div>
                </label>
              </div>

              {/* Error message */}
              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              {/* Submit button */}
              <Button
                type="submit"
                disabled={!agreed || loading}
                className="w-full h-14 bg-red-600 hover:bg-red-700 text-white text-lg font-bold rounded-xl shadow-lg shadow-red-600/20 transition-all hover:scale-[1.02] disabled:opacity-40 disabled:hover:scale-100"
              >
                {loading ? "전송 중..." : "무료 체험 신청하기"}
              </Button>

              <p className="text-center text-zinc-400 text-sm">
                체험 후 등록 여부는 자유입니다. 강요하지 않습니다.
              </p>
            </form>
          )}
        </div>

        {/* Trust signals */}
        <div className="mt-14 max-w-lg mx-auto grid grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
            <div className="text-zinc-500 text-sm mb-1">가입비</div>
            <div className="text-zinc-900 font-bold text-lg">없음</div>
          </div>
          <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
            <div className="text-zinc-500 text-sm mb-1">체험 비용</div>
            <div className="text-zinc-900 font-bold text-lg">무료</div>
          </div>
          <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
            <div className="text-zinc-500 text-sm mb-1">강제 등록</div>
            <div className="text-zinc-900 font-bold text-lg">절대 없음</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-700 py-3 px-4 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="text-white font-bold text-base">무료 체험 신청</p>
          <p className="text-zinc-400 text-sm">부담 없이 시작하세요</p>
        </div>
        <Button
          className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-full px-10 py-6 w-full sm:w-auto shadow-lg shadow-red-600/20 text-base"
          asChild
        >
          <a href="#cta">무료 체험 신청하기</a>
        </Button>
      </div>
    </div>
  );
}
