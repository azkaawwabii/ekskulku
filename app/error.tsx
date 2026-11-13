"use client";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h2 className="text-xl font-bold text-red-600 mb-2">Terjadi Kesalahan</h2>
            <p className="text-sm text-gray-700 mb-4">{error.message}</p>
            <button
                onClick={() => reset()}
                className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
            >
                Coba Lagi
            </button>
        </div>
    );
}