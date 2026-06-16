import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FiUser, FiCreditCard, FiPhone, FiMail, FiLock,
    FiMapPin, FiEye, FiEyeOff, FiDroplet, FiArrowRight, FiHeart
} from 'react-icons/fi';

const SignupDonor = () => {
    const [name, setName] = useState('');
    const [CNIC, setCnic] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [city, setCity] = useState('');
    const [status, setStatus] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSignup = async (event) => {
        event.preventDefault();
        setLoading(true);
        const userData = { name, CNIC, phone, email, password, city };
        try {
            const response = await fetch('http://localhost:4000/donor/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData),
            });
            if (response.status === 200) {
                alert('Donor Account created successfully!');
                setStatus(true);
            } else {
                alert('Error occurred while creating Donor Account. Account may already exist');
            }
        } catch (error) {
            console.log('Error occurred while signing up');
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => { window.location.href = '/donor/login'; };
    const handleBack = () => { window.location.href = '/'; };

    const fields = [
        { icon: FiUser, label: 'Full Name', type: 'text', placeholder: 'John Doe', value: name, setter: setName },
        { icon: FiCreditCard, label: 'CNIC', type: 'text', placeholder: '12345-1234567-1', value: CNIC, setter: setCnic, pattern: '\\d{5}-\\d{7}-\\d' },
        { icon: FiPhone, label: 'Phone Number', type: 'text', placeholder: '03001234567 (11-digit)', value: phone, setter: setPhone, pattern: '^\\d{11}$' },
        { icon: FiMail, label: 'Email Address', type: 'email', placeholder: 'donor@example.com', value: email, setter: setEmail },
        { icon: FiMapPin, label: 'City', type: 'text', placeholder: 'Your city', value: city, setter: setCity },
    ];

    return (
        <div className="min-h-screen flex pt-16">
            {/* Left Panel */}
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="hidden lg:flex flex-col justify-center items-center w-5/12 relative overflow-hidden p-12"
                style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #1a0508 60%, #0a0f1e 100%)' }}
            >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(230,57,70,0.18),transparent)]" />
                <div className="relative z-10 text-center max-w-xs">
                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center mx-auto mb-6 shadow-red-glow"
                    >
                        <FiHeart size={36} className="text-white" />
                    </motion.div>
                    <h2 className="text-3xl font-black text-white mb-3">Join as a Donor</h2>
                    <p className="text-gray-400 text-sm leading-relaxed mb-8">
                        Your decision to donate blood can give someone a second chance at life. Register now and become a hero.
                    </p>
                    <div className="space-y-3 text-left">
                        {['Free & quick registration', 'Be the hero someone needs', 'Manage your donations easily', 'Join a community of lifesavers'].map((item) => (
                            <div key={item} className="flex items-center gap-3 text-sm text-gray-300">
                                <div className="w-5 h-5 rounded-full bg-blood-red/20 border border-blood-red/40 flex items-center justify-center flex-shrink-0">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blood-red" />
                                </div>
                                {item}
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={handleBack}
                        className="mt-8 text-gray-500 text-sm hover:text-gray-300 transition-colors flex items-center gap-1 mx-auto"
                    >
                        ← Back to Home
                    </button>
                </div>
            </motion.div>

            {/* Right Panel — Form */}
            <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="flex-1 flex flex-col justify-center items-center px-6 py-12 overflow-y-auto"
                style={{ background: '#080c18' }}
            >
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blood-red to-crimson flex items-center justify-center">
                            <FiDroplet className="text-white" />
                        </div>
                        <span className="font-bold text-xl text-white">Life<span className="text-blood-red">Link</span></span>
                    </div>

                    <h1 className="text-3xl font-black text-white mb-1">Create Your Account</h1>
                    <p className="text-gray-400 mb-7 text-sm">Join thousands of donors saving lives every day</p>

                    <form onSubmit={handleSignup} className="space-y-4">
                        {fields.map(({ icon: Icon, label, type, placeholder, value, setter, pattern }) => (
                            <div key={label} className="space-y-1">
                                <label className="text-xs text-gray-400 uppercase tracking-widest font-medium">{label}</label>
                                <div className="relative">
                                    <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={15} />
                                    <input
                                        type={type}
                                        placeholder={placeholder}
                                        value={value}
                                        onChange={(e) => setter(e.target.value)}
                                        className="input-field pl-11"
                                        pattern={pattern}
                                    />
                                </div>
                            </div>
                        ))}

                        {/* Password separately with show/hide */}
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400 uppercase tracking-widest font-medium">Password</label>
                            <div className="relative">
                                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={15} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Create a strong password"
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
                                    {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                                </button>
                            </div>
                        </div>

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
                                <><FiHeart /> Register as Donor</>
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-5 text-center">
                        <span className="text-gray-400 text-sm">Already have an account? </span>
                        <button
                            onClick={handleNext}
                            className="text-blood-red text-sm font-semibold hover:underline"
                        >
                            Sign In
                        </button>
                    </div>

                    {status && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-5"
                        >
                            <button
                                onClick={handleNext}
                                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                            >
                                Account Created! Login Now <FiArrowRight />
                            </button>
                        </motion.div>
                    )}

                    <div className="mt-4 lg:hidden text-center">
                        <button onClick={handleBack} className="text-gray-500 text-sm hover:text-gray-300 transition-colors">
                            ← Back to Home
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default SignupDonor;