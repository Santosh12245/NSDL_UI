
import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
// useNavigate must be imported from react-router-dom
import { useNavigate } from 'react-router-dom';
import LoginSuccessModal from './LoginSuccessModal';
import LoginFailedModal from './LoginFailedModal';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });

    useEffect(() => {
        if (notification.show) {
            const timer = setTimeout(() => {
                setNotification({ ...notification, show: false });
            }, 3000); // 3 seconds
            return () => clearTimeout(timer);
        }
    }, [notification]);

    // --- CHANGE 2: ADD THESE NEW STATES ---
    const [showFailedModal, setShowFailedModal] = useState(false);
    const [attemptsLeft, setAttemptsLeft] = useState(3);
    // ---------------------------------------

    const validUsers = [
        { user: 'ops_maker', pass: 'TestIserveu@2026' },
        { user: 'gourab_ops_checker', pass: 'Q$00a2miT1SE' },
        { user: 'OPSMISU', pass: 'TestIserveu@2026' }

    ];

    const navigate = useNavigate();

    // const handleLogin = (e) => {
    //     e.preventDefault();
    //     // Add your authentication logic here
    //     setShowModal(true);
    // };

    const handleLogin = (e) => {
        e.preventDefault();

        // --- CHANGE 3: UPDATE AUTHENTICATION LOGIC ---
        // This checks if the entered username and password exist in validUsers
        const isValid = validUsers.some(u => u.user === username && u.pass === password);

        if (isValid) {
            setShowModal(true);
            // setNotification({ show: true, message: 'Login Successful!', type: 'success' });
            toast.success('Login Successful!', {
                duration: 2000,
                position: 'top-right',
                style: { background: '#16a34a', color: '#fff' }
            });
            setAttemptsLeft(3); // Reset counter on success
        } else {
            toast.error('Login Unsuccessful!', {
                duration: 2000,
                position: 'top-right',
                style: { background: '#dc2626', color: '#fff' }
            });
            const newCount = attemptsLeft - 1;
            setAttemptsLeft(newCount > 0 ? newCount : 0);
            // setNotification({ show: true, message: 'Login Unsuccessful!', type: 'error' });
            setShowFailedModal(true); // Show the "Failed" image modal
        }
        // ----------------------------------------------
    };


    const handleOk = () => {
        setShowModal(false);
        navigate('/dashboard');
        // Redirect user to the dashboard
        // window.location.href = '/dashboard';

    };
    const handleConfirmLogin = () => {
        setShowModal(false);
        // setIsLoggedIn(true); // This officially "logs in" the user
        // setActiveTab('dashboard'); // Redirects them to the dashboard view
        navigate('/dashboard');

    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center font-sans">

            <Toaster />
            {/* {notification.show && (
                <div className={`fixed top-5 right-5 z-[200] px-6 py-3 rounded shadow-lg text-white font-bold animate-bounce
                    ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
                    {notification.message}
                </div>
            )} */}
            <div className="w-full h-screen flex flex-col md:flex-row">

                {/* LEFT SECTION: Branding */}
                <div className="hidden md:flex md:w-1/2 bg-white flex-col items-start p-16 lg:p-24">
                    <div className="mb-2">
                        <img
                            src="https://bankpratinidhiuat.nsdlbank.co.in/pictures/assets/bank.png"
                            alt="NSDL Payments Bank"
                            className="h-16 w-auto object-contain"
                        />
                    </div>

                    <div className="max-w-md">
                        <img
                            src="https://bankpratinidhiuat.nsdlbank.co.in/pictures/assets/nsdl_watermark.png"
                            alt="NSDL Watermark"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>

                {/* RIGHT SECTION: Login Form */}
                <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-white">
                    <div className="w-full max-w-md">

                        <div className="md:hidden mb-10">
                            <img
                                src="https://bankpratinidhiuat.nsdlbank.co.in/pictures/assets/bank.png"
                                alt="NSDL Payments Bank"
                                className="h-12 w-auto object-contain"
                            />
                        </div>

                        <h2 className="text-4xl font-bold text-gray-900 mb-1">
                            Welcome Back!
                        </h2>
                        <p className="text-gray-500 text-lg mb-5">
                            Please enter your details
                        </p>

                        {/* Standard Form Start */}
                        <form className="space-y-6" onSubmit={handleLogin}>
                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-gray-600">Username*</label>
                                <input
                                    type="text"
                                    placeholder="Username*"
                                    className="w-full px-4 py-3.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-red-700 focus:border-red-700 outline-none transition-all placeholder-gray-400"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-1 relative">
                                <label className="text-sm font-semibold text-gray-600">Password*</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Password*"
                                        className="w-full px-4 py-3.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-red-700 focus:border-red-700 outline-none transition-all placeholder-gray-400"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    >
                                        {showPassword ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-gray-300 text-[#8B0000] focus:ring-[#8B0000]"
                                    />
                                    <span className="text-sm text-gray-700">Remember me</span>
                                </label>
                                <a href="#" className="text-sm font-semibold text-gray-900 hover:underline">
                                    Forgot Password?
                                </a>
                            </div>

                            <div className="pt-4">
                                {/* <button
                                    type="submit"
                                    className="w-full bg-[#8B0000] hover:bg-[#700000] text-white font-bold py-4 rounded-md shadow-lg transition-all text-lg"
                                >
                                    Login
                                </button> */}
                                <button
                                    type="submit"
                                    // --- CHANGE 4: OPTIONAL - DISABLE BUTTON IF 0 ATTEMPTS ---
                                    disabled={attemptsLeft === 0}
                                    className={`w-full font-bold py-4 rounded-md shadow-lg transition-all text-lg text-white ${attemptsLeft === 0 ? 'bg-gray-400' : 'bg-[#8B0000] hover:bg-[#700000]'
                                        }`}
                                >
                                    {attemptsLeft === 0 ? 'Account Locked' : 'Login'}
                                </button>

                                <LoginSuccessModal
                                    isOpen={showModal}
                                    onConfirm={handleConfirmLogin} // This now triggers the redirect
                                    onCancel={() => setShowModal(false)}
                                />
                                <LoginFailedModal
                                    isOpen={showFailedModal}
                                    onClose={() => setShowFailedModal(false)}
                                    attemptsLeft={attemptsLeft}
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;