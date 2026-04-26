const Book = () => {
    return (
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-cream">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Book</h2>
                    <div className="w-12 h-1 bg-terracotta"></div>
                </div>

                <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                    {/* Terminal Header */}
                    <div className="bg-dark text-white/50 px-4 py-2.5 text-xs font-mono flex items-center justify-between border-b border-dark/90">
                        <div className="flex space-x-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                        </div>
                        <span className="truncate ml-4">~/books/01-prompt-engineering-ethics</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                        {/* Cover Card */}
                        <div className="md:col-span-5 bg-dark text-cream p-10 md:p-12 flex flex-col justify-between min-h-[400px] md:min-h-[500px]">
                            <div>
                                <div className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-2">
                                    Solbion · 2026 · e-book
                                </div>
                                <div className="font-mono text-[10px] tracking-widest text-cream/40 uppercase">
                                    5 modules · 50~60 pages
                                </div>
                            </div>
                            <div>
                                <div className="w-10 h-[2px] bg-terracotta mb-6" />
                                <h3 className="text-2xl md:text-3xl font-bold leading-[1.25] break-keep">
                                    실무자를 위한<br />
                                    생성형 AI<br />
                                    프롬프트 설계와<br />
                                    <span className="text-terracotta">윤리적 활용</span>
                                </h3>
                            </div>
                            <div className="font-pretendard text-sm tracking-wide text-cream/60 mt-8">
                                방현지
                            </div>
                        </div>

                        {/* Description */}
                        <div className="md:col-span-7 p-8 md:p-10 flex flex-col">
                            <div className="mb-4 inline-block px-3 py-1 bg-cream border border-gray-200 text-xs font-bold tracking-wide rounded-full text-dark self-start">
                                e-book · 2026
                            </div>

                            <h3 className="text-xl md:text-2xl font-bold mb-4 leading-tight break-keep">
                                비전공자도 AI를 '쓸 수 있게' 만드는 방법론
                            </h3>

                            <p className="text-gray-600 text-[15px] mb-8 leading-relaxed break-keep">
                                KDT AI 마케팅 과정에서 47명의 비전공 학습자와 함께 검증한 방법론을
                                5개 모듈로 정리합니다. 프롬프트 엔지니어링의 원리부터 저작권·윤리
                                가이드라인, 실무에 바로 적용 가능한 워크숍까지 포함됩니다.
                            </p>

                            <div className="mt-auto border-t border-gray-200 pt-6">
                                <div className="text-xs font-mono tracking-widest uppercase text-terracotta mb-3">
                                    // Contents
                                </div>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 font-pretendard text-sm text-dark">
                                    <li className="flex items-start gap-2 break-keep">
                                        <span className="text-terracotta text-xs mt-1">01</span>
                                        <span>AI 리터러시</span>
                                    </li>
                                    <li className="flex items-start gap-2 break-keep">
                                        <span className="text-terracotta text-xs mt-1">02</span>
                                        <span>프롬프트 엔지니어링</span>
                                    </li>
                                    <li className="flex items-start gap-2 break-keep">
                                        <span className="text-terracotta text-xs mt-1">03</span>
                                        <span>생성형 AI 윤리·저작권</span>
                                    </li>
                                    <li className="flex items-start gap-2 break-keep">
                                        <span className="text-terracotta text-xs mt-1">04</span>
                                        <span>실무 적용 워크숍</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Book;
