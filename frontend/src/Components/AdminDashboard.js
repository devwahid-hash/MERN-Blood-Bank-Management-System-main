import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    FiShield, FiHome, FiUsers, FiEdit, FiLogOut,
    FiDroplet, FiActivity, FiBarChart2, FiSettings
} from 'react-icons/fi';

const AdminDashboard = () => {
    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:4000/admin/verify', {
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

    const handleUpdate = () => { window.location.href = '/admin/update'; };

    const stats = [
        { icon: FiUsers, label: 'Total Donors', value: '—', iconColor: 'text-blood-red', bg: 'bg-blood-red/10' },
        { icon: FiActivity, label: 'Active Donors', value: '—', iconColor: 'text-green-400', bg: 'bg-green-500/10' },
        { icon: FiDroplet, label: 'Blood Units', value: '—', iconColor: 'text-blue-400', bg: 'bg-blue-500/10' },
        { icon: FiBarChart2, label: 'This Month', value: '—', iconColor: 'text-purple-400', bg: 'bg-purple-500/10' },
    ];

    const sidebarLinks = [
        { icon: FiHome, label: 'Dashboard', active: true, href: '/admin/dashboard' },
        { icon: FiUsers, label: 'Manage Donors', active: false, href: '/admin/update' },
        { icon: FiBarChart2, label: 'Analytics', active: false, href: '#' },
        { icon: FiSettings, label: 'Settings', active: false, href: '#' },
    ];

    return (
        <div className="min-h-screen flex pt-16" style={{ background: '#0a0f1e' }}>
            {/* Sidebar */}
            <motion.aside
                initial={{ x: -80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="hidden lg:flex flex-col w-64 border-r border-white/10 p-6 fixed top-16 bottom-0"
                style={{ background: 'rgba(8,10,20,0.95)' }}
            >
                {/* Admin badge */}
                <div className="flex flex-col items-center py-6 mb-6 border-b border-white/10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center mb-3 shadow-red-glow">
                        <FiShield size={28} className="text-white" />
                    </div>
                    <div className="text-white font-semibold text-sm">Administrator</div>
                    <div className="text-gray-500 text-xs mt-1">Full Access</div>
                    <div className="mt-2 px-2 py-0.5 rounded-full bg-blood-red/20 text-blood-red text-xs border border-blood-red/30">
                        Admin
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
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
                >
                    <div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                            <FiShield className="text-blood-red" size={14} />
                            Admin Dashboard
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-white">Control Center</h1>
                        <p className="text-gray-400 mt-1">Manage donors, view reports, and perform account actions.</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleUpdate}
                        className="btn-primary flex items-center gap-2 whitespace-nowrap"
                    >
                        <FiEdit size={16} />
                        Manage Donors
                    </motion.button>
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
                            className="glass-card p-6 transition-all duration-300 hover:border-blood-red/30 cursor-pointer"
                        >
                            <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                                <Icon className={iconColor} size={20} />
                            </div>
                            <div className="text-2xl font-black text-white mb-1">{value}</div>
                            <div className="text-gray-400 text-sm">{label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Action Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="glass-card p-6"
                    >
                        <h2 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
                            <FiActivity className="text-blood-red" />
                            Quick Actions
                        </h2>
                        <div className="space-y-3">
                            {[
                                { label: 'Manage Donor Accounts', desc: 'Update, search, or remove donor profiles', icon: FiUsers, href: '/admin/update' },
                                { label: 'View All Donors', desc: 'Browse the complete donor registry', icon: FiDroplet, href: '/admin/update' },
                            ].map(({ label, desc, icon: Icon, href }) => (
                                <button
                                    key={label}
                                    onClick={() => window.location.href = href}
                                    className="w-full flex items-center justify-between px-4 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-blood-red/30 transition-all duration-200 text-left group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-lg bg-blood-red/15 flex items-center justify-center group-hover:bg-blood-red/25 transition-colors">
                                            <Icon className="text-blood-red" size={16} />
                                        </div>
                                        <div>
                                            <div className="text-white text-sm font-semibold">{label}</div>
                                            <div className="text-gray-500 text-xs">{desc}</div>
                                        </div>
                                    </div>
                                    <span className="text-gray-600 group-hover:text-blood-red transition-colors text-lg">→</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="glass-card p-6"
                    >
                        <h2 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
                            <FiShield className="text-blood-red" />
                            Platform Status
                        </h2>
                        <div className="space-y-4">
                            {[
                                { label: 'Backend API', status: 'Online', color: 'bg-green-400', textColor: 'text-green-400' },
                                { label: 'Database', status: 'Connected', color: 'bg-green-400', textColor: 'text-green-400' },
                                { label: 'Auth Service', status: 'Active', color: 'bg-blue-400', textColor: 'text-blue-400' },
                                { label: 'Donor Portal', status: 'Live', color: 'bg-green-400', textColor: 'text-green-400' },
                            ].map(({ label, status, color, textColor }) => (
                                <div key={label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                                    <span className="text-gray-400 text-sm">{label}</span>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${color} animate-pulse`} />
                                        <span className={`text-xs font-semibold ${textColor}`}>{status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;