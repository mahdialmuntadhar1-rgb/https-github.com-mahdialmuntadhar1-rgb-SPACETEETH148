import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, CheckCircle, Loader2 } from './icons';
import { GlassCard } from './GlassCard';
import { useTranslations } from '../hooks/useTranslations';
import { motion, AnimatePresence } from 'motion/react';
import type { Post } from '../types';

interface SocialFeedProps {
    posts: Post[];
    isLoading?: boolean;
    isLoggedIn?: boolean;
    onLike?: (postId: string) => void;
    onComment?: (postId: string) => void;
    onShare?: (postId: string) => void;
    hasMore?: boolean;
    onLoadMore?: () => void;
}

export const SocialFeed: React.FC<SocialFeedProps> = ({ 
    posts, 
    isLoading, 
    isLoggedIn, 
    onLike, 
    onComment, 
    onShare,
    hasMore = true,
    onLoadMore
}) => {
    const { t, lang } = useTranslations();
    const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
    const [isMoreLoading, setIsMoreLoading] = useState(false);

    const handleLoadMore = async () => {
        if (onLoadMore) {
            setIsMoreLoading(true);
            await onLoadMore();
            setIsMoreLoading(false);
        }
    };

    const handleLike = (postId: string) => {
        const newLikedPosts = new Set(likedPosts);
        if (newLikedPosts.has(postId)) {
            newLikedPosts.delete(postId);
        } else {
            newLikedPosts.add(postId);
        }
        setLikedPosts(newLikedPosts);
        onLike?.(postId);
    };

    if (isLoading) {
        return (
            <div className="space-y-6 max-w-2xl mx-auto">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-6 animate-pulse">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-full bg-white/10" />
                            <div className="space-y-2 flex-1">
                                <div className="w-32 h-4 bg-white/10 rounded" />
                                <div className="w-20 h-3 bg-white/10 rounded" />
                            </div>
                        </div>
                        <div className="w-full h-4 bg-white/10 rounded mb-2" />
                        <div className="w-2/3 h-4 bg-white/10 rounded mb-4" />
                        <div className="w-full aspect-video bg-white/10 rounded-2xl" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-4 max-w-lg mx-auto">
            <AnimatePresence mode="popLayout">
                {posts.length === 0 ? (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-12 text-center backdrop-blur-xl bg-white/50 rounded-2xl border border-black/5 shadow-sm"
                    >
                        <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                            <MessageCircle className="w-8 h-8 text-primary/20" />
                        </div>
                        <h3 className="text-text-main font-bold text-lg mb-1">{t('social.noPostsTitle')}</h3>
                        <p className="text-text-muted text-sm max-w-xs mx-auto">
                            {t('social.noPostsDesc')}
                        </p>
                    </motion.div>
                ) : (
                    posts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20px" }}
                            transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
                        >
                            <GlassCard className="p-0 overflow-hidden border-black/5 hover:border-primary/20 transition-all duration-300 group bg-white shadow-md rounded-2xl">
                                {/* Header */}
                                <div className="p-4 flex items-center justify-between border-b border-black/5">
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <img 
                                                src={post.businessAvatar} 
                                                alt={post.businessName} 
                                                className="w-10 h-10 rounded-full border border-black/5 object-cover" 
                                            />
                                            {post.isVerified && (
                                                <div className="absolute -bottom-0.5 -right-0.5 z-20 bg-primary rounded-full p-0.5 border border-white">
                                                    <CheckCircle className="w-2.5 h-2.5 text-white" />
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-text-main text-sm tracking-tight flex items-center gap-1.5">
                                                {post.businessName}
                                                {post.isVerified && <CheckCircle className="w-3 h-3 text-primary" />}
                                            </h3>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1 h-1 rounded-full bg-green-500" />
                                                <p className="text-[9px] font-bold uppercase tracking-wider text-text-muted">
                                                    {post.createdAt.toLocaleDateString(lang === 'en' ? 'en-US' : lang === 'ar' ? 'ar-IQ' : 'ku-Arab-IQ', { 
                                                        month: 'short', 
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="p-2 rounded-lg hover:bg-black/5 text-text-muted transition-colors">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Content */}
                                <div className="px-4 py-3">
                                    <p className="text-text-main text-sm leading-relaxed font-medium line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                                        {post.caption}
                                    </p>
                                </div>

                                {/* Image */}
                                {post.imageUrl && (
                                    <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                                        <img 
                                            src={post.imageUrl} 
                                            alt="Post content" 
                                            className="w-full h-full object-cover" 
                                        />
                                    </div>
                                )}

                                {/* Footer / Actions */}
                                <div className="px-3 py-2 flex items-center justify-between bg-slate-50/50 border-t border-black/5">
                                    <div className="flex items-center gap-2">
                                        <button 
                                            onClick={() => isLoggedIn && handleLike(post.id)}
                                            disabled={!isLoggedIn}
                                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 ${!isLoggedIn ? 'opacity-30' : likedPosts.has(post.id) ? 'text-accent bg-accent/5' : 'text-text-muted hover:text-accent hover:bg-accent/5'}`}
                                        >
                                            <Heart className={`w-5 h-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                                            <span className="text-xs font-bold">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                                        </button>
                                        <button 
                                            onClick={() => isLoggedIn && onComment?.(post.id)}
                                            disabled={!isLoggedIn}
                                            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 ${!isLoggedIn ? 'opacity-30' : 'text-text-muted hover:text-primary hover:bg-primary/5'}`}
                                        >
                                            <MessageCircle className="w-5 h-5" />
                                            <span className="text-xs font-bold">{t('social.comments')}</span>
                                        </button>
                                    </div>
                                    <button 
                                        onClick={() => onShare?.(post.id)}
                                        className="p-2 rounded-lg text-text-muted hover:text-secondary hover:bg-secondary/5 transition-all duration-200"
                                    >
                                        <Share2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))
                )}
            </AnimatePresence>

            {/* Load More Section */}
            {posts.length > 0 && (
                <div className="pt-8 pb-20 text-center">
                    {hasMore ? (
                        <button
                            onClick={handleLoadMore}
                            disabled={isMoreLoading}
                            className="w-full py-4 rounded-2xl bg-white border border-black/5 text-text-main font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-slate-50 active:scale-95 disabled:opacity-50"
                        >
                            <div className="flex items-center justify-center gap-3">
                                {isMoreLoading ? (
                                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                                ) : (
                                    <span>{t('social.loadMore') || 'Load more'}</span>
                                )}
                            </div>
                        </button>
                    ) : (
                        <p className="text-text-muted text-[10px] font-bold uppercase tracking-widest">
                            {t('social.endOfList') || 'End of pulse'}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

