import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { motion } from 'framer-motion';
import {
    FiDroplet, FiHeart, FiUsers, FiArrowRight,
    FiShield, FiActivity, FiCheckCircle, FiClock
} from 'react-icons/fi';

/* --- Animated counter hook --- */
const useCounter = (end, duration = 2500, start = false) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!start) return;
        let startTime = null;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [end, duration, start]);
    return count;
};

/* --- Blood Group Card --- */
const BloodGroupCard = ({ group, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
        whileHover={{ y: -6, scale: 1.05 }}
        className="relative group cursor-pointer"
    >
        <div className="glass-card p-6 text-center transition-all duration-300 group-hover:border-blood-red/50 group-hover:shadow-red-glow overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blood-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
                <div className="text-3xl font-black text-blood-red mb-1 group-hover:scale-110 transition-transform duration-300">
                    {group}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">Blood Type</div>
            </div>
        </div>
    </motion.div>
);

/* --- Stat Card with animated counter --- */
const StatCard = ({ icon: Icon, value, label, suffix = '+', color, delay, animate }) => {
    const count = useCounter(value, 2500, animate);
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -4 }}
            className="glass-card p-8 text-center group cursor-pointer transition-all duration-300 hover:border-blood-red/30"
        >
            <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="text-white text-2xl" />
            </div>
            <div className="text-4xl font-black text-white mb-1">
                {count.toLocaleString()}{suffix}
            </div>
            <div className="text-gray-400 text-sm font-medium">{label}</div>
        </motion.div>
    );
};

