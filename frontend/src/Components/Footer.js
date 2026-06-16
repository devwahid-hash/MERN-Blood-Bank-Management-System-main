import React from 'react';
import { FiDroplet, FiMail, FiHeart, FiTwitter, FiFacebook, FiInstagram, FiPhone } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Footer = () => {
    const quickLinks = [
        { href: '/', label: 'Home' },
        { href: '/donor/signup', label: 'Become a Donor' },
        { href: '/donor/login', label: 'Donor Login' },
        { href: '/admin/login', label: 'Admin Portal' },
        { href: '/admin/signup', label: 'Admin Signup' },
    ];

    const socials = [
        { icon: FiTwitter, href: '#', label: 'Twitter' },
        { icon: FiFacebook, href: '#', label: 'Facebook' },
        { icon: FiInstagram, href: '#', label: 'Instagram' },
    ];

    return (
        <footer className="relative mt-24 border-t border-white/10" style={{ background: 'rgba(8,10,20,0.95)' }}>
            {/* Top gradient border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blood-red to-transparent opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* Brand Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center">
                                <FiDroplet className="text-white text-lg" />
                            </div>
                            <span className="font-bold text-xl text-white">
                                Life<span className="text-blood-red">Link</span>
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Connecting donors with those in need. Every drop of blood is a gift of life. Together, we can save millions of lives.
                        </p>
                        <div className="flex items-center gap-2 text-blood-red text-sm">
                            <FiHeart className="animate-pulse" />
                            <span className="text-gray-400">Saving lives, one donation at a time</span>
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-blood-red transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-blood-red/50 group-hover:bg-blood-red transition-colors" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Contact Us</h4>
                        <div className="space-y-3 mb-6">
                            <a href="mailto:support@lifelink.example" className="flex items-center gap-3 text-gray-400 text-sm hover:text-blood-red transition-colors group">
                                <FiMail className="text-blood-red group-hover:scale-110 transition-transform" />
                                support@lifelink.example
                            </a>
                            <a href="tel:+11234567890" className="flex items-center gap-3 text-gray-400 text-sm hover:text-blood-red transition-colors group">
                                <FiPhone className="text-blood-red group-hover:scale-110 transition-transform" />
                                +1 (123) 456-7890
                            </a>
                        </div>
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Follow Us</p>
                            <div className="flex items-center gap-3">
                                {socials.map(({ icon: Icon, href, label }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        aria-label={label}
                                        className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-blood-red hover:border-blood-red/40 hover:bg-blood-red/10 transition-all duration-200"
                                    >
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5 px-4 py-5">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} LifeLink. All rights reserved.
                    </p>
                    <p className="text-gray-600 text-xs flex items-center gap-1">
                        Made by Talwasa Shah to save lives
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
