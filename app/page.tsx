'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
    const [stationNumber, setStationNumber] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (stationNumber) {
            router.push(`/station/${stationNumber}`);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4">
            <div className="w-full max-w-md text-center">
                <h1 className="text-5xl font-bold mb-2">Welcome to the Lab</h1>
                <p className="text-lg text-gray-400 mb-8">Enter your station number to get started</p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="number"
                        placeholder="Enter your station number"
                        value={stationNumber}
                        onChange={(e) => setStationNumber(e.target.value)}
                        className="bg-gray-800 p-4 rounded-lg text-white text-center text-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-xl font-bold">Go to Station</button>
                </form>
                <div className="mt-8">
                    <a href="/ta" className="text-sm text-gray-500 hover:text-gray-300 hover:underline">TA Login</a>
                </div>
            </div>
        </div>
    );
}
