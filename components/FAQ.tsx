import React, { useState } from 'react';

interface FAQItemProps {
    question: string;
    answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className={`group border border-gray-100 rounded-[24px] overflow-hidden transition-all duration-300 ${isOpen ? 'bg-[#f8fafc] border-[#f1f5f9]' : 'bg-white hover:border-[#e2e8f0]'}`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left outline-none"
            >
                <span className="text-[18px] md:text-[22px] font-semibold text-[#030b1d] pr-8 leading-snug">
                    {question}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#030b1d] border-[#030b1d]' : 'bg-white'}`}>
                    <span className={`material-symbols-outlined text-[20px] ${isOpen ? 'text-white' : 'text-[#030b1d]'}`}>
                        expand_more
                    </span>
                </div>
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="p-6 md:p-8 pt-0 text-[16px] md:text-[18px] text-[#62697d] leading-relaxed font-medium">
                    {answer}
                </div>
            </div>
        </div>
    );
};

const FAQ: React.FC = () => {
    const faqs = [
        {
            question: "How customizable are the AI agents?",
            answer: "NovaAI agents are highly customizable. You can define their personality, knowledge base, and specific operational rules using plain English. Whether you need a customer support specialist or a lead generation expert, you can tune them to match your exact business requirements."
        },
        {
            question: "Is my data secure with NovaAI?",
            answer: "Security is our top priority. NovaAI is built with enterprise-grade security protocols, including end-to-end encryption for all data transmissions and SOC2 Type II compliance. We never use your private data to train our global models unless explicitly authorized."
        },
        {
            question: "Can I build custom integrations?",
            answer: "Yes! While we offer 50+ out-of-the-box integrations, you can use our robust GraphQL and REST APIs to build your own custom connectors to any internal tool or database. Our platform is designed to be fully extensible."
        },
        {
            question: "What enterprise tools do you support?",
            answer: "We support native sync with Salesforce, Stripe, HubSpot, Notion, Slack, and Zendesk, among many others. For everything else, our Custom Webhooks and API allow for near-infinite connectivity."
        }
    ];

    return (
        <section className="px-4 md:px-6 py-12 md:py-24 bg-white">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16 md:mb-20">
                    <div
                        style={{
                            color: 'rgb(71, 106, 255)',
                            backgroundColor: 'rgb(244, 247, 255)',
                            borderRadius: '12px',
                            padding: '8px 16px',
                        }}
                        className="inline-flex items-center mb-6 font-semibold text-[14px] uppercase tracking-widest"
                    >
                        Resources
                    </div>
                    <h2 className="text-[40px] md:text-[56px] leading-[1.1] font-semibold text-[#030b1d] mb-6 tracking-tight">
                        Common questions.
                    </h2>
                    <p className="text-[18px] md:text-[20px] text-[#62697d] font-medium leading-relaxed max-w-2xl mx-auto">
                        Everything you need to know about setting up and scaling your AI workforce with Design Rocket.
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-4 md:space-y-6">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                        />
                    ))}
                </div>

                {/* Support Section */}
                <div className="mt-16 md:mt-24 p-8 md:p-12 rounded-[40px] bg-[#f8fafc] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div>
                        <h4 className="text-[24px] font-bold text-[#030b1d] mb-2">Still have questions?</h4>
                        <p className="text-[#62697d] font-medium">Can't find the answer you're looking for? Reach out to our support team.</p>
                    </div>
                    <a
                        href="#"
                        className="bg-[#030303] text-white px-8 py-4 rounded-2xl font-bold hover:bg-black/80 transition-all shadow-lg shadow-black/5"
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
