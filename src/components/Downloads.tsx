import { Download, FileText } from 'lucide-react';

interface DownloadCardProps {
    title: string;
    description: string;
    filename: string;
    size: string;
    href: string;
    disabled?: boolean;
}

const DownloadCard = ({ title, description, filename, size, href, disabled }: DownloadCardProps) => {
    const content = (
        <>
            {/* Terminal Header */}
            <div className="bg-dark text-white/50 px-4 py-2.5 text-xs font-mono flex items-center justify-between border-b border-dark/90">
                <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                </div>
                <span className="truncate ml-4">{filename}</span>
            </div>

            <div className="p-6 md:p-7 flex-grow flex flex-col">
                <div className="flex items-start justify-between mb-4">
                    <FileText className="w-6 h-6 text-terracotta" />
                    <span className="text-xs font-mono text-gray-400">{size}</span>
                </div>

                <h3 className="text-lg md:text-xl font-bold mb-2 leading-tight break-keep">
                    {title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow leading-relaxed break-keep">
                    {description}
                </p>

                <div className={`mt-auto self-start font-bold flex items-center gap-2 transition-colors ${disabled ? 'text-gray-400' : 'text-terracotta group-hover:text-red-700 group-hover:translate-x-1 duration-300'}`}>
                    <Download className="w-4 h-4" />
                    {disabled ? '준비 중' : 'Download PDF →'}
                </div>
            </div>
        </>
    );

    const baseClass = "bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm flex flex-col h-full group";

    if (disabled) {
        return <div className={`${baseClass} opacity-60 cursor-not-allowed`}>{content}</div>;
    }

    return (
        <a
            href={href}
            download
            className={`${baseClass} hover:shadow-md hover:border-terracotta/40 transition-all duration-300`}
        >
            {content}
        </a>
    );
};

const Downloads = () => {
    return (
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-cream">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Downloads</h2>
                    <div className="w-12 h-1 bg-terracotta"></div>
                    <p className="mt-6 text-gray-600 font-pretendard max-w-xl break-keep">
                        미팅 전 참고하실 자료를 PDF로 제공합니다.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <DownloadCard
                        title="표준이력서"
                        description="강의 경력 · 실무 경력 · 저서 · 교육 이수 등을 정리한 표준 이력서입니다."
                        filename="resume.pdf"
                        size="393 KB"
                        href="/downloads/이력서.pdf"
                    />
                    <DownloadCard
                        title="AX 포트폴리오"
                        description="기업·전문직 대상 AI 전환(AX) 컨설팅 사례와 방법론 · 개발 역량 통합본."
                        filename="AX_portfolio.pdf"
                        size="2.0 MB"
                        href="/downloads/AX_포트폴리오.pdf"
                    />
                    <DownloadCard
                        title="마케팅 포트폴리오"
                        description="브랜드 런칭·크라우드펀딩·숏폼 등 마케팅 실무 레퍼런스."
                        filename="marketing_portfolio.pdf"
                        size="603 KB"
                        href="/downloads/마케팅_포트폴리오.pdf"
                    />
                </div>
            </div>
        </section>
    );
};

export default Downloads;
