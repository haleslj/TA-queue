'use client'

import { useEffect, useMemo, useState, use } from 'react';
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
    const resolvedParams = use(params);
    const stationNumber = useMemo(() => parseInt(resolvedParams.station), [resolvedParams.station]);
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

    const handleLeave = async () => {
        if (isInQuestionQueue) {
            await leaveQueue(stationNumber, 'question');
        }
        if (isInPassOffQueue) {
            await leaveQueue(stationNumber, 'pass-off');
        }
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
                            <p className="text-4xl font-bold text-blue-400">Position in Question Queue: {questionQueuePosition}</p> 
                        }
                        {isInPassOffQueue && 
                            <p className="text-4xl font-bold text-green-400">Position in Pass-off Queue: {passOffQueuePosition}</p> 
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
