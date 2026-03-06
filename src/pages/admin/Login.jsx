import React, { useState, memo } from 'react';
import { useAuth } from '../../context/AuthContext';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const Login = memo(({ navigate }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            navigate('dashboard');
        } catch (err) {
            setError(err.message.replace('Firebase: ', ''));
        }
    };

    return (
        // SEO & Accessibility: Changed from div to semantic <main>
        <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-md border-t-4 border-blue-600 mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 sm:mb-8 text-center text-gray-900">CMS Login</h2>
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                    <div>
                        {/* Accessibility: Explicitly linked label and input via htmlFor and id */}
                        <label htmlFor="admin-email" className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                        <input
                            id="admin-email"
                            type="email"
                            required
                            autoComplete="email"
                            className="w-full p-3 sm:p-3.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-base transition-shadow"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="admin-password" className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                        <input
                            id="admin-password"
                            type="password"
                            required
                            autoComplete="current-password"
                            className="w-full p-3 sm:p-3.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-base transition-shadow"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    {/* Accessibility: role="alert" ensures screen readers announce errors immediately */}
                    {error && (
                        <p role="alert" className="text-red-600 text-xs sm:text-sm font-bold bg-red-50 p-3 rounded-lg border border-red-100">
                            {error}
                        </p>
                    )}

                    {/* Best Practice: Explicit type="submit" */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-bold hover:bg-blue-700 transition shadow-md text-base sm:text-lg"
                    >
                        Access Dashboard
                    </button>
                </form>

                {/* Best Practice: Explicit type="button" */}
                <button
                    type="button"
                    onClick={() => navigate('home')}
                    className="mt-6 text-sm text-gray-500 w-full text-center hover:text-blue-600 transition font-medium"
                >
                    &larr; Back to Website
                </button>
            </div>
        </main>
    );
});

Login.displayName = 'Login';
export default Login