interface ProjectCardProps {
    title: string;
    tag: string;
    description: string;
    headerPath: string;
    linkText?: string;
    linkAction?: () => void;
    imagePlaceholder?: boolean;
}

const ProjectCard = ({ title, tag, description, headerPath, linkText, linkAction, imagePlaceholder }: ProjectCardProps) => {
    return (
        <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full group">
            {/* Terminal Header */}
            <div className="bg-dark text-white/50 px-4 py-2.5 text-xs font-mono flex items-center justify-between border-b border-dark/90">
                <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                </div>
                <span className="truncate ml-4">{headerPath}</span>
            </div>

            {/* Card Body */}
            <div className="p-6 md:p-8 flex-grow flex flex-col">
                <div className="mb-4 inline-block px-3 py-1 bg-cream border border-gray-200 text-xs font-bold tracking-wide rounded-full text-dark self-start">
                    {tag}
                </div>

                <h3 className="text-xl md:text-2xl font-bold mb-4 leading-tight">{title}</h3>
                <p className="text-gray-600 text-[15px] mb-6 flex-grow leading-relaxed break-keep">
                    {description}
                </p>

                {imagePlaceholder && (
                    <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-6" />
                )}

                {linkText && (
                    <button
                        onClick={linkAction}
                        className="mt-auto self-start text-terracotta font-bold hover:text-red-700 transition-colors group-hover:translate-x-1 duration-300 flex items-center"
                    >
                        {linkText}
                    </button>
                )}
            </div>
        </div>
    );
};

import { useNavigate } from 'react-router-dom';

const Projects = () => {
    const navigate = useNavigate();

    const handleLaunchDemo = () => {
        navigate('/demo');
    };

    return (
        <section id="projects-section" className="py-24 px-6 md:px-12 lg:px-24 bg-cream">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">AI Automation Projects</h2>
                    <div className="w-12 h-1 bg-terracotta"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ProjectCard
                        title="상세페이지 AI 자동화"
                        tag="Vibe Coding MVP"
                        description="Cursor & ChatGPT 연동. 제품 정보 입력 시 상세페이지부터 숏폼 스크립트까지 자동 생성하는 웹 서비스"
                        headerPath="~/projects/01-marketing-mvp"
                        linkText="데모 체험하기 →"
                        linkAction={handleLaunchDemo}
                    />

                    <ProjectCard
                        title="AI 워크플로우 자동화"
                        tag="n8n + ChatGPT"
                        description="고객 문의 자동 분류 및 답변 초안 작성. n8n 워크플로우로 일 2시간 이상의 단순 업무 시간 단축"
                        headerPath="~/projects/02-n8n-workflow"
                        imagePlaceholder={true}
                    />

                    <ProjectCard
                        title="경쟁사 모니터링 봇"
                        tag="Data Pipeline"
                        description="경쟁사 블로그, 뉴스를 24시간 크롤링하여 요약 후 슬랙으로 실시간 알림 발송 파이프라인 구축"
                        headerPath="~/projects/03-slack-monitor"
                        imagePlaceholder={true}
                    />
                </div>
            </div>
        </section>
    );
};

export default Projects;