const Home = () => {
    const [statsVisible, setStatsVisible] = useState(false);
    const statsRef = useRef(null);
    const [realtimeStats, setRealtimeStats] = useState({
        registeredDonors: 10482,
        availableDonors: 1247,
        livesSavedThisYear: 3892,
        activeDonors: 1247
    })

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
            { threshold: 0.2 }
        );
        if (statsRef.current) observer.observe(statsRef.current);
        return () => observer.disconnect();
    }, []);

    // Realtime socket + initial fetch for stats
    useEffect(() => {
        const backend = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000'
        const socket = io(backend)
        socket.on('connect', () => console.log('Stats socket connected', socket.id))
        socket.on('stats', (data) => {
            // server may send {stats: {...}} or a plain object
            const payload = data && data.stats ? data.stats : data
            setRealtimeStats(prev => ({ ...prev, ...payload }))
        })

        // initial fetch
        fetch(`${backend}/donor/stats`)
            .then(r => r.json())
            .then(d => {
                const payload = d && d.stats ? d.stats : d
                if (payload) setRealtimeStats(prev => ({ ...prev, ...payload }))
            }).catch(() => {})

        return () => socket.disconnect()
    }, [])

    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

    const steps = [
        { icon: FiCheckCircle, title: 'Register', desc: 'Create your donor profile in minutes with a simple, secure sign-up process.', color: 'bg-green-500/20 text-green-400' },
        { icon: FiActivity, title: 'Get Matched', desc: 'Our system intelligently matches you with patients who need your blood type.', color: 'bg-blue-500/20 text-blue-400' },
        { icon: FiHeart, title: 'Save Lives', desc: 'Donate blood and directly impact the lives of those in critical need.', color: 'bg-blood-red/20 text-blood-red' },
    ];

    return (
        <div className="overflow-x-hidden">
            {/* ============================================================
          HERO SECTION
      ============================================================ */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
                {/* Background */}
                <div className="absolute inset-0 bg-hero-gradient" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(230,57,70,0.15),transparent)]" />
                {/* Floating orbs */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-20 right-20 w-72 h-72 rounded-full bg-blood-red/10 blur-3xl pointer-events-none"
                />
                <motion.div
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    className="absolute bottom-40 left-10 w-96 h-96 rounded-full bg-navy/30 blur-3xl pointer-events-none"
                />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
                    {/* Left: Text */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blood-red/10 border border-blood-red/20 text-blood-red text-xs font-semibold uppercase tracking-widest mb-6">
                                <FiDroplet className="animate-pulse" />
                                Blood Donation Platform
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
                                Every Drop{' '}
                                <span className="bg-gradient-to-r from-blood-red to-crimson bg-clip-text text-transparent">
                                    Saves
                                </span>{' '}
                                A Life
                            </h1>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
                                Join thousands of heroes who donate blood and save lives every day. Our platform connects generous donors with patients in critical need — securely, swiftly, and seamlessly.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => window.location.href = '/donor/signup'}
                                    className="btn-primary flex items-center gap-2 text-base"
                                >
                                    <FiHeart />
                                    Become a Donor
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => window.location.href = '/admin/login'}
                                    className="btn-secondary flex items-center gap-2 text-base"
                                >
                                    Admin Login
                                    <FiArrowRight />
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Floating trust badges */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.9 }}
                            className="flex items-center gap-6 mt-10"
                        >
                            {[
                                { icon: FiShield, label: 'Secure & Verified' },
                                { icon: FiClock, label: '24/7 Available' },
                                { icon: FiUsers, label: '10,000+ Donors' },
                            ].map(({ icon: Icon, label }) => (
                                <div key={label} className="flex items-center gap-2 text-gray-500 text-xs">
                                    <Icon className="text-blood-red" size={14} />
                                    {label}
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: Hero visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative hidden md:block"
                    >
                        {/* Main visual card */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                            className="glass-card p-8 relative"
                        >
                            {/* SVG blood drop illustration */}
                            <svg viewBox="0 0 200 240" className="w-48 h-48 mx-auto mb-4" fill="none">
                                <defs>
                                    <linearGradient id="dropGrad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#E63946" />
                                        <stop offset="100%" stopColor="#C1121F" />
                                    </linearGradient>
                                    <filter id="glow">
                                        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
                                    </filter>
                                </defs>
                                <path
                                    d="M100 20 C100 20, 30 100, 30 150 A70 70 0 0 0 170 150 C170 100, 100 20, 100 20Z"
                                    fill="url(#dropGrad)"
                                    filter="url(#glow)"
                                    opacity="0.95"
                                />
                                <path
                                    d="M100 28 C100 28, 38 105, 38 150 A62 62 0 0 0 90 210"
                                    stroke="rgba(255,255,255,0.2)"
                                    strokeWidth="3"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <text x="100" y="165" textAnchor="middle" fill="white" fontSize="28" fontWeight="900" fontFamily="Inter">♥</text>
                            </svg>
                            <p className="text-center text-white font-semibold text-lg">Give Blood. Give Life.</p>
                            <p className="text-center text-gray-400 text-sm mt-1">One donation saves up to 3 lives</p>
                        </motion.div>

                        {/* Floating stat pill */}
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                            className="absolute -top-4 -right-4 glass-card px-4 py-2 flex items-center gap-2 border-blood-red/30"
                        >
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-xs text-white font-medium">1,247 Active Donors</span>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                            className="absolute -bottom-4 -left-4 glass-card px-4 py-2 flex items-center gap-2"
                        >
                            <FiHeart className="text-blood-red" size={14} />
                            <span className="text-xs text-white font-medium">3,892 Lives Saved</span>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ============================================================
          STATS SECTION
      ============================================================ */}
            <section ref={statsRef} className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="section-title">Making a Real Impact</h2>
                    <p className="section-subtitle">Numbers that tell the story of lives changed</p>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <StatCard icon={FiUsers} value={realtimeStats.registeredDonors || 0} label="Total Registered Donors" color="bg-gradient-to-br from-blood-red to-crimson" delay={0} animate={statsVisible} />
                    <StatCard icon={FiActivity} value={realtimeStats.livesSavedThisYear || 0} label="Lives Saved This Year" suffix="" color="bg-gradient-to-br from-navy to-navy-light" delay={0.15} animate={statsVisible} />
                    <StatCard icon={FiHeart} value={realtimeStats.availableDonors || 0} label="Available Donors Now" color="bg-gradient-to-br from-purple-600 to-purple-800" delay={0.3} animate={statsVisible} />
                </div>
            </section>

            {/* ============================================================
          BLOOD GROUPS SECTION
      ============================================================ */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_50%_50%,rgba(230,57,70,0.05),transparent)]" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="section-title">All Blood Types Welcome</h2>
                        <p className="section-subtitle">Every blood type is needed — see which donors we're looking for right now</p>
                    </motion.div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
                        {bloodGroups.map((group, i) => (
                            <BloodGroupCard key={group} group={group} delay={i * 0.08} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================================
          HOW IT WORKS
      ============================================================ */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="section-title">How It Works</h2>
                    <p className="section-subtitle">Three simple steps to start saving lives</p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connector line */}
                    <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blood-red/30 to-transparent" />
                    {steps.map(({ icon: Icon, title, desc, color }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            whileHover={{ y: -6 }}
                            className="glass-card p-8 text-center group transition-all duration-300 hover:border-blood-red/30"
                        >
                            <div className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                                <Icon size={26} />
                            </div>
                            <div className="text-xs text-blood-red font-bold uppercase tracking-widest mb-2">Step {i + 1}</div>
                            <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ============================================================
          CTA SECTION
      ============================================================ */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl p-12 text-center"
                    style={{ background: 'linear-gradient(135deg, rgba(230,57,70,0.2) 0%, rgba(29,53,87,0.4) 100%)' }}
                >
                    {/* border */}
                    <div className="absolute inset-0 rounded-3xl border border-blood-red/20" />
                    {/* glow orb */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blood-red/20 blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-navy/30 blur-3xl pointer-events-none" />

                    <div className="relative">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blood-red/10 border border-blood-red/20 text-blood-red text-xs font-semibold uppercase tracking-widest mb-6">
                            <FiHeart className="animate-pulse" />
                            Join the Movement
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Ready to Save a Life?
                        </h2>
                        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
                            Every 2 seconds someone needs blood. Register as a donor today and become someone's hero.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => window.location.href = '/donor/signup'}
                                className="btn-primary flex items-center gap-2 text-base px-8 py-4"
                            >
                                <FiHeart />
                                Register as Donor
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => window.location.href = '/donor/login'}
                                className="btn-secondary flex items-center gap-2 text-base px-8 py-4"
                            >
                                Donor Login
                                <FiArrowRight />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;