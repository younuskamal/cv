import React, { useState } from 'react';
import { GraduationCap, Brackets, Cpu, FileText, X, ExternalLink } from 'lucide-react';
import { ResumeData } from '../../types';

interface EducationSectionProps {
    data: ResumeData;
    cardClass: string;
    isPdfMode: boolean;
    isDarkMode: boolean;
}

const EducationSection: React.FC<EducationSectionProps> = ({ data, cardClass, isPdfMode, isDarkMode }) => {
    const [selectedCert, setSelectedCert] = useState<string | null>(null);

    return (
        <section id="education" className="mb-8 animate-fade-in-up animation-delay-300">
            <div className={`flex items-center gap-4 mb-8 px-2 mt-4 ${isPdfMode ? 'px-0 mt-0 mb-6' : ''}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isPdfMode ? 'text-slate-900 bg-transparent' : `${isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600 shadow-sm'}`}`}>
                    <GraduationCap size={24} />
                </div>
                <h2 className={`text-2xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{data.ui.sectionTitles.education}</h2>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${isPdfMode ? 'grid-cols-1 gap-0' : ''}`}>
                {data.education.map((edu, index) => (
                    <div key={index} className={`${cardClass} ${isPdfMode ? 'h-auto py-4 border-slate-100' : 'flex flex-col h-full hover:border-blue-200 group'}`}>
                        <div className="mb-6">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all ${isPdfMode ? 'hidden' : `${isDarkMode ? 'bg-slate-800 text-slate-400 group-hover:bg-blue-600 group-hover:text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white shadow-sm'}`}`}>
                                {edu.degree.toLowerCase().includes('computer') || edu.degree.toLowerCase().includes('programming') ? <Brackets size={24} /> : <Cpu size={24} />}
                            </div>
                            <h3 className={`text-lg font-extrabold leading-snug mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{edu.degree}</h3>
                            <p className={`text-sm font-bold opacity-80 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{edu.institution}</p>
                        </div>

                        <div className={`mt-auto pt-6 space-y-3 ${isPdfMode ? 'pt-2 border-0' : `border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-50'}`}`}>
                            {edu.keyValues.map((val, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${isPdfMode ? 'bg-slate-800' : 'bg-blue-400'}`}></div>
                                    <p className={`text-xs font-medium leading-relaxed opacity-90 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{val}</p>
                                </div>
                            ))}

                            {edu.certificateUrl && !isPdfMode && (
                                <div className="mt-4 pt-4">
                                    <button
                                        onClick={() => setSelectedCert(edu.certificateUrl || null)}
                                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all relative overflow-hidden group/btn ${isDarkMode
                                            ? 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
                                            : 'bg-blue-50 text-blue-600 hover:bg-blue-100 shadow-sm'
                                            }`}
                                    >
                                        <FileText size={14} className="group-hover/btn:scale-110 transition-transform" />
                                        {edu.certificateLabel || 'View Certificate'}
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:animate-shimmer" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Advanced PDF Viewer Modal */}
            {selectedCert && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-fade-in">
                    <div 
                        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
                        onClick={() => setSelectedCert(null)}
                    />
                    <div className={`relative w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} animate-scale-up`}>
                        {/* Modal Header */}
                        <div className={`flex items-center justify-between p-4 border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                                    <FileText size={18} />
                                </div>
                                <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{data.ui.sectionTitles.education} - Certificate</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <a 
                                    href={selectedCert} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className={`p-2 rounded-xl transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'}`}
                                    title="Open in new tab"
                                >
                                    <ExternalLink size={20} />
                                </a>
                                <button 
                                    onClick={() => setSelectedCert(null)}
                                    className={`p-2 rounded-xl transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'}`}
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>
                        
                        {/* PDF Viewport */}
                        <div className="w-full h-full bg-slate-100 dark:bg-slate-950">
                            <iframe 
                                src={`${selectedCert}#toolbar=0`} 
                                className="w-full h-full border-none"
                                title="Certificate Viewer"
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default EducationSection;
