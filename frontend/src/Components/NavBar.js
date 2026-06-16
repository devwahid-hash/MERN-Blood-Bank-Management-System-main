import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiDroplet } from 'react-icons/fi';

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/donor/login', label: 'Donor Login' },
        { to: '/donor/signup', label: 'Donor Signup' },
        { to: '/admin/login', label: 'Admin Login' },
        { to: '/admin/signup', label: 'Admin Signup' },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'backdrop-blur-xl border-b border-white/10 shadow-glass'
                    : 'backdrop-blur-md'
                }`}
            style={{ background: scrolled ? 'rgba(10,15,30,0.92)' : 'rgba(10,15,30,0.7)' }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <NavLink to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                            <FiDroplet className="text-white text-lg" />
                        </div>
                        <span className="font-bold text-lg text-white">
                            Life<span className="text-blood-red">Link</span>
                        </span>
                    </NavLink>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-blood-red/20 text-blood-red border border-blood-red/30'
                                        : 'text-gray-300 hover:text-white hover:bg-white/8'
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden border-t border-white/10 overflow-hidden"
                        style={{ background: 'rgba(10,15,30,0.98)' }}
                    >
                        <div className="px-4 py-3 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                            ? 'bg-blood-red/20 text-blood-red border border-blood-red/30'
                                            : 'text-gray-300 hover:text-white hover:bg-white/8'
                                        }`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default NavBar;