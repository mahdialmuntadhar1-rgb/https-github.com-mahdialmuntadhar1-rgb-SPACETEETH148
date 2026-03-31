import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import { Sparkles, User as UserIcon, LogOut, LayoutDashboard, ChevronDown } from './icons';
import { useTranslations } from '../hooks/useTranslations';
import { LanguageSelector } from './LanguageSelector';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
    isLoggedIn: boolean;
    user: User | null;
    onSignIn: () => void;
    onSignOut: () => void;
    onDashboard: () => void;
    onHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn, user, onSignIn, onSignOut, onDashboard, onHome }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { t } = useTranslations();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                isScrolled 
                ? 'py-3 backdrop-blur-xl bg-white/80 border-b border-black/5 shadow-sm' 
                : 'py-6 bg-transparent border-transparent'
            }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <motion.button 
                    onClick={onHome} 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center gap-2.5 text-xl md:text-2xl font-black text-text-main tracking-tighter"
                >
                    <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-secondary group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-primary/20">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="flex items-center">
                        Iraq<span className="text-primary group-hover:text-secondary transition-colors duration-500">Compass</span>
                    </span>
                </motion.button>

                <nav className="flex items-center gap-3 md:gap-6 rtl:flex-row-reverse">
                    <div className="hidden lg:flex items-center gap-6 mr-2">
                        {['home', 'explore', 'community', 'deals'].map((item) => (
                            <button 
                                key={item}
                                className="text-[10px] font-bold uppercase tracking-widest text-text-muted hover:text-primary transition-colors duration-300"
                            >
                                {t(`nav.${item}`) || item}
                            </button>
                        ))}
                    </div>

                    <LanguageSelector />
                    
                    {isLoggedIn && user ? (
                        <div className="relative">
                            <button 
                                onClick={() => setDropdownOpen(!dropdownOpen)} 
                                className={`flex items-center gap-3 p-1 rounded-xl transition-all duration-300 border ${
                                    dropdownOpen 
                                    ? 'bg-primary/5 border-primary/20 shadow-md' 
                                    : 'bg-white hover:bg-slate-50 border-black/5 shadow-sm'
                                }`}
                            >
                                <img 
                                    src={user.avatar} 
                                    alt={user.name} 
                                    className="w-8 h-8 rounded-lg object-cover" 
                                />
                                <div className="hidden md:block text-start pr-2">
                                    <p className="text-text-main font-bold text-[10px] leading-none">{user.name}</p>
                                </div>
                                <ChevronDown className={`w-3 h-3 text-text-muted transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {dropdownOpen && (
                                    <>
                                        <div 
                                            className="fixed inset-0 z-[-1]" 
                                            onClick={() => setDropdownOpen(false)} 
                                        />
                                        <motion.div 
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute end-0 mt-2 w-64 bg-white border border-black/5 rounded-2xl shadow-xl p-2 overflow-hidden"
                                        >
                                            <div className="px-4 py-3 mb-2 border-b border-black/5 bg-slate-50 rounded-xl">
                                                <p className="text-[9px] text-text-muted font-bold uppercase tracking-wider mb-1">{t('header.account') || 'Account'}</p>
                                                <p className="text-text-main font-bold truncate text-xs">{user.email}</p>
                                            </div>
                                            
                                            <div className="space-y-0.5">
                                                <button 
                                                    onClick={() => { onDashboard(); setDropdownOpen(false); }} 
                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-main hover:bg-primary/5 hover:text-primary transition-all duration-200 group"
                                                >
                                                    <LayoutDashboard className="w-4 h-4 opacity-40 group-hover:opacity-100" />
                                                    <span className="font-bold text-[10px] uppercase tracking-widest">{t('header.dashboard')}</span>
                                                </button>
                                                
                                                <button 
                                                    onClick={() => { onSignOut(); setDropdownOpen(false); }} 
                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50/50 transition-all duration-200 group"
                                                >
                                                    <LogOut className="w-4 h-4 opacity-40 group-hover:opacity-100" />
                                                    <span className="font-bold text-[10px] uppercase tracking-widest">{t('header.logout')}</span>
                                                </button>
                                            </div>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <motion.button 
                            onClick={onSignIn} 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20 transition-all duration-300 flex items-center gap-2"
                        >
                            <UserIcon className="w-3.5 h-3.5" /> 
                            <span className="hidden sm:inline">{t('header.signIn')}</span>
                        </motion.button>
                    )}
                </nav>
            </div>
        </header>
    );
}

