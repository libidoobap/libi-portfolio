interface WorkCardProps {
    title: string;
    category: string;
    metric: string;
    role: string;
    aiNote: string;
}

const WorkCard = ({ title, category, metric, role, aiNote }: WorkCardProps) => {
    return (
        <div className="relative h-[460px] rounded-xl overflow-hidden group cursor-pointer w-full bg-gray-200">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 w-full h-full" />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent flex flex-col justify-end p-8 transition-all duration-500 group-hover:bg-black/85">
                <div className="text-terracotta text-xs font-mono uppercase tracking-widest mb-2 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    {category}
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    {title}
                </h3>

                {/* Hover Details */}
                <div className="opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100 h-0 group-hover:h-auto overflow-hidden">
                    <div className="mt-4 pt-4 border-t border-white/20 space-y-3">
                        <div>
                            <span className="text-terracotta text-xs font-bold tracking-wider font-mono uppercase block mb-1">Metric</span>
                            <p className="text-gray-200 font-pretendard">{metric}</p>
                        </div>
                        <div>
                            <span className="text-terracotta text-xs font-bold tracking-wider font-mono uppercase block mb-1">Role</span>
                            <p className="text-gray-200 font-pretendard">{role}</p>
                        </div>
                        <div>
                            <span className="text-terracotta text-xs font-bold tracking-wider font-mono uppercase block mb-1">AI</span>
                            <p className="text-gray-200 font-pretendard text-sm leading-relaxed break-keep">{aiNote}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Marketing = () => {
    return (
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-cream">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Selected Work</h2>
                    <div className="w-12 h-1 bg-terracotta"></div>
                    <p className="mt-6 text-gray-600 font-pretendard max-w-xl break-keep">
                        AI 시대의 브랜드 · 콘텐츠 작업. 각 프로젝트에 생성형 AI를 어디에 어떻게 썼는지 기록합니다.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <WorkCard
                        title="CRÉE"
                        category="Brand · Commerce"
                        metric="2주 매출 1억 · ROAS 2,343%"
                        role="PM · Creative Director"
                        aiNote="브랜드 비주얼·광고 소재·상세페이지 카피 제작 과정에서 생성형 AI 활용."
                    />
                    <WorkCard
                        title="네이버 클립"
                        category="Shortform · Creator"
                        metric="2025 Clip in the City 어워즈 2위"
                        role="Creator · Director"
                        aiNote="기획 아이데이션·썸네일·자막 워크플로우에 AI 툴 적용."
                    />
                    <WorkCard
                        title="Mago di casa"
                        category="Brand · Crowdfunding"
                        metric="누적 펀딩 1억+ · CVR 14%"
                        role="Storyteller · Content Director"
                        aiNote="스토리 라인·카피·비주얼 레퍼런스 도출에 생성형 AI 협업."
                    />
                </div>

                <p className="mt-12 text-xs font-mono text-gray-500 break-keep">
                    * AI 이전 시기 작업은 <a href="https://libibang.com" target="_blank" rel="noreferrer" className="underline hover:text-terracotta">libibang.com</a> 또는 요청 시 별도 포트폴리오로 공유드립니다.
                </p>
            </div>
        </section>
    );
};

export default Marketing;
