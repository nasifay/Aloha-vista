import React from 'react';

interface ContactInfoCardProps {
    icon: React.ReactNode;
    title: string;
    content: React.ReactNode;
}

const ContactInfoCard = ({ icon, title, content }: ContactInfoCardProps) => {
    return (
        <div className="bg-white/95 backdrop-blur-md border border-white/30 rounded-xl p-6 group hover:shadow-lg transition-all duration-300">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-orange-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-brand-orange-600">
                        {icon}
                    </div>
                </div>
                <div className="flex-1">
                    <h4 className="text-lg font-semibold text-brand-navy-900 mb-2">
                        {title}
                    </h4>
                    <div className="text-brand-navy-700">
                        {content}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfoCard;
