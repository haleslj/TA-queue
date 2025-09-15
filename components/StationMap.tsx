interface QueueData {
    [key: string]: { timestamp: number };
}

interface StationMapProps {
    queues: {
        question?: QueueData;
        'pass-off'?: QueueData;
    };
}

export default function StationMap({ queues }: StationMapProps) {
    const stations = Array.from({ length: 12 }, (_, i) => i + 1);

    const getStationStatus = (stationNumber: number) => {
        if (queues.question && queues.question[stationNumber]) {
            return `bg-blue-600`; // In question queue
        }
        if (queues['pass-off'] && queues['pass-off'][stationNumber]) {
            return `bg-green-600`; // In pass-off queue
        }
        return 'bg-gray-700'; // Empty
    };

    const getStationLabel = (stationNumber: number) => {
        if (queues.question && queues.question[stationNumber]) {
            return 'Question';
        }
        if (queues['pass-off'] && queues['pass-off'][stationNumber]) {
            return 'Pass-off';
        }
        return 'Empty';
    }

    return (
        <div className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Lab Stations</h2>
            <div className="grid grid-cols-6 gap-4">
                {stations.map(stationNumber => (
                    <div key={stationNumber} className={`p-4 rounded-lg flex flex-col items-center justify-center ${getStationStatus(stationNumber)}`}>
                        <span className="text-lg font-bold">{stationNumber}</span>
                        <span className="text-sm">
                            {getStationLabel(stationNumber)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
