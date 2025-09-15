'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { FaArrowRight, FaUserShield } from 'react-icons/fa';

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

        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md text-center card">
                <h1 className="text-4xl font-extrabold mb-4">Welcome to the Lab</h1>
                <p className="text-lg text-gray-300 mb-8">Enter your station number to get started</p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="number"
                        placeholder="Enter your station number"
                        value={stationNumber}
                        onChange={(e) => setStationNumber(e.target.value)}
                        className="input-field text-center text-2xl"
                        required
                    />
                    <button type="submit" className="button button-primary text-xl font-bold flex items-center justify-center gap-2">
                        Go to Station <FaArrowRight />
                    </button>
                </form>
                <div className="mt-8">
                    <a href="/ta" className="button button-secondary text-sm flex items-center justify-center gap-2">
                        <FaUserShield /> TA Login
                    </a>

                </div>
            </div>
            <div className="absolute bottom-4 right-4 text-xs text-gray-600">
                <p>Built with Next.js and Vercel KV</p>
            </div>
        </div>
    );
}
