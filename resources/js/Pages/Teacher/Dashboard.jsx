import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ class_info, students, assignments }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Teacher Dashboard - {class_info || 'No Class Assigned'}
                </h2>
            }
        >
            <Head title="Teacher Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 flex items-center gap-4">
                            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                                <span className="material-symbols-outlined text-3xl">school</span>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500">My Class</div>
                                <div className="text-2xl font-bold">{class_info || 'N/A'}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 flex items-center gap-4">
                            <div className="p-3 bg-green-100 rounded-full text-green-600">
                                <span className="material-symbols-outlined text-3xl">groups</span>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500">Total Students</div>
                                <div className="text-2xl font-bold">{students.length}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 flex items-center gap-4">
                            <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
                                <span className="material-symbols-outlined text-3xl">assignment</span>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500">Active Assignments</div>
                                <div className="text-2xl font-bold">{assignments.length}</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Students List */}
                        <div className="md:col-span-2 bg-white overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-6 text-gray-900 border-b border-gray-100 flex justify-between items-center">
                                <h3 className="font-semibold text-lg">My Students</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID Number</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {students.map((student) => (
                                            <tr key={student.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    {student.user.name}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {student.student_id_number}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <a href={route('teacher.scores.index')} className="text-indigo-600 hover:text-indigo-900">Record Scores</a>
                                                </td>
                                            </tr>
                                        ))}
                                        {students.length === 0 && (
                                            <tr>
                                                <td colSpan="3" className="px-6 py-4 text-center text-gray-500">
                                                    No students assigned to your class yet.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Recent Assignments / Quick Actions */}
                        <div className="space-y-6">
                            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                                <div className="p-6 text-gray-900 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-semibold">Recent Assignments</h3>
                                    <button className="text-blue-600 text-sm hover:underline font-medium">+ New</button>
                                </div>
                                <ul className="divide-y divide-gray-100">
                                    {assignments.map((assignment) => (
                                        <li key={assignment.id} className="p-4 hover:bg-gray-50 transition">
                                            <div className="font-medium text-gray-800">{assignment.title}</div>
                                            <div className="text-xs text-gray-500 mt-1 flex justify-between">
                                                <span>{assignment.subject}</span>
                                                <span>Due: {new Date(assignment.due_date).toLocaleDateString()}</span>
                                            </div>
                                        </li>
                                    ))}
                                    {assignments.length === 0 && (
                                        <li className="p-6 text-center text-gray-400 text-sm">No active assignments.</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
