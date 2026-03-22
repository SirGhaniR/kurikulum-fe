import { OptionValue } from "@/types";
import { Check } from "lucide-react";


export const QuestionChoice = ({
    options,
    value,
    onChange,
}: {
    options: OptionValue[];
    value?: string | number;
    onChange: (value: string | number) => void;
}) => {

    return (
        <div className="mt-4">
            <div className="space-y-3">
                {options?.map((option) => {
                    const isSelected = value == option.id;

                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => onChange(option.id)}
                            className={`
              w-full flex items-start justify-between gap-3
              rounded-lg border p-4 text-left transition
              ${isSelected
                                    ? "border-green-500 bg-green-50"
                                    : "border-gray-300 hover:bg-gray-50"
                                }
            `}
                        >
                            {/* Left Content */}
                            <div className="flex gap-3">
                                <span
                                    className={`
                  flex h-8 w-8 items-center justify-center
                  rounded-full border font-semibold
                  ${isSelected
                                            ? "border-green-500 bg-green-500 text-white"
                                            : "border-gray-400 text-gray-700"
                                        }
                `}
                                >
                                    {option.label}
                                </span>

                                <div
                                    className="prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{ __html: option.option_label }}
                                />
                            </div>

                            {/* Right Check */}
                            {isSelected && (
                                <Check className="h-6 w-6 text-green-600 flex-shrink-0" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};