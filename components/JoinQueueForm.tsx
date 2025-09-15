'use client'

import { useState, useEffect } from 'react';
import { joinQueue } from '../app/actions';

export default function JoinQueueForm() {
    const [stationNumber, setStationNumber] = useState('');
    const [queueType, setQueueType] = useState<'question' | 'pass-off'>('question');

    useEffect(() => {
        const storedStation = sessionStorage.getItem('stationNumber');
        if (storedStation) {
            setStationNumber(storedStation);
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (stationNumber) {
            await joinQueue(parseInt(stationNumber), queueType);
            sessionStorage.setItem('stationNumber', stationNumber);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded-lg mb-8">
            <h2 className="text-xl font-bold mb-4">Join a Queue</h2>
            <div className="flex flex-col gap-4">
                <input
                    type="number"
                    placeholder="Station Number"
                    value={stationNumber}
                    onChange={(e) => setStationNumber(e.target.value)}
                    className="bg-gray-700 p-2 rounded-lg text-white"
                    required
                />
                <select value={queueType} onChange={(e) => setQueueType(e.target.value as 'question' | 'pass-off')} className="bg-gray-700 p-2 rounded-lg text-white">
                    <option value="question">Question</option>
                    <option value="pass-off">Pass-off</option>
                </select>
                <button type="submit" className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg">Join</button>
            </div>
        </form>
    );
}
