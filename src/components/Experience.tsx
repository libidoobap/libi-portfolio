import { Trophy, Play } from 'lucide-react';

const lectures = [
    {
        period: "2026.05 예정",
        title: "강남대학교",
        description: "생성형 AI 활용 실무 특강 (2H) · 대학생 대상 프롬프트 설계 + AI 윤리적 활용 실습",
        tag: null as string | null
    },
    {
        period: "2025.12 – 2026.03",
        title: "내일배움캠프 (스파르타코딩클럽)",
        description: "KDT AI 마케팅 튜터 · 라이브세션 5개 직접 설계·진행 · 비전공 성인 학습자 47명 · 이론 25% + 실습 75% · 포트폴리오 산출형 교육",
        tag: "우수 튜터"
    },
    {
        period: "2021 – 2022",
        title: "서울모드패션직업전문학교",
        description: "패션 스타트업 전략·브랜딩 특강 (2회) · 예비 창업자 50여 명 대상",
        tag: null as string | null
    }
];

const credentials = [
    {
        period: "2026.04",
        title: "한국기술교육대학교 능력개발교육원",
        description: "AI 특화 인재 양성 — 실무 데이터 분석 및 전처리 (40H)"
    },
    {
        period: "2026.04",
        title: "한국기술교육대학교 능력개발교육원",
        description: "책임 있는 생성형 AI 저작권과 윤리 (2H)"
    },
    {
        period: "2026.03 – 04",
        title: "NCS 확인강사 · 마케팅",
        description: "NCS기반 훈련성 평가 입문 (8H) / 엑셀 활용 NCS기반 훈련과정 평가 성적관리 (12H) · NCS 확인강사 보수교육 이수"
    }
];

const topics = [
    "실무자를 위한 생성형 AI 프롬프트 설계",
    "AI 활용 브랜드·콘텐츠·숏폼 제작",
    "생성형 AI 윤리와 저작권",
    "비전공자 대상 AI 마케팅 워크숍"
];

interface ItemProps {
    period: string;
    title: string;
    description: string;
    tag?: string | null;
}

const TimelineItem = ({ period, title, description, tag }: ItemProps) => (
    <div className="relative pl-8 md:pl-12 group">
        <div className="absolute w-3 h-3 bg-terracotta rounded-full -left-[6.5px] top-2 group-hover:scale-150 transition-transform duration-300"></div>
        <div className="flex items-center gap-3 mb-2">
            <div className="text-sm text-terracotta font-mono font-bold tracking-wider">
                {period}
            </div>
            {tag && (
                <span className="inline-flex items-center font-mono text-[10px] tracking-widest uppercase bg-terracotta/15 text-terracotta px-2 py-0.5 rounded">
                    {tag}
                </span>
            )}
        </div>
        <h3 className="text-xl md:text-2xl font-bold mb-1 text-dark break-keep">{title}</h3>
        <p className="text-gray-600 font-pretendard break-keep">{description}</p>
    </div>
);

const Experience = () => {
    return (
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-cream relative">
            <div className="max-w-4xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Speaking & Teaching</h2>
                    <div className="w-12 h-1 bg-terracotta"></div>
                </div>

                {/* Lectures */}
                <div className="mb-4">
                    <div className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-6">
                        // Lectures
                    </div>
                </div>
                <div className="relative border-l border-terracotta/30 ml-3 md:ml-6 mb-16 space-y-12">
                    {lectures.map((item, i) => (
                        <TimelineItem key={i} {...item} />
                    ))}
                </div>

                {/* Credentials */}
                <div className="mb-4">
                    <div className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-6">
                        // Credentials & Training
                    </div>
                </div>
                <div className="relative border-l border-terracotta/30 ml-3 md:ml-6 mb-20 space-y-12">
                    {credentials.map((item, i) => (
                        <TimelineItem key={i} {...item} />
                    ))}
                </div>

                {/* Topics Available */}
                <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-10 mb-8">
                    <div className="text-xs font-mono tracking-widest uppercase text-terracotta mb-6">
                        // Topics Available for Lectures
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 font-pretendard">
                        {topics.map((topic, i) => (
                            <li key={i} className="flex items-start gap-3 text-dark break-keep">
                                <span className="text-terracotta mt-1 text-xs">▸</span>
                                <span>{topic}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Shortform Banner */}
                <div className="bg-dark text-cream p-8 md:p-10 rounded-xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-800 hover:border-terracotta/50 transition-colors">
                    <div className="flex-1 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 bg-[#2A2A2D] px-3 py-1 rounded-full text-xs font-mono mb-4 text-gray-300">
                            <Play className="w-3 h-3" />
                            SHORTFORM CREATOR
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold leading-tight break-keep">
                            2026 네이버 클립 <span className="text-terracotta">공식 크리에이터</span>
                        </h3>
                        <p className="text-gray-400 mt-2 font-pretendard">
                            2025 Clip in the City 어워즈 2위 · 2022~23 와디즈 공식 파트너
                        </p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                        <Trophy className="w-8 h-8 text-terracotta" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
