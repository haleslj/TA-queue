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
                    <button type="submit" className="button button-primary text-xl font-bold">Go to Station</button>
                </form>
                <div className="mt-8">
                    <a href="/ta" className="button button-secondary text-sm">TA Login</a>
                </div>
            </div>
        </div>
    );
}
