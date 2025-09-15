interface TAControlsProps {
    onClearQuestion: () => void;
    onClearPassOff: () => void;
}

export default function TAControls({ onClearQuestion, onClearPassOff }: TAControlsProps) {
    return (
        <div className="flex justify-end gap-4">
            <button onClick={onClearQuestion} className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg text-lg font-bold">Clear Questions</button>
            <button onClick={onClearPassOff} className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg text-lg font-bold">Clear Pass-offs</button>
        </div>
    );
}
