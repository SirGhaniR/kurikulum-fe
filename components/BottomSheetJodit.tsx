import React, { useMemo, useRef, useState } from "react";
// import JoditEditor from "jodit-react";

type BottomSheetProps = {
    open: boolean;
    onClose: () => void;
    onSubmit: (value: string) => void;
    title?: string;
    value?: string;
};

const BottomSheetJodit: React.FC<BottomSheetProps> = ({
    open,
    onClose,
    onSubmit,
    title = "Catatan",
    value,
}) => {
    // 1. PINDAHKAN SEMUA HOOK KE ATAS
    // const editorRef = useRef(null);
    const [content, setContent] = useState(value ?? "");

    // Pindahkan useMemo ke sini agar selalu dieksekusi di setiap render
    // const config = useMemo(() => ({
    //     readonly: false,
    //     height: 300,
    //     placeholder: `Tulis ${title} di sini...`,
    //     // Tambahkan opsi ini untuk stabilitas
    //     useWorker: false,
    // }), [title]);

    // 2. LOGIKA KONDISIONAL SETELAH HOOK
    if (!open) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={onClose}
            />

            {/* Bottom Sheet */}
            <div className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-lg animate-slide-up">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                    <h3 className="font-semibold text-lg">{title}</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
                </div>

                <div className="p-4 max-h-[70vh] overflow-y-auto">
                    <textarea
                        className="w-full"
                        cols={10}
                        // ref={editorRef}
                        value={content}
                        // Gunakan onBlur untuk menghindari looping hit blob saat mengetik
                        onChange={(newContent) => setContent(newContent.target.value)}
                    // config={config}
                    />
                </div>

                <div className="p-4 border-t flex justify-end gap-2">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100">
                        Batal
                    </button>
                    <button
                        onClick={() => onSubmit(content)}
                        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                    >
                        Simpan
                    </button>
                </div>
            </div>
        </>
    );
};

export default BottomSheetJodit;
