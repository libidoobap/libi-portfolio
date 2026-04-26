import { useState, useEffect } from 'react';

interface TypeWriterProps {
    text: string;
    delay?: number;
    onComplete?: () => void;
    className?: string;
}

const TypeWriterLine = ({ text, delay = 0, onComplete, className = '' }: TypeWriterProps) => {
    const [displayedText, setDisplayedText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        let startTimeout: ReturnType<typeof setTimeout>;
        if (delay > 0) {
            startTimeout = setTimeout(() => setIsTyping(true), delay);
        } else {
            setIsTyping(true);
        }
        return () => clearTimeout(startTimeout);
    }, [delay]);

    useEffect(() => {
        if (isTyping && currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, Math.random() * 30 + 20);
            return () => clearTimeout(timeout);
        } else if (isTyping && currentIndex === text.length) {
            if (onComplete) onComplete();
        }
    }, [currentIndex, isTyping, text, onComplete]);

    return <span className={className}>{displayedText}</span>;
};

const Hero = () => {
    const [step, setStep] = useState(0);

    return (
        <section className="min-h-screen bg-dark text-cream font-mono flex flex-col justify-center px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl w-full mx-auto">
                <div className="flex items-center space-x-2 mb-8">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>

                <div className="space-y-6 text-sm md:text-base lg:text-lg">
                    {/* whoami */}
                    <div>
                        <div className="flex text-terracotta">
                            <span className="mr-2">&gt;</span>
                            <TypeWriterLine text="whoami" onComplete={() => setStep(1)} />
                        </div>
                        {step >= 1 && (
                            <div className="mt-2 text-cream/80 pl-4 font-pretendard animate-fade-in break-keep">
                                방현지 — AI × 마케팅 × 교육을 잇는 실무형 교육자
                            </div>
                        )}
                    </div>

                    {/* about --summary */}
                    {step >= 1 && (
                        <div className="mt-6">
                            <div className="flex text-terracotta">
                                <span className="mr-2">&gt;</span>
                                <TypeWriterLine
                                    text="about --summary"
                                    delay={500}
                                    onComplete={() => setStep(2)}
                                />
                            </div>
                            {step >= 2 && (
                                <div className="mt-2 text-cream/80 pl-4 font-pretendard animate-fade-in break-keep">
                                    7년의 브랜드 마케팅 현장 위에서, AI를 '쓸 수 있게' 만드는 일을 합니다.
                                </div>
                            )}
                        </div>
                    )}

                    {/* credentials --list */}
                    {step >= 2 && (
                        <div className="mt-6">
                            <div className="flex text-terracotta">
                                <span className="mr-2">&gt;</span>
                                <TypeWriterLine
                                    text="credentials --list"
                                    delay={500}
                                    onComplete={() => setStep(3)}
                                />
                            </div>
                            {step >= 3 && (
                                <ul className="mt-3 pl-4 space-y-2 font-pretendard animate-fade-in">
                                    <li className="flex items-start gap-3 text-cream/90 break-keep">
                                        <span className="text-terracotta mt-0.5">✓</span>
                                        <span>저서 「생성형 AI 프롬프트 설계와 윤리적 활용」</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-cream/90 break-keep">
                                        <span className="text-terracotta mt-0.5">✓</span>
                                        <span>KDT AI 마케팅 우수 튜터</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-cream/90 break-keep">
                                        <span className="text-terracotta mt-0.5">✓</span>
                                        <span>NCS 확인강사 · 마케팅</span>
                                    </li>
                                </ul>
                            )}
                        </div>
                    )}

                    {/* contact */}
                    {step >= 3 && (
                        <div className="mt-6">
                            <div className="flex text-terracotta">
                                <span className="mr-2">&gt;</span>
                                <TypeWriterLine
                                    text="contact"
                                    delay={600}
                                    onComplete={() => setStep(4)}
                                />
                            </div>
                            {step >= 4 && (
                                <a
                                    href="mailto:hjbang@solbion.ai.kr"
                                    className="mt-2 pl-4 block text-cream/80 hover:text-terracotta font-pretendard animate-fade-in transition-colors"
                                >
                                    hjbang@solbion.ai.kr
                                </a>
                            )}
                        </div>
                    )}

                    {step >= 4 && (
                        <div className="mt-6 flex text-terracotta">
                            <span className="mr-2">&gt;</span>
                            <span className="w-2.5 h-5 bg-terracotta animate-pulse inline-block"></span>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;
