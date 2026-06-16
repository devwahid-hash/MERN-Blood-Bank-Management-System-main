import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiSearch, FiEdit2, FiTrash2, FiX, FiUser, FiCreditCard,
    FiPhone, FiMapPin, FiChevronLeft, FiShield, FiUsers
} from 'react-icons/fi';

const UpdateUser = () => {
    const [donors, setDonors] = useState([]);
    const [searchItem, setSearchItem] = useState('');
    const [selectedDonor, setSelectedDonor] = useState('');
    const [name, setName] = useState('');
    const [CNIC, setCNIC] = useState('');
    const [phone, setPhoneNumber] = useState('');
    const [city, setCity] = useState('');
    const [bloodGroup, setBloodGroup] = useState('');
    const [updateLoading, setUpdateLoading] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    useEffect(() => {
        fetchDonors();
    }, []);

    const fetchDonors = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:4000/admin/retrieveAllDonors', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                },
            });
            if (response.status === 200) {
                const data = await response.json();
                console.log(data.donors);
                setDonors(data.donors);
            } else if (response.status === 403) {
                alert('You are not authorized to perform this action');
                window.location.href = '/login';
            } else {
                alert('Error occurred while retrieving donors');
            }
        } catch (error) {
            console.log('Error occurred while retrieving donors');
        }
    };

    const handleSearch = donors.filter((donor) =>
        donor.name.toLowerCase().includes(searchItem.toLowerCase())
    );

    const handleBack = () => { window.location.href = '/admin/dashboard'; };

    const updateUserEnable = (donor) => {
        setSelectedDonor(donor);
        setName('');
        setCNIC('');
        setPhoneNumber('');
        setCity('');
        setBloodGroup('');
    };

    const handleUpdate = async (event) => {
        event.preventDefault();
        setUpdateLoading(true);
        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:4000/admin/updateDonor', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                },
                body: JSON.stringify({
                    name,
                    CNIC,
                    phoneNumber: phone,
                    email: selectedDonor.email,
                    city,
                    bloodGroup,
                }),
            });
            if (response.status === 200) {
                alert('Donor updated successfully!');
                window.location.href = '/admin/dashboard';
            } else {
                alert('Error occurred while updating donor');
            }
        } catch (error) {
            console.log('Error occurred while updating donor');
            console.log(error);
        } finally {
            setUpdateLoading(false);
        }
        setSelectedDonor('');
    };

    const deleteUser = async (emailToDelete) => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:4000/admin/deleteDonor', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                },
                body: JSON.stringify({ email: emailToDelete }),
            });
            if (response.status === 200) {
                alert('Donor deleted successfully!');
                window.location.href = '/admin/dashboard';
            } else {
                alert('Error occurred while deleting donor');
            }
        } catch (error) {
            console.log('Error occurred while deleting donor');
        }
        setDeleteConfirm(null);
    };

    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

    return (
        <div className="min-h-screen pt-20 px-4 sm:px-6 pb-12" style={{ background: '#0a0f1e' }}>
            <div className="max-w-7xl mx-auto">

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
                            Admin / Donor Management
                        </div>
                        <h1 className="text-3xl font-black text-white">Donor Registry</h1>
                        <p className="text-gray-400 text-sm mt-1">
                            {donors.length} donor{donors.length !== 1 ? 's' : ''} registered
                        </p>
                    </div>
                    <button
                        onClick={handleBack}
                        className="btn-secondary flex items-center gap-2 text-sm"
                    >
                        <FiChevronLeft size={16} />
                        Back to Dashboard
                    </button>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="relative mb-6"
                >
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                        type="text"
                        placeholder="Search donors by name..."
                        value={searchItem}
                        onChange={(e) => setSearchItem(e.target.value)}
                        className="input-field pl-12 py-4 text-base w-full max-w-md"
                    />
                    {searchItem && (
                        <button
                            onClick={() => setSearchItem('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                        >
                            <FiX size={16} />
                        </button>
                    )}
                </motion.div>

                {/* Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="glass-card overflow-hidden mb-8"
                >
                    {/* Table Header */}
                    <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                        <span className="text-white font-semibold text-sm">
                            {searchItem ? `${handleSearch.length} result${handleSearch.length !== 1 ? 's' : ''} for "${searchItem}"` : 'All Donors'}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            Live Data
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/10">
                                    {['Name', 'CNIC', 'Phone', 'Email', 'City', 'Blood Group', 'Actions'].map((col) => (
                                        <th key={col} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                                            {col}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence>
                                    {handleSearch.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="text-center py-16 text-gray-500">
                                                <FiUsers size={40} className="mx-auto mb-3 opacity-30" />
                                                <p className="text-sm">
                                                    {searchItem ? 'No donors match your search' : 'No donors registered yet'}
                                                </p>
                                            </td>
                                        </tr>
                                    ) : (
                                        handleSearch.map((donor, i) => (
                                            <motion.tr
                                                key={donor.email}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 10 }}
                                                transition={{ duration: 0.2, delay: i * 0.03 }}
                                                className="border-b border-white/5 hover:bg-white/3 transition-colors group"
                                            >
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-lg bg-blood-red/20 flex items-center justify-center flex-shrink-0">
                                                            <FiUser className="text-blood-red" size={14} />
                                                        </div>
                                                        <span className="text-white text-sm font-medium whitespace-nowrap">{donor.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 text-gray-400 text-sm font-mono whitespace-nowrap">{donor.CNIC}</td>
                                                <td className="px-5 py-4 text-gray-400 text-sm whitespace-nowrap">{donor.phoneNumber}</td>
                                                <td className="px-5 py-4 text-gray-400 text-sm">{donor.email}</td>
                                                <td className="px-5 py-4 text-gray-400 text-sm">{donor.city || '—'}</td>
                                                <td className="px-5 py-4">
                                                    {donor.bloodGroup ? (
                                                        <span className="px-2.5 py-1 rounded-lg bg-blood-red/20 text-blood-red text-xs font-bold border border-blood-red/30">
                                                            {donor.bloodGroup}
                                                        </span>
                                                    ) : (
                                                        <span className="text-gray-600 text-sm">—</span>
                                                    )}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => updateUserEnable(donor)}
                                                            className="p-2 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all duration-200"
                                                            title="Edit donor"
                                                        >
                                                            <FiEdit2 size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => setDeleteConfirm(donor.email)}
                                                            className="p-2 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all duration-200"
                                                            title="Delete donor"
                                                        >
                                                            <FiTrash2 size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))
                                    )}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Delete Confirmation Modal */}
                <AnimatePresence>
                    {deleteConfirm && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
                        >
                            <motion.div
                                initial={{ scale: 0.85, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.85, y: 20 }}
                                className="glass-card p-6 w-full max-w-sm border-blood-red/30 text-center"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                                    <FiTrash2 className="text-red-400" size={22} />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">Confirm Delete</h3>
                                <p className="text-gray-400 text-sm mb-6">
                                    Are you sure you want to delete this donor? This action cannot be undone.
                                </p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setDeleteConfirm(null)}
                                        className="btn-secondary flex-1 py-3 text-sm"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => deleteUser(deleteConfirm)}
                                        className="flex-1 py-3 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 transition-all duration-200"
                                    >
                                        Delete Donor
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Edit Panel */}
                <AnimatePresence>
                    {selectedDonor && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
                        >
                            <motion.div
                                initial={{ scale: 0.9, y: 30 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 30 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                className="glass-card p-6 w-full max-w-lg border-blood-red/20"
                            >
                                {/* Modal Header */}
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h2 className="text-white font-bold text-xl">Edit Donor</h2>
                                        <p className="text-gray-500 text-xs mt-1">Updating: {selectedDonor.email}</p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedDonor('')}
                                        className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                                    >
                                        <FiX size={16} />
                                    </button>
                                </div>

                                <form onSubmit={handleUpdate} className="space-y-4">
                                    {[
                                        { icon: FiUser, label: 'Name', placeholder: selectedDonor.name || 'Full name', value: name, setter: setName, type: 'text' },
                                        { icon: FiCreditCard, label: 'CNIC', placeholder: selectedDonor.CNIC || '12345-1234567-1', value: CNIC, setter: setCNIC, type: 'text', pattern: '\\d{5}-\\d{7}-\\d' },
                                        { icon: FiPhone, label: 'Phone', placeholder: selectedDonor.phoneNumber || '11-digit phone', value: phone, setter: setPhoneNumber, type: 'text', pattern: '^\\d{11}$' },
                                        { icon: FiMapPin, label: 'City', placeholder: selectedDonor.city || 'City name', value: city, setter: setCity, type: 'text' },
                                    ].map(({ icon: Icon, label, placeholder, value, setter, type, pattern }) => (
                                        <div key={label}>
                                            <label className="text-xs text-gray-400 uppercase tracking-widest font-medium block mb-1">{label}</label>
                                            <div className="relative">
                                                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                                                <input
                                                    type={type}
                                                    placeholder={placeholder}
                                                    value={value}
                                                    onChange={(e) => setter(e.target.value)}
                                                    className="input-field pl-9 py-2.5 text-sm"
                                                    pattern={pattern}
                                                />
                                            </div>
                                        </div>
                                    ))}

                                    {/* Blood Group Select */}
                                    <div>
                                        <label className="text-xs text-gray-400 uppercase tracking-widest font-medium block mb-2">Blood Group</label>
                                        <div className="grid grid-cols-4 gap-2">
                                            {bloodGroups.map((bg) => (
                                                <button
                                                    key={bg}
                                                    type="button"
                                                    onClick={() => setBloodGroup(bg)}
                                                    className={`py-2 rounded-lg text-sm font-bold border transition-all duration-200 ${bloodGroup === bg
                                                        ? 'bg-blood-red/30 border-blood-red text-blood-red'
                                                        : 'border-white/10 bg-white/5 text-gray-400 hover:border-blood-red/40 hover:text-white'
                                                        }`}
                                                >
                                                    {bg}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedDonor('')}
                                            className="btn-secondary flex-1 py-3 text-sm"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={updateLoading}
                                            className="btn-primary flex-1 py-3 text-sm flex items-center justify-center gap-2"
                                        >
                                            {updateLoading ? (
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <><FiEdit2 size={14} /> Update Donor</>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default UpdateUser;