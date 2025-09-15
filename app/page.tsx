'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
    const [station, setStation] = useState('');
    const router = useRouter();

    const handleStationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setStation(e.target.value);
    }

    const handleGoToStation = (e: React.FormEvent) => {
        e.preventDefault();
        if (station) {
            router.push(`/station/${station}`);
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4 pattern-bg">
            <div className="w-full max-w-md text-center bg-gray-900/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl">
                <h1 className="text-6xl font-bold mb-2 text-shadow-glow">TA Queue</h1>
                <p className="text-xl text-gray-300 mb-8">Your digital classroom assistant</p>
                <form onSubmit={handleGoToStation} className="flex flex-col gap-4">
                    <input
                        type="number"
                        placeholder="Enter your station number"
                        value={station}
                        onChange={handleStationChange}
                        className="bg-gray-800 p-4 rounded-lg text-white text-center text-3xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ease-in-out transform hover:scale-105"
                    />
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-2xl font-bold transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center gap-2">
                        <span>Go to Station</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                </form>
                <div className="mt-8">
                    <Link href="/ta" className="text-sm text-gray-500 hover:text-gray-300 hover:underline">TA View</Link>
                </div>
            </div>
            <div className="absolute bottom-4 right-4 text-xs text-gray-600">
                <p>Built with Next.js and Vercel KV</p>
            </div>
        </div>
    );
}
