import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiHeart, FiDroplet, FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const LoginDonor = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [donorstatus, setDonorStatus] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('http://localhost:4000/donor/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            if (response.status === 200) {
                const data = await response.json();
                alert('Login Successful');
                setDonorStatus(true);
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
        window.location.href = '/donor/signup';
    };

    return (
        <div className="min-h-screen flex pt-16">
            {/* Left Panel */}
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="hidden lg:flex flex-col justify-center items-center w-1/2 relative overflow-hidden p-12"
                style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #1a0508 60%, #0a0f1e 100%)' }}
            >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(230,57,70,0.18),transparent)]" />
                <div className="relative z-10 text-center max-w-sm">
                    <motion.div
                        animate={{ y: [0, -14, 0] }}
                        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        {/* SVG Blood Drop */}
                        <div className="w-28 h-28 mx-auto mb-6 flex items-center justify-center">
                            <svg viewBox="0 0 120 150" className="w-24 h-24">
                                <defs>
                                    <linearGradient id="dGrad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#E63946" />
                                        <stop offset="100%" stopColor="#C1121F" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M60 10 C60 10, 10 65, 10 95 A50 50 0 0 0 110 95 C110 65, 60 10, 60 10Z"
                                    fill="url(#dGrad)"
                                />
                                <text x="60" y="105" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">♥</text>
                            </svg>
                        </div>
                    </motion.div>
                    <h2 className="text-3xl font-black text-white mb-3">Donor Portal</h2>
                    <p className="text-gray-400 leading-relaxed mb-8">
                        Access your donor profile and help connect with those who need your blood type most.
                    </p>
                    {/* Impact stats */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { value: '1 Pint', label: 'Can save up to 3 lives' },
                            { value: '56 Days', label: 'Wait between donations' },
                            { value: '10 Min', label: 'Donation time' },
                            { value: '100%', label: 'Voluntary & safe' },
                        ].map(({ value, label }) => (
                            <div key={label} className="glass-card p-3 text-left">
                                <div className="text-blood-red font-bold text-sm">{value}</div>
                                <div className="text-gray-500 text-xs mt-0.5">{label}</div>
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

                    <h1 className="text-3xl font-black text-white mb-2">Welcome back, Hero</h1>
                    <p className="text-gray-400 mb-8">Sign in to your donor account</p>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Email */}
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400 uppercase tracking-widest font-medium">Email Address</label>
                            <div className="relative">
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                <input
                                    type="email"
                                    placeholder="donor@example.com"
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
                                <><FiHeart /> Sign In</>
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-6 text-center">
                        <span className="text-gray-400 text-sm">New here? </span>
                        <button
                            onClick={handleSignup}
                            className="text-blood-red text-sm font-semibold hover:underline"
                        >
                            Register as Donor
                        </button>
                    </div>

                    {donorstatus && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6"
                        >
                            <button
                                onClick={() => window.location.href = '/donor/dashboard'}
                                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                            >
                                <FiCheckCircle /> Go to Donor Dashboard <FiArrowRight />
                            </button>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default LoginDonor;