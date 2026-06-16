import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiShield, FiDroplet, FiArrowRight } from 'react-icons/fi';

const LoginAdmin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [adminstatus, setAdminStatus] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('http://localhost:4000/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            if (response.status === 200) {
                const data = await response.json();
                alert('Login Successful');
                setAdminStatus(true);
                localStorage.setItem('token', data.token);
                console.log(data.token);
            } else {
                alert('Invalid Credentials or Account does not exist');
            }
        } catch (error) {
            console.log('Error occurred while logging in');
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = (event) => {
        event.preventDefault();
        window.location.href = '/admin/signup';
    };

    return (
        <div className="min-h-screen flex pt-16">
            {/* Left Panel */}
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="hidden lg:flex flex-col justify-center items-center w-1/2 relative overflow-hidden p-12"
                style={{ background: 'linear-gradient(135deg, #0d0a0a 0%, #1a0505 50%, #0d1526 100%)' }}
            >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_30%_40%,rgba(230,57,70,0.2),transparent)]" />
                <div className="relative z-10 text-center max-w-sm">
                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center mx-auto mb-6 shadow-red-glow">
                            <FiShield size={40} className="text-white" />
                        </div>
                    </motion.div>
                    <h2 className="text-3xl font-black text-white mb-3">Admin Portal</h2>
                    <p className="text-gray-400 leading-relaxed">
                        Secure administrative access to manage donors, verify accounts, and oversee the entire blood donation network.
                    </p>
                    <div className="mt-8 grid grid-cols-1 gap-3">
                        {['Manage all donor accounts', 'Update donor information', 'Monitor platform activity'].map((feature) => (
                            <div key={feature} className="flex items-center gap-3 text-left glass-card px-4 py-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-blood-red flex-shrink-0" />
                                <span className="text-gray-300 text-sm">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Right Panel — Form */}
            <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="flex-1 flex flex-col justify-center items-center px-6 py-12"
                style={{ background: '#080c18' }}
            >
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="flex items-center gap-2 mb-10">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center">
                            <FiDroplet className="text-white" />
                        </div>
                        <span className="font-bold text-xl text-white">Life<span className="text-blood-red">Link</span></span>
                    </div>

                    <h1 className="text-3xl font-black text-white mb-2">Welcome back</h1>
                    <p className="text-gray-400 mb-8">Sign in to your administrator account</p>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Email */}
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400 uppercase tracking-widest font-medium">Email Address</label>
                            <div className="relative">
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                <input
                                    type="email"
                                    placeholder="admin@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-field pl-11"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400 uppercase tracking-widest font-medium">Password</label>
                            <div className="relative">
                                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field pl-11 pr-11"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                                >
                                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={loading}
                            className="btn-primary w-full flex items-center justify-center gap-2 py-4 mt-2"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>Sign In <FiArrowRight /></>
                            )}
                        </motion.button>
                    </form>

                    {/* Signup link */}
                    <div className="mt-6 text-center">
                        <span className="text-gray-400 text-sm">Don't have an account? </span>
                        <button
                            onClick={handleSignup}
                            className="text-blood-red text-sm font-semibold hover:underline"
                        >
                            Register as Admin
                        </button>
                    </div>

                    {/* Go to dashboard after login */}
                    {adminstatus && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6"
                        >
                            <button
                                onClick={() => window.location.href = '/admin/dashboard'}
                                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                            >
                                Go to Admin Dashboard <FiArrowRight />
                            </button>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default LoginAdmin;