import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    FiHeart, FiHome, FiUser, FiActivity, FiLogOut,
    FiDroplet, FiCalendar, FiAward, FiClock
} from 'react-icons/fi';

const DonorDashboard = () => {
    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:4000/donor/verify', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `${token}`,
            },
        }).then((response) => {
            if (response.status === 200) {
                return response.json();
            } else {
                alert('You are not authorized to view this page');
                window.location.href = '/';
            }
        });
    }, []);

    const stats = [
        { icon: FiDroplet, label: 'Total Donations', value: '—', color: 'from-blood-red to-crimson', bg: 'bg-blood-red/10', iconColor: 'text-blood-red' },
        { icon: FiCalendar, label: 'Last Donation', value: '—', color: 'from-navy to-navy-light', bg: 'bg-navy/10', iconColor: 'text-navy-light' },
        { icon: FiAward, label: 'Lives Impacted', value: '—', color: 'from-purple-600 to-purple-800', bg: 'bg-purple-500/10', iconColor: 'text-purple-400' },
        { icon: FiClock, label: 'Next Eligible', value: '—', color: 'from-green-600 to-green-800', bg: 'bg-green-500/10', iconColor: 'text-green-400' },
    ];

    const sidebarLinks = [
        { icon: FiHome, label: 'Dashboard', active: true, href: '/donor/dashboard' },
        { icon: FiUser, label: 'My Profile', active: false, href: '#' },
        { icon: FiActivity, label: 'Donations', active: false, href: '#' },
        { icon: FiCalendar, label: 'Schedule', active: false, href: '#' },
    ];

    return (
        <div className="min-h-screen flex pt-16" style={{ background: '#0a0f1e' }}>
            {/* Sidebar */}
            <motion.aside
                initial={{ x: -80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="hidden lg:flex flex-col w-64 border-r border-white/10 p-6 fixed top-16 bottom-0"
                style={{ background: 'rgba(8,10,20,0.9)' }}
            >
                {/* Avatar */}
                <div className="flex flex-col items-center py-6 mb-6 border-b border-white/10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center mb-3">
                        <FiUser size={28} className="text-white" />
                    </div>
                    <div className="text-white font-semibold text-sm">Donor Account</div>
                    <div className="text-gray-500 text-xs mt-1">Active Member</div>
                    <div className="mt-2 flex items-center gap-1 text-green-400 text-xs">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        Available to Donate
                    </div>
                </div>

                {/* Nav */}
                <nav className="flex-1 space-y-1">
                    {sidebarLinks.map(({ icon: Icon, label, active, href }) => (
                        <a
                            key={label}
                            href={href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${active
                                    ? 'bg-blood-red/20 text-blood-red border border-blood-red/30'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <Icon size={18} />
                            {label}
                        </a>
                    ))}
                </nav>

                <button
                    onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 mt-auto"
                >
                    <FiLogOut size={18} />
                    Sign Out
                </button>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 lg:ml-64 p-6 md:p-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                        <FiDroplet className="text-blood-red" size={14} />
                        Donor Dashboard
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-white">Welcome Back, Hero 👋</h1>
                    <p className="text-gray-400 mt-1">Here's an overview of your donation activity and profile.</p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                    {stats.map(({ icon: Icon, label, value, bg, iconColor }, i) => (
                        <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -4 }}
                            className="glass-card p-6 transition-all duration-300 hover:border-blood-red/30"
                        >
                            <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                                <Icon className={iconColor} size={20} />
                            </div>
                            <div className="text-2xl font-black text-white mb-1">{value}</div>
                            <div className="text-gray-400 text-sm">{label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Info Card */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="glass-card p-6"
                    >
                        <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                            <FiHeart className="text-blood-red" />
                            Donation Impact
                        </h2>
                        <div className="space-y-4">
                            {[
                                { label: 'Every pint you donate', value: 'Can save up to 3 lives', color: 'bg-blood-red' },
                                { label: 'Donation takes only', value: '8–10 minutes', color: 'bg-navy-light' },
                                { label: 'You can donate again in', value: '56 days', color: 'bg-purple-500' },
                            ].map(({ label, value, color }) => (
                                <div key={label} className="flex items-center gap-4">
                                    <div className={`w-2 h-8 rounded-full ${color} flex-shrink-0`} />
                                    <div>
                                        <div className="text-gray-400 text-xs">{label}</div>
                                        <div className="text-white font-semibold text-sm">{value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="glass-card p-6"
                    >
                        <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                            <FiActivity className="text-blood-red" />
                            Quick Actions
                        </h2>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-blood-red/30 transition-all duration-200 text-left group">
                                <div>
                                    <div className="text-white text-sm font-medium">Update Profile</div>
                                    <div className="text-gray-500 text-xs">Edit your donor information</div>
                                </div>
                                <FiUser className="text-gray-500 group-hover:text-blood-red transition-colors" size={18} />
                            </button>
                            <button
                                onClick={() => window.location.href = '/donor/login'}
                                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-blood-red/30 transition-all duration-200 text-left group"
                            >
                                <div>
                                    <div className="text-white text-sm font-medium">View Donation History</div>
                                    <div className="text-gray-500 text-xs">Track your contributions</div>
                                </div>
                                <FiDroplet className="text-gray-500 group-hover:text-blood-red transition-colors" size={18} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default DonorDashboard;