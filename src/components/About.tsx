const About = () => {
    return (
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-cream">
            <div className="max-w-4xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">About</h2>
                    <div className="w-12 h-1 bg-terracotta"></div>
                </div>

                <div className="space-y-6 font-pretendard text-dark leading-relaxed text-[17px] break-keep">
                    <p className="text-xl md:text-2xl font-bold leading-snug">
                        콘텐츠 마케터에서 크리에이티브 디렉터로, 지금은 <span className="text-terracotta">생성형 AI를 실무에 번역하는 일</span>을 합니다.
                    </p>
                    <p className="text-gray-700">
                        비전공자 47명이 KDT 과정에서 AI를 '쓸 수 있게' 된 순간을 옆에서 봤고, 그 방법론을 책과 강의로 정리합니다.
                        2021년부터 숲넛기획 Co-founder & PM으로 라이프스타일·뷰티·F&B 브랜드 50건 이상을 기획·실행해왔고, 와디즈 공식 파트너(2022~23)로 활동했습니다.
                    </p>
                    <p className="text-gray-700">
                        2026년 솔비온을 창업해 기업·전문직의 AI 전환(AX)을 컨설팅하는 한편, 대학·기업 현장에서 AI 마케팅·프롬프트 설계를 강의하고
                        저서 「실무자를 위한 생성형 AI 프롬프트 설계와 윤리적 활용」을 집필했습니다.
                    </p>
                </div>

                {/* Elsewhere */}
                <div className="mt-16 pt-10 border-t border-gray-200">
                    <div className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-6">
                        // Elsewhere
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <a
                            href="https://libibang.com"
                            target="_blank"
                            rel="noreferrer"
                            className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-terracotta/40 transition-all"
                        >
                            <div className="bg-dark text-white/50 -mx-6 -mt-6 mb-5 px-4 py-2.5 text-xs font-mono flex items-center rounded-t-xl">
                                <div className="flex space-x-1.5 mr-3">
                                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                </div>
                                <span>libibang.com</span>
                            </div>
                            <div className="text-lg font-bold text-dark mb-1 group-hover:text-terracotta transition-colors">
                                LAB-A 실험실 →
                            </div>
                            <div className="text-sm text-gray-600 font-pretendard break-keep">
                                AI 실무 실험 에피소드와 뉴스레터
                            </div>
                        </a>
                        <a
                            href="https://solbion.ai.kr"
                            target="_blank"
                            rel="noreferrer"
                            className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-terracotta/40 transition-all"
                        >
                            <div className="bg-dark text-white/50 -mx-6 -mt-6 mb-5 px-4 py-2.5 text-xs font-mono flex items-center rounded-t-xl">
                                <div className="flex space-x-1.5 mr-3">
                                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                </div>
                                <span>solbion.ai.kr</span>
                            </div>
                            <div className="text-lg font-bold text-dark mb-1 group-hover:text-terracotta transition-colors">
                                솔비온 →
                            </div>
                            <div className="text-sm text-gray-600 font-pretendard break-keep">
                                기업·전문직 AX 컨설팅
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
