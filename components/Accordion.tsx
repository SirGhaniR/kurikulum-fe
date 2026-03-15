import TableModule from "@/app/cp-atp/TableModule";
import { useState } from "react";
import { ModulProps } from "@/types";

type AccordionProps = {
    items?: ModulProps[];
};

export default function Accordion({
    items
}: AccordionProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="border rounded-lg overflow-hidden bg-white text-black">
            {items?.map((item, index) => (
                <div key={index} className="border-b last:border-b-0">
                    <button
                        onClick={() => toggle(index)}
                        className="w-full flex justify-between items-center px-4 py-3 bg-gray-100 hover:bg-gray-200 font-semibold"
                    >
                        {item.sub_subject_name}

                        <span className="text-lg">
                            {activeIndex === index ? "−" : "+"}
                        </span>
                    </button>

                    {activeIndex === index && (
                        <div
                            className={`overflow-hidden transition-all duration-300 ${activeIndex === index ? "max-h-auto p-4" : "max-h-0"
                                }`}
                        >
                            <TableModule
                                item={item}
                            />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
