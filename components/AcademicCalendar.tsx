"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useCreateAcademicCalendarEvent, useDeleteAcademicCalendarEvent, useFetchAcademicCalendar, useUpdateAcademicCalendarEvent } from "@/Hooks/useCalendar";
import { TypeProps } from "@/types";
import { useState } from "react";
import Modal from "./Modal";
import { Trash } from "lucide-react";

export default function AcademicCalendar({
    user
}: {
    user: TypeProps
}) {
    interface FormActivityState {
        id?: number | string;
        description: string;
        type: string;
        start_date: string;
        end_date: string;
    }

    const [selectedEvent, setSelectedEvent] = useState<FormActivityState | null>(null);
    const { data, isLoading } = useFetchAcademicCalendar();
    const [selectedDateModalShow, setSelectedDateModalShow] = useState(false);
    const [formActivity, setFormActivity] = useState<FormActivityState>({
        id: 0,
        description: '',
        type: '',
        start_date: '',
        end_date: '',
    });
    const [mode, setMode] = useState<string>("view");

    const handleEventClick = (info) => {
        const event = info?.event;

        console.log(`KLIK EVENT: ${JSON.stringify(info)}`)

        // Helper to convert date to string
        const formatDate = (date): string => {
            if (!date) return '';
            if (typeof date === 'string') return date;
            if (date instanceof Date) return date.toISOString().split('T')[0];
            return '';
        };

        const eventData: FormActivityState = {
            id: event?.id ?? 0,
            description: event?.title || '',
            start_date: event?.extendedProps?.start_date || formatDate(event?.start) || '',
            end_date: event?.extendedProps?.end_date || formatDate(event?.end) || '',
            type: event?.groupId || '',
        };

        setSelectedEvent(eventData);
        setFormActivity(eventData);

        setMode("view");
        setSelectedDateModalShow(true);
    };

    const events = data?.data?.map((item: {
        id: number;
        description: string;
        start_date: string;
        end_date: string;
        type: string;
    }) => ({
        id: item.id,
        title: item.description,
        start: item.start_date,
        end: item.end_date,
        groupId: item.type,
        extendedProps: {
            description: item.description,
            start_date: item.start_date,
            end_date: item.end_date,
        },
        color:
            item.type === "libur"
                ? "red"
                : item.type === "ujian"
                    ? "orange"
                    : "blue",
    }));


    const handleSelect = (info: {
        startStr: string;
        endStr: string;
    }) => {
        const endDate = new Date(info.endStr);
        endDate.setDate(endDate.getDate() - 1); // fix +1 bug

        setFormActivity({
            id: 0,
            description: '',
            type: '',
            start_date: info.startStr,
            end_date: endDate.toISOString().split("T")[0],
        });
        setSelectedEvent(null);
        setMode("add");

        setSelectedDateModalShow(true);
    }

    const handleSuccess = () => {
        setSelectedDateModalShow(false);
        setFormActivity({
            description: '',
            type: '',
            start_date: '',
            end_date: '',
        });
        setSelectedEvent(null);
        setMode("view");
    };

    const { mutate } = useCreateAcademicCalendarEvent({ onSuccess: handleSuccess });
    const { mutate: deleteEvent } = useDeleteAcademicCalendarEvent({ onSuccess: handleSuccess });
    const { mutate: updateEvent } = useUpdateAcademicCalendarEvent({ onSuccess: handleSuccess });


    if (isLoading) return <p>Loading...</p>;

    return (
        <div className="p-4">
            <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                events={events}
                select={user?.role[0]?.name === "curricullum" ? handleSelect : undefined}
                selectable={true}
                eventClick={user?.role[0]?.name === "curricullum" ? handleEventClick : undefined}
            />
            <Modal
                title={!formActivity?.description ? "Tambah Data Kalender Akademik" : "Update Data Kalender Akademik"}
                isOpen={selectedDateModalShow}
                onClose={() => setSelectedDateModalShow(false)}
                actionForm={() => {
                    if (mode === "add") {
                        mutate({
                            description: formActivity.description,
                            start_date: formActivity.start_date,
                            end_date: formActivity.end_date,
                            type: formActivity.type,
                        });
                        return;
                    }


                    updateEvent({
                        id: formActivity.id,
                        description: formActivity.description,
                        start_date: formActivity.start_date,
                        end_date: formActivity.end_date,
                        type: formActivity.type,
                    });
                }}
            >
                <div className="text-left mb-4">
                    <label className="block font-semibold font-medium mb-1">Tanggal Mulai: {formActivity?.start_date}</label>
                    <label className="block font-semibold font-medium mb-1">Tanggal Selesai: {formActivity?.end_date}</label>
                    {
                        mode === "view" && (
                            <button
                                onClick={() => {
                                    if (!confirm("Yakin mau hapus data ini?")) return;
                                    deleteEvent(formActivity.id);
                                }}
                                className="bg-red-500 text-white px-3 py-1 rounded mt-2"
                            >
                                <Trash className="w-10 h-10 p-2" />
                            </button>
                        )
                    }
                </div>
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Pilih Type Activity </label>
                    <select
                        value={formActivity?.type}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {


                            setFormActivity({
                                ...formActivity,
                                type: e?.target?.value,
                            })
                        }}
                        className="w-full border rounded px-3 py-2 mb-3"
                    >
                        <option value="">-- Pilih Kegiatan --</option>
                        <option value="libur">Libur</option>
                        <option value="ujian">Ujian</option>
                        <option value="kegiatan">Kegiatan</option>
                        <option value="lainnya">Lainnya</option>
                    </select>
                </div>
                <div className="m-2">
                    <label className="block text-sm font-medium mb-1">Deskripsi</label>
                    <textarea
                        value={formActivity?.description}
                        onChange={(e) => setFormActivity({
                            ...formActivity,
                            description: e.target.value
                        })}
                        className="w-full border rounded px-3 py-2 mb-3"
                        placeholder="Deskripsi"
                    />
                </div>
            </Modal>
        </div>
    );
}
