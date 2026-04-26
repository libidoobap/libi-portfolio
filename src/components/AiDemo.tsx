import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, Copy, CheckCircle2, Play, Loader2, ArrowLeft } from 'lucide-react';

type TabType = 'detail' | 'insta' | 'ad' | 'shortform';

const outputData: Record<TabType, string> = {
    detail: `✨ CRÉE 섀도우백 런칭 특가 ✨

지친 어깨를 위한 궁극의 가벼움, 300g 초경량 섀도우백.
명품 가죽의 텍스처와 장인의 수제작 디테일이 만나
언제 어디서나 당신을 빛나게 합니다.

[Point 1] 사과 하나보다 가벼운 300g
가방이 무거워 외출이 두려우셨나요?
최고급 초경량 부자재만 사용하여 혁신적인 무게를 완성했습니다.

[Point 2] 변함없는 클래식, 명품 가죽
오래 들수록 멋스러워지는 프리미엄 가죽.
스크래치에 강하고 은은한 광택감이 돕니다.

[Point 3] 한 땀 한 땀, 장인의 수제작
기계가 흉내 낼 수 없는 디테일.
30년 경력 장인의 손길로 완성도 높은 마감을 경험하세요.`,
    insta: `가벼운데 예쁘기까지? 🥺👜
매일 들고 싶은 300g 초경량 #크레섀도우백

👉 명품 가죽 + 장인 수제작 = 말해 뭐해..

어깨 아픈 보부상들 다 모여라! 🙋‍♀️
프로필 링크에서 오픈 특가 확인하기! 🏃‍♀️💨

#CRÉE #섀도우백 #디자이너가방 #30대여성가방 #가벼운가방추천 #오오티디 #출근룩`,
    ad: `[스폰서드] 가방이 너무 무거워서 어깨 아프셨죠?

👜 300g 초경량 'CRÉE 섀도우백'으로 가볍게 외출하세요!

✔️ 명품 가죽의 압도적인 고급스러움
✔️ 한 땀 한 땀 장인 수제작의 디테일
✔️ 사과 한 개 무게, 단 300g!

지금 구매 시 런칭 기념 특별 할인가 제공 ↓
[지금 바로 확인하기]`,
    shortform: `[Hook]
(Text: "명품 가방이 너무 무거워서..벽돌인 줄 알았어요")
앗, 아직도 무거운 가방 들고 다니세요?

[Body]
(Text: "이건 단 300g! 사과 한 개 무게🍏")
(영상: CRÉE 섀도우백을 새끼손가락으로 가볍게 들어올리는 장면)
보이시나요? 디자인은 미쳤는데 무게는 깃털이에요.

(영상: 가죽 질감을 가까이서 보여주는 줌인)
명품 브랜드에서 쓰는 동일한 가죽!
장인이 직접 수제작해서 마감 퀄리티 장난 아니고요.

[CTA]
(Text: "프로필 링크에서 런칭 특가 확인!")
어깨 통증 해방템! 품절되기 전에 빨리 겟하세요!`
};

