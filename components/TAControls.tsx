'use client'

import { useState } from 'react';
import { verifyTa, clearQueue } from '../app/actions';

interface TAControlsProps {
    isAuthenticated: boolean;
    onLoginSuccess: (password: string) => void;
    onLogout: () => void;
}

export default function TAControls({ isAuthenticated, onLoginSuccess, onLogout }: TAControlsProps) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        const result = await verifyTa(password);
        if (result.success) {
            setError('');
            onLoginSuccess(password);
        } else {
            setError(result.message || 'Incorrect password');
        }
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg mb-8">
            <h2 className="text-xl font-bold mb-4">TA Controls</h2>
            {!isAuthenticated ? (
                <div className="flex gap-2">
                    <input
                        type="password"
                        placeholder="TA Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-gray-700 p-2 rounded-lg text-white"
                    />
                    <button onClick={handleLogin} className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg">Login</button>
                </div>
            ) : (
                <div className="flex gap-2">
                    <button onClick={() => clearQueue('question')} className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg">Clear Questions</button>
                    <button onClick={() => clearQueue('pass-off')} className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg">Clear Pass-offs</button>
                    <button onClick={() => clearQueue('all')} className="bg-red-800 hover:bg-red-900 text-white p-2 rounded-lg">Clear All</button>
                    <button onClick={onLogout} className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded-lg">Logout</button>
                </div>
            )}
            {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
    );
}