'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getQueues, clearQueue, removeStudentFromQueue } from '../actions';

export default function TA() {
    const [password, setPassword] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [queues, setQueues] = useState<{ [key: string]: { [key: string]: { timestamp: number } } }>({});

    useEffect(() => {
        const auth = localStorage.getItem('ta-auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            const interval = setInterval(() => {
                getQueues().then(setQueues);
            }, 5000);
            getQueues().then(setQueues);
            return () => clearInterval(interval);
        }
    }, [isAuthenticated]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'password') {
            setIsAuthenticated(true);
            localStorage.setItem('ta-auth', 'true');
        }
    }

    const handleLogout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem('ta-auth');
    }

    const renderQueue = (queueName: string, queue: { [key: string]: { timestamp: number } }) => (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-4 capitalize text-shadow-glow">{queueName} Queue</h2>
            <div className="flex justify-between items-center mb-4">
                <p className="text-lg text-gray-400">{Object.keys(queue).length} students</p>
                <button onClick={() => clearQueue(queueName as any)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105">
                    Clear Queue
                </button>
            </div>
            <div className="space-y-4">
                {Object.entries(queue).map(([station, { timestamp }]) => (
                    <div key={station} className="flex items-center justify-between bg-gray-700 p-4 rounded-lg">
                        <div>
                            <p className="text-xl font-bold">Station {station}</p>
                            <p className="text-sm text-gray-400">Joined at {new Date(timestamp).toLocaleTimeString()}</p>
                        </div>
                        <button onClick={() => removeStudentFromQueue(Number(station), queueName as any)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition-all duration-300 ease-in-out transform hover:scale-105">
                            Remove
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4 pattern-bg">
                <div className="w-full max-w-md text-center bg-gray-900/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl">
                    <h1 className="text-5xl font-bold mb-6 text-shadow-glow">TA Login</h1>
                    <form onSubmit={handleLogin} className="flex flex-col gap-4">
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-gray-800 p-4 rounded-lg text-white text-center text-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ease-in-out transform hover:scale-105"
                        />
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-2xl font-bold transition-all duration-300 ease-in-out transform hover:scale-105">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    const allStations = Array.from({ length: 16 }, (_, i) => i + 1);
    const questionStations = Object.keys(queues.question || {}).map(Number);
    const passOffStations = Object.keys(queues['pass-off'] || {}).map(Number);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8 pattern-bg">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-5xl font-bold text-shadow-glow">TA Dashboard</h1>
                <div className="flex items-center gap-4">
                    <Link href="/" className="text-gray-400 hover:text-white hover:underline transition-colors">Student View</Link>
                    <button onClick={handleLogout} className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105">
                        Logout
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {renderQueue('question', queues.question || {})}
                {renderQueue('pass-off', queues['pass-off'] || {})}
            </div>

            <div>
                <h2 className="text-3xl font-bold mb-4 text-shadow-glow">Station Map</h2>
                <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                    {allStations.map(station => {
                        const inQuestion = questionStations.includes(station);
                        const inPassOff = passOffStations.includes(station);
                        let bgColor = 'bg-gray-700';
                        if (inQuestion) bgColor = 'bg-yellow-500';
                        if (inPassOff) bgColor = 'bg-green-500';

                        return (
                            <div key={station} className={`p-4 rounded-lg text-center font-bold text-2xl transition-all duration-300 ${bgColor}`}>
                                {station}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}