const AiDemo = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<TabType>('detail');
    const [isGenerating, setIsGenerating] = useState(false);
    const [hasGenerated, setHasGenerated] = useState(false);
    const [typedContent, setTypedContent] = useState('');
    const [copied, setCopied] = useState(false);

    const tabs: { id: TabType; label: string }[] = [
        { id: 'detail', label: '상세페이지 카피' },
        { id: 'insta', label: '인스타 캡션' },
        { id: 'ad', label: '광고 카피' },
        { id: 'shortform', label: '숏폼 스크립트' },
    ];

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsGenerating(true);
        setHasGenerated(false);
        setTypedContent('');

        // Simulate API delay
        setTimeout(() => {
            setIsGenerating(false);
            setHasGenerated(true);
        }, 1500);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(typedContent);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    useEffect(() => {
        if (hasGenerated) {
            const fullText = outputData[activeTab];
            setTypedContent('');
            let currentIdx = 0;

            const interval = setInterval(() => {
                if (currentIdx < fullText.length) {
                    setTypedContent(fullText.slice(0, currentIdx + 1));
                    currentIdx++;
                } else {
                    clearInterval(interval);
                }
            }, 15); // Typing speed

            return () => clearInterval(interval);
        }
    }, [hasGenerated, activeTab]);

    return (
        <section id="demo-section" className="py-24 px-6 md:px-12 lg:px-24 bg-dark text-cream min-h-screen">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="mb-8 flex items-center text-gray-400 hover:text-white transition-colors group font-mono text-sm"
                >
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    cd .. (Back to Portfolio)
                </button>

                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-4 text-terracotta">
                        <Terminal />
                        <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-tight">Marketing Automation MVP</h2>
                    </div>
                    <div className="space-y-2">
                        <p className="text-gray-400 font-mono text-sm md:text-base">
                            <span className="text-white/60 font-pretendard">Built with</span> Cursor & ChatGPT API
                        </p>
                        <p className="text-gray-500 font-pretendard text-sm break-keep">
                            제품 스펙만 입력하면 상세페이지, 인스타그램, 퍼포먼스 마케팅 카피가 완성되는 자동화 웹 앱 데모입니다. <br className="hidden md:block" />이 앱 전체를 코딩 지식 없이 <strong className="text-cream font-medium">바이브 코딩(AI 페어프로그래밍)</strong>만으로 제작했습니다.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Form */}
                    <div className="lg:col-span-5 bg-[#252528] rounded-xl border border-gray-700/50 p-6 shadow-2xl relative overflow-hidden">
                        {/* Terminal Header Decoration */}
                        <div className="flex items-center space-x-2 absolute top-4 left-4">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                        </div>

                        <form onSubmit={handleGenerate} className="mt-8 space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-mono text-gray-400 mb-2">PRODUCT_NAME</label>
                                    <input
                                        type="text"
                                        defaultValue="CRÉE 섀도우백"
                                        className="w-full bg-[#1A1A1A] border border-gray-600 rounded bg-transparent p-3 text-sm focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none transition-all font-mono"
                                        readOnly
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-mono text-gray-400 mb-2">CATEGORY</label>
                                    <select
                                        defaultValue="fashion"
                                        className="w-full bg-[#1A1A1A] border border-gray-600 rounded bg-transparent p-3 text-sm focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none transition-all font-mono appearance-none"
                                        disabled
                                    >
                                        <option value="fashion">패션 (Fashion)</option>
                                        <option value="beauty">뷰티 (Beauty)</option>
                                        <option value="fb">F&B</option>
                                        <option value="living">리빙 (Living)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-mono text-gray-400 mb-2">TARGET_AUDIENCE</label>
                                    <input
                                        type="text"
                                        defaultValue="가벼운 가방을 찾는 30대 여성"
                                        className="w-full bg-[#1A1A1A] border border-gray-600 rounded bg-transparent p-3 text-sm focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none transition-all font-mono"
                                        readOnly
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-mono text-gray-400 mb-2">KEY_SELLING_POINTS (Max 3)</label>
                                    <div className="space-y-2">
                                        <input type="text" defaultValue="300g 초경량" className="w-full bg-[#1A1A1A] border border-gray-700 rounded p-2 text-sm text-gray-300 font-mono" readOnly />
                                        <input type="text" defaultValue="명품 가죽" className="w-full bg-[#1A1A1A] border border-gray-700 rounded p-2 text-sm text-gray-300 font-mono" readOnly />
                                        <input type="text" defaultValue="장인 수제작" className="w-full bg-[#1A1A1A] border border-gray-700 rounded p-2 text-sm text-gray-300 font-mono" readOnly />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isGenerating}
                                className="w-full bg-terracotta hover:bg-[#A64531] text-white py-3 md:py-4 rounded font-mono font-bold transition-all flex justify-center items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        GENERATING...
                                    </>
                                ) : (
                                    <>
                                        <Play className="w-5 h-5 group-hover:scale-110 transition-transform fill-current" />
                                        EXECUTE_GENERATION
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Right Output */}
                    <div className="lg:col-span-7 flex flex-col h-full bg-[#151515] border border-gray-700/50 rounded-xl overflow-hidden shadow-2xl">
                        {/* Output Tabs */}
                        <div className="flex border-b border-gray-700/50 bg-[#1E1E1E] overflow-x-auto custom-scrollbar">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    disabled={!hasGenerated && !isGenerating}
                                    className={`px-6 py-4 text-sm font-mono whitespace-nowrap transition-colors border-r border-gray-700/50 ${activeTab === tab.id
                                        ? 'bg-[#151515] text-terracotta border-b-2 border-b-terracotta'
                                        : 'text-gray-400 hover:text-gray-200 hover:bg-[#252525]'
                                        } ${!hasGenerated && !isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Terminal Body */}
                        <div className="p-6 md:p-8 flex-grow relative overflow-y-auto min-h-[400px]">
                            {!hasGenerated && !isGenerating ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-500 font-mono text-center">
                                    <Terminal className="w-12 h-12 mb-4 opacity-30" />
                                    <p>Awaiting execution...</p>
                                    <p className="text-xs mt-2">Press EXECUTE_GENERATION to start</p>
                                </div>
                            ) : isGenerating ? (
                                <div className="space-y-3 font-mono text-sm text-green-400">
                                    <p>&gt; Initializing AI model...</p>
                                    <p className="animate-pulse">&gt; Analyzing product specifications...</p>
                                    <p className="opacity-70">&gt; Generating creative copy...</p>
                                </div>
                            ) : (
                                <div className="font-pretendard text-gray-200 whitespace-pre-wrap leading-relaxed text-[15px]">
                                    {typedContent}
                                    {typedContent.length === outputData[activeTab].length && (
                                        <span className="inline-block w-2 h-4 ml-1 bg-terracotta animate-pulse align-middle"></span>
                                    )}
                                </div>
                            )}

                            {/* Copy Button */}
                            {hasGenerated && (
                                <button
                                    onClick={handleCopy}
                                    className="absolute top-4 right-4 p-2 bg-[#2A2A2D] hover:bg-[#3A3A3D] rounded border border-gray-700 transition-colors text-gray-300 group"
                                    title="Copy to clipboard"
                                >
                                    {copied ? (
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    ) : (
                                        <Copy className="w-5 h-5 group-hover:text-white" />
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default AiDemo;
