'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getQueues, clearQueue, removeStudentFromQueue } from '../actions';
import TAControls from '../../components/TAControls';
import Queue from '../../components/Queue';
import StationMap from '../../components/StationMap';

interface QueueData {
    [key: string]: { timestamp: number };
}

export default function TAPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [queues, setQueues] = useState<{ question: QueueData, 'pass-off': QueueData }>({ question: {}, 'pass-off': {} });

    useEffect(() => {
        const loggedIn = localStorage.getItem('ta-authenticated');
        if (loggedIn) {
            setIsAuthenticated(true);
        }
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            localStorage.setItem('ta-authenticated', 'true');
            const fetchQueues = async () => {
                const currentQueues = await getQueues();
                setQueues(currentQueues);
            }
            fetchQueues();
            const interval = setInterval(fetchQueues, 5000); // Poll for updates every 5 seconds
            return () => clearInterval(interval);
        }
    }, [isAuthenticated]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'your-secret-password') {
            setIsAuthenticated(true);
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('ta-authenticated');
        setIsAuthenticated(false);
    }

    const handleRemove = async (station: number, queueType: 'question' | 'pass-off') => {
        await removeStudentFromQueue(station, queueType);
        const currentQueues = await getQueues();
        setQueues(currentQueues);
    }

    const handleClear = async (queueType: 'question' | 'pass-off') => {
        await clearQueue(queueType);
        const currentQueues = await getQueues();
        setQueues(currentQueues);
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
                <form onSubmit={handleLogin} className="flex flex-col gap-4 p-8 bg-gray-800 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold text-center mb-4">TA Login</h1>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-gray-700 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg text-lg font-bold">Login</button>
                </form>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold">TA Dashboard</h1>
                    <div>
                        <button onClick={handleLogout} className="text-sm text-red-400 hover:underline mr-4">Logout</button>
                        <Link href="/" className="text-sm text-blue-400 hover:underline">← Back to Student View</Link>
                    </div>
                </div>
                <TAControls onClearQuestion={() => handleClear('question')} onClearPassOff={() => handleClear('pass-off')} />
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Queue title="Questions Queue" queue={queues.question || {}} queueType="question" onRemove={handleRemove} />
                    <Queue title="Pass-offs Queue" queue={queues['pass-off'] || {}} queueType="pass-off" onRemove={handleRemove} />
                </div>
                <div className="mt-8">
                    <StationMap queues={queues} />
                </div>
            </div>
        </div>
    );
}
