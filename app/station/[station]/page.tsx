'use client'

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { getQueues, joinQueue, leaveQueue } from '../../actions';
import { FaQuestion, FaCheck, FaSignOutAlt, FaArrowLeft } from 'react-icons/fa';

interface StationPageProps {
    params: {
        station: string;
    }
}

interface QueueData {
    [key: string]: { timestamp: number };
}

export default function StationPage({ params }: StationPageProps) {
    const stationNumber = useMemo(() => parseInt(params.station), [params.station]);
    const [queues, setQueues] = useState<{ question: QueueData, 'pass-off': QueueData }>({ question: {}, 'pass-off': {} });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchQueues = async () => {
            const currentQueues = await getQueues();
            setQueues(currentQueues);
            setLoading(false);
        }
        fetchQueues();
        const interval = setInterval(fetchQueues, 5000);
        return () => clearInterval(interval);
    }, []);

    const isInQuestionQueue = queues.question && stationNumber in queues.question;
    const isInPassOffQueue = queues['pass-off'] && stationNumber in queues['pass-off'];
    const questionQueuePosition = queues.question ? Object.keys(queues.question).sort((a, b) => queues.question[a].timestamp - queues.question[b].timestamp).indexOf(String(stationNumber)) + 1 : 0;
    const passOffQueuePosition = queues['pass-off'] ? Object.keys(queues['pass-off']).sort((a, b) => queues['pass-off'][a].timestamp - queues['pass-off'][b].timestamp).indexOf(String(stationNumber)) + 1 : 0;

    const handleJoinQuestion = async () => {
        await joinQueue(stationNumber, 'question');
        const currentQueues = await getQueues();
        setQueues(currentQueues);
    }

    const handleJoinPassOff = async () => {
        await joinQueue(stationNumber, 'pass-off');
        const currentQueues = await getQueues();
        setQueues(currentQueues);
    }

    const handleLeave = async (queue: 'question' | 'pass-off') => {
        await leaveQueue(stationNumber, queue);
        const currentQueues = await getQueues();
        setQueues(currentQueues);
    }

    if (loading) {

        return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-lg text-center card">
                <h1 className="text-4xl font-extrabold mb-4">Station {stationNumber}</h1>
                
                {(isInQuestionQueue || isInPassOffQueue) ? (
                    <div className="p-8 rounded-xl shadow-lg">
                        <p className="text-2xl text-gray-300 mb-4">You are in the queue.</p>

                        {isInQuestionQueue && 
                            <div className="bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                                <p className="text-2xl text-gray-300 mb-2">You are in the</p>
                                <p className="text-4xl font-bold text-blue-400 text-shadow-glow">Question Queue</p>
                                <p className="text-5xl font-extrabold my-4">{questionQueuePosition}</p>
                                <button onClick={() => handleLeave('question')} className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg text-lg font-bold w-full transition-all duration-300 transform hover:scale-105">Leave Question Queue</button>
                            </div>
                        }
                        {isInPassOffQueue && 
                            <div className="bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                                <p className="text-2xl text-gray-300 mb-2">You are in the</p>
                                <p className="text-4xl font-bold text-green-400 text-shadow-glow">Pass-off Queue</p>
                                <p className="text-5xl font-extrabold my-4">{passOffQueuePosition}</p>
                                <button onClick={() => handleLeave('pass-off')} className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg text-lg font-bold w-full transition-all duration-300 transform hover:scale-105">Leave Pass-off Queue</button>
                            </div>
                        }

                        <button onClick={handleLeave} className="button button-secondary mt-8 w-full flex items-center justify-center gap-2">
                            <FaSignOutAlt /> Leave Queue
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <button onClick={handleJoinQuestion} className="button button-primary flex flex-col items-center justify-center p-8 gap-2">
                            <FaQuestion size={24} />

                            <span>Join Question Queue</span>
                            <span className="text-lg mt-2">({queues.question ? Object.keys(queues.question).length : 0} students)</span>
                        </button>

                        <button onClick={handleJoinPassOff} className="button button-primary flex flex-col items-center justify-center p-8 gap-2" style={{backgroundColor: 'var(--color-accent)'}}>
                            <FaCheck size={24} />

                            <span>Join Pass-off Queue</span>
                            <span className="text-lg mt-2">({queues['pass-off'] ? Object.keys(queues['pass-off']).length : 0} students)</span>
                        </button>
                    </div>
                )}
                <div className="mt-8">
                    <Link href="/" className="button button-secondary flex items-center justify-center gap-2">
                        <FaArrowLeft /> Go to a different station
                    </Link>
                </div>
            </div>
        </div>
    );
}
