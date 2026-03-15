import React, { FC, useRef } from 'react';
import { ModalProps } from '../types';

const Modal: FC<ModalProps> = ({ isOpen, onClose, title, children, actionForm, }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    if (!isOpen) {
        return null;
    }

    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed p-10 inset-0 z-50 flex items-center justify-center bg-blue-200 bg-opacity-10 transition-opacity duration-300 text-black"
            onClick={handleBackdropClick}
            aria-modal="true"
            role="dialog"
        >
            <div
                ref={modalRef}
                className="
                relative w-full h-full overflow-y-auto
                bg-white rounded-lg shadow-xl max-w-lg w-full m-4 transform transition-all duration-300 scale-100 opacity-100"
                role="document"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900">
                        {title}
                    </h3>
                    <button
                        type="button"
                        className="text-gray-400 hover:text-gray-600 transition-colors duration-150"
                        onClick={onClose}
                        aria-label="Tutup Modal"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                            ></path>
                        </svg>
                    </button>
                </div>

                <div className="p-4">
                    {children}
                </div>

                <div className="p-4 border-t border-gray-200 flex justify-end">
                    <button
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                        onClick={onClose}
                    >
                        Close
                    </button>

                    {
                        !!actionForm &&
                        <button
                            type="button"
                            className="ml-2 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-blue-700"
                            onClick={() => actionForm()}
                        >
                            Submit
                        </button>
                    }
                </div>
            </div>
        </div>
    );
}

export default Modal
