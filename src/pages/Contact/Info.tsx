import React, { useState, useEffect } from 'react';
import { motion, animate } from 'framer-motion';
import TitleIconCapsule from '../../components/ui/TitleIconCapsule';
import { SITE_CONTACT } from '@/constants/site';

const contactIcons = [
    { icon: 'mail', color: 'text-primary' },
    { icon: 'chat', color: 'text-secondary' },
    { icon: 'call', color: 'text-primary' },
    { icon: 'auto_awesome', color: 'text-secondary' },
];

const contactInfo = [
    {
        title: "Email Us",
        value: SITE_CONTACT.email,
        href: SITE_CONTACT.mailto,
        icon: "mail",
        color: "blue"
    },
    {
        title: "Call Us",
        items: SITE_CONTACT.phones.map((p) => ({ value: p.display, href: p.href })),
        icon: "call",
        color: "blue"
    },
    {
        title: "Office",
        value: SITE_CONTACT.location,
        href: "https://maps.app.goo.gl/8CFaaPxF1kfkNXsB7",
        icon: "location_on",
        color: "orange"
    }
];

const CountUp: React.FC<{ val: number }> = ({ val }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const controls = animate(0, val, {
            duration: 2,
            ease: "easeOut",
            onUpdate: (value) => setCount(Math.floor(value)),
        });
        return () => controls.stop();
    }, [val]);
    return <>{count.toLocaleString()}</>;
};

const ContactInfo: React.FC = () => {
    const [isAvatarHovered, setIsAvatarHovered] = useState(false);
    return (
        <div>
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex justify-start mb-6"
            >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-300 shadow-sm backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        Available for New Projects
                    </span>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-neutral-900/60 backdrop-blur-md mb-4 shadow-sm"
            >
                <span className="text-primary font-semibold uppercase text-xs tracking-wider flex items-center gap-1.5">
                    <span className="material-symbols-rounded text-sm">mail</span> Contact Us
                </span>
            </motion.div>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight leading-tight"
            >
                Let's Start a{' '}
                <TitleIconCapsule icons={contactIcons} delay={0} />{' '}
                <span className="text-primary">Conversation</span>
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-base md:text-lg text-slate-600 dark:text-neutral-400 mb-8 md:mb-10 leading-relaxed max-w-xl font-normal"
            >
                Ready to take your business to the next level? Fill out the form or send us an email, and <span className="text-secondary">we'll get back to you within 24 hours.</span>
            </motion.p>

            <div className="space-y-6">
                {contactInfo.map((info, i) => (
                    <div key={i} className="flex items-center gap-3 group">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${info.color === 'blue'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-secondary/20 text-amber-700'
                            }`}>
                            <span className="material-symbols-rounded text-[18px]">{info.icon}</span>
                        </div>
                        <div>
                            <h3 className="text-[10px] md:text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-0.5">{info.title}</h3>
                            {'items' in info && info.items ? (
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                    {info.items.map((item, idx) => (
                                        <React.Fragment key={item.href}>
                                            {idx > 0 && <span className="text-slate-300 dark:text-neutral-600">/</span>}
                                            <a
                                                href={item.href}
                                                className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-primary dark:hover:text-secondary transition-colors duration-300"
                                            >
                                                {item.value}
                                            </a>
                                        </React.Fragment>
                                    ))}
                                </div>
                            ) : (
                                <a
                                    href={info.href}
                                    target={info.title === "Office" ? "_blank" : undefined}
                                    rel={info.title === "Office" ? "noopener noreferrer" : undefined}
                                    className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-primary dark:hover:text-secondary transition-colors duration-300"
                                >
                                    {info.value}
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <motion.div
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.6 } }
                }}
                className="flex flex-row items-center justify-start gap-3 mt-6 pt-6 border-t border-slate-300 dark:border-slate-600"
            >
                <div
                    className="flex items-center h-10 cursor-pointer"
                    onMouseEnter={() => setIsAvatarHovered(true)}
                    onMouseLeave={() => setIsAvatarHovered(false)}
                >
                    {[
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                    ].map((src, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                marginLeft: i === 0 ? 0 : (isAvatarHovered ? -4 : -12),
                                zIndex: i,
                            }}
                            className="relative rounded-full border-2 border-[#FAFAFA] dark:border-slate-900 overflow-hidden w-8 h-8 shadow-sm"
                        >
                            <img loading="lazy" className="w-full h-full object-cover" src={src} alt={`Satisfied client ${i + 1}`} />
                        </motion.div>
                    ))}
                </div>
                <div>
                    <div className="flex gap-0.5 mb-0.5">
                        {[1, 2, 3, 4, 5].map((_, i) => (
                            <span key={i} className="material-symbols-rounded text-secondary text-[13px]">star</span>
                        ))}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Trusted by <CountUp val={10} />+ clients
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default ContactInfo;
