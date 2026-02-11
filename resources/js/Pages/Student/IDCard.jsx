import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function IDCard({ student }) {
    if (!student) {
        return (
            <AuthenticatedLayout header={<h2>ID Card</h2>}>
                <div className="py-12 text-center text-red-500">Student profile not found.</div>
            </AuthenticatedLayout>
        );
    }

    const { user } = student;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Student ID Card
                </h2>
            }
        >
            <Head title="ID Card" />

            <div className="py-12 flex justify-center">
                {/* ID Card Design */}
                <div className="bg-white w-[350px] shadow-2xl rounded-xl overflow-hidden border border-gray-200 relative print:shadow-none">
                    {/* Header */}
                    <div className="bg-blue-800 text-white p-4 text-center">
                        <div className="flex justify-center mb-2">
                            {/* Placeholder Logo */}
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-800 font-bold text-xl">
                                S
                            </div>
                        </div>
                        <h1 className="text-lg font-bold uppercase tracking-wide">School Name High School</h1>
                        <p className="text-xs text-blue-200">Excellence & Integrity</p>
                    </div>

                    {/* Photo & Details */}
                    <div className="p-6 flex flex-col items-center">
                        <div className="w-32 h-32 bg-gray-200 rounded-full border-4 border-white shadow-lg overflow-hidden mb-4">
                            {user.profile_photo ? (
                                <img src={`/storage/${user.profile_photo}`} alt="Student" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                    <span className="material-symbols-outlined text-6xl">person</span>
                                </div>
                            )}
                        </div>

                        <h2 className="text-xl font-bold text-gray-900 text-center">{user.name}</h2>

                        <div className="w-full mt-6 space-y-3">
                            <div className="flex justify-between border-b pb-1">
                                <span className="text-gray-500 text-sm font-medium">Student ID</span>
                                <span className="font-bold text-gray-800">{student.student_id_number}</span>
                            </div>
                            <div className="flex justify-between border-b pb-1">
                                <span className="text-gray-500 text-sm font-medium">Class</span>
                                <span className="font-bold text-gray-800">{student.class_assigned || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between border-b pb-1">
                                <span className="text-gray-500 text-sm font-medium">Session</span>
                                <span className="font-bold text-gray-800">2025/2026</span>
                            </div>
                            <div className="flex justify-between border-b pb-1">
                                <span className="text-gray-500 text-sm font-medium">Expires</span>
                                <span className="font-bold text-gray-800">July 2026</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer / Barcode Area */}
                    <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
                        <div className="h-10 bg-black w-3/4 mx-auto mb-2"></div> {/* Fake Barcode */}
                        <p className="text-xs text-gray-400">This card is property of the school.</p>
                    </div>
                </div>
            </div>

            <div className="flex justify-center pb-12">
                <button
                    onClick={() => window.print()}
                    className="bg-gray-800 text-white px-6 py-2 rounded-lg shadow hover:bg-black transition flex items-center gap-2"
                >
                    <span className="material-symbols-outlined">print</span> Print ID Card
                </button>
            </div>
        </AuthenticatedLayout>
    );
}
