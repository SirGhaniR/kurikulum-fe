interface ProgressBarProps {
    value: number;      // nilai saat ini
    max: number;        // nilai maksimum
    height?: string;    // tailwind height (default h-2)
    showLabel?: boolean;
}

export default function ProgressBar({
    value,
    max,
    height = "h-2",
    showLabel = true,
}: ProgressBarProps) {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className="w-full">
            {showLabel && (
                <div className="mb-1 text-xs text-slate-600 text-right">
                    {Math.round(percentage)}%
                </div>
            )}

            <div className={`w-full bg-slate-200 rounded ${height}`}>
                <div
                    className={`bg-sky-600 rounded ${height} transition-all duration-300`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
