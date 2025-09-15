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
        <div className="card p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4">TA Controls</h2>
            {!isAuthenticated ? (
                <div className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="password"
                        placeholder="TA Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-field flex-grow"
                    />
                    <button onClick={handleLogin} className="button button-primary">Login</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button onClick={() => clearQueue('question')} className="button button-secondary" style={{backgroundColor: '#ef4444', color: 'white'}}>Clear Questions</button>
                    <button onClick={() => clearQueue('pass-off')} className="button button-secondary" style={{backgroundColor: '#ef4444', color: 'white'}}>Clear Pass-offs</button>
                    <button onClick={() => clearQueue('all')} className="button button-secondary" style={{backgroundColor: '#dc2626', color: 'white'}}>Clear All</button>
                    <button onClick={onLogout} className="button button-secondary">Logout</button>
                </div>
            )}
            {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
    );
}