import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ stats }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Admin Dashboard
                </h2>
            }
        >
            <Head title="Admin Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {/* Stats Cards */}
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg p-6">
                            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Students</div>
                            <div className="mt-2 text-3xl font-bold text-blue-600">{stats.students_count}</div>
                        </div>

                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg p-6">
                            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Teachers</div>
                            <div className="mt-2 text-3xl font-bold text-indigo-600">{stats.teachers_count}</div>
                        </div>

                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg p-6">
                            <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">Pending Registrations</div>
                            <div className="mt-2 text-3xl font-bold text-amber-600">{stats.pending_registrations}</div>
                        </div>
                    </div>

                    <div className="mt-8 bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 border-b border-gray-100 font-semibold">
                            Quick Actions
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <button className="p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition text-center font-medium">
                                Create Teacher Account
                            </button>
                            <button className="p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition text-center font-medium">
                                Review Registrations
                            </button>
                            <button className="p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition text-center font-medium">
                                Approve Results
                            </button>
                            <button className="p-4 bg-rose-50 text-rose-700 rounded-lg hover:bg-rose-100 transition text-center font-medium">
                                School Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
