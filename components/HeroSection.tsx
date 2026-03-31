import React from 'react';
import { heroSlides, translations } from '../constants';
import { useTranslations } from '../hooks/useTranslations';
import { Sparkles } from './icons';
import { motion, AnimatePresence } from 'motion/react';
import { FeaturedBusinesses } from './FeaturedBusinesses';

interface HeroSectionProps {
    onExplore?: () => void;
    onBusinessClick?: (business: any) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onBusinessClick }) => {
    const [activeSlide, setActiveSlide] = React.useState(0);
    const [activeSlogan, setActiveSlogan] = React.useState(0);
    const { t } = useTranslations();

    const slogans = React.useMemo(() => {
        return {
            en: translations.en.hero.slogans?.[0] || "See what’s happening in your city",
            ar: translations.ar.hero.slogans?.[0] || "شوف شنو صاير بمدينتك",
            ku: translations.ku.hero.slogans?.[0] || "بزانە چی لە شارەکەتدا ڕوودەدات"
        };
    }, []);

    return (
        <section className="relative min-h-[70vh] md:min-h-[85vh] w-full overflow-hidden flex flex-col justify-center items-center">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <img 
                        src={heroSlides[activeSlide].image} 
                        alt={t(heroSlides[activeSlide].titleKey)} 
                        className="absolute inset-0 w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-dark-bg"></div>
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 container mx-auto px-4 text-center pt-16 pb-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeSlide}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="max-w-4xl mx-auto"
                    >
                        {/* Multilingual Slogan Stack */}
                        <div className="mb-6 flex flex-col items-center gap-2">
                            <motion.div 
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col items-center gap-1 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg"
                            >
                                <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold tracking-wider text-primary uppercase">
                                    <Sparkles className="w-3 h-3" />
                                    <span>{slogans.en}</span>
                                </div>
                                <div className="text-xs md:text-sm font-bold text-secondary font-arabic" dir="rtl">
                                    {slogans.ar}
                                </div>
                                <div className="text-[10px] md:text-xs font-medium text-accent/80 font-arabic" dir="rtl">
                                    {slogans.ku}
                                </div>
                            </motion.div>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-4 text-white tracking-tight leading-tight uppercase">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent drop-shadow-xl">
                                {t(heroSlides[activeSlide].titleKey)}
                            </span>
                        </h1>
                        <p className="text-base md:text-xl text-white/90 mb-8 max-w-2xl mx-auto font-medium leading-relaxed">
                            {t(heroSlides[activeSlide].subtitleKey)}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 justify-center mb-12">
                            <button 
                                onClick={onExplore}
                                className="group relative px-8 py-3.5 rounded-xl bg-primary text-white font-bold uppercase tracking-wider overflow-hidden transition-all duration-300 hover:shadow-glow-primary hover:scale-105 active:scale-95 text-sm"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                <span className="relative z-10 flex items-center gap-2">
                                    {t('actions.exploreBusinesses') || 'Explore'}
                                    <motion.span animate={{ x: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
                                </span>
                            </button>
                            <button 
                                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                                className="px-8 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/20 transition-all duration-300 active:scale-95 text-sm"
                            >
                                {t('actions.whatsHappening') || "Pulse"}
                            </button>
                        </div>

                        {/* Mini Stats Row */}
                        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto pt-8 border-t border-white/10">
                            {[
                                { label: t('stats.businesses') || 'Businesses', value: '12K+' },
                                { label: t('stats.cities') || 'Cities', value: '18' },
                                { label: t('stats.categories') || 'Categories', value: '45+' }
                            ].map((stat, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="text-center"
                                >
                                    <div className="text-xl md:text-3xl font-black text-white mb-1">{stat.value}</div>
                                    <div className="text-[8px] md:text-[10px] uppercase tracking-widest text-white/50 font-bold">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
            
            {/* Slide Progress Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 items-center">
                {heroSlides.map((_, index) => (
                    <button 
                        key={index} 
                        onClick={() => setActiveSlide(index)} 
                        className={`h-1 transition-all duration-500 rounded-full ${activeSlide === index ? 'w-8 bg-primary' : 'w-4 bg-white/20'}`} 
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};
    );
};
