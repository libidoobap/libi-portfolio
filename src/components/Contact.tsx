import { Mail } from 'lucide-react';

const Contact = () => {
    return (
        <section className="py-32 px-6 md:px-12 bg-dark text-cream text-center">
            <div className="max-w-3xl mx-auto space-y-8">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                    AI 시대의 마케팅·교육을 함께 만듭니다<span className="text-terracotta">.</span>
                </h2>

                <p className="text-gray-400 font-mono break-keep">
                    강연 · 미디어 · 협업 문의는 이메일로 보내주세요.
                </p>

                <a
                    href="mailto:hjbang@solbion.ai.kr"
                    className="inline-flex items-center gap-3 bg-cream text-dark px-8 py-4 rounded-full font-bold hover:bg-terracotta hover:text-white transition-all duration-300 group shadow-lg shadow-cream/5 uppercase tracking-wide text-sm mt-8"
                >
                    <Mail className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                    hjbang@solbion.ai.kr
                </a>
            </div>
        </section>
    );
};

export default Contact;
