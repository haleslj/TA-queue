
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


export default function TAControls({ onClearQuestion, onClearPassOff }: TAControlsProps) {
    return (

        <div className="card p-6 mt-8">
            {!isAuthenticated ? (
                <div className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="password"
                        placeholder="TA Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-field flex-grow"
                    />
                    <button onClick={handleLogin} className="button button-secondary">Login</button>
                </div>
            ) : (
                <div className="flex justify-center gap-4">
                    <button onClick={() => clearQueue('question')} className="button button-secondary">Clear Questions</button>
                    <button onClick={() => clearQueue('pass-off')} className="button button-secondary">Clear Pass-offs</button>
                    <button onClick={() => clearQueue('all')} className="button button-secondary">Clear All</button>
                    <button onClick={onLogout} className="button button-secondary">Logout</button>
                </div>
            )}
            {error && <p className="text-red-500 mt-2">{error}</p>}

        </div>
    );
}