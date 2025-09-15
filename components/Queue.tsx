interface QueueProps {
    title: string;
    queue: { [key: string]: { timestamp: number } };
    queueType: 'question' | 'pass-off';
    onRemove: (station: number, queueType: 'question' | 'pass-off') => void;
}

export default function Queue({ title, queue, queueType, onRemove }: QueueProps) {
    const sortedQueue = Object.keys(queue).sort((a, b) => queue[a].timestamp - queue[b].timestamp);

    return (
        <div className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            {sortedQueue.length === 0 ? (
                <p className="text-gray-400">The queue is empty.</p>
            ) : (
                <ul className="space-y-2">
                    {sortedQueue.map((station, index) => (
                        <li key={station} className="flex justify-between items-center bg-gray-700 p-3 rounded-lg">
                            <span className="font-bold">{index + 1}. Station {station}</span>
                            <button onClick={() => onRemove(parseInt(station), queueType)} className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg text-sm font-bold">Remove</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
