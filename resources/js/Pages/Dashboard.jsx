import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ student_profile, results, assignments }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Student Dashboard
                </h2>
            }
        >
            <Head title="Student Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-8">
                    {/* Welcome Section */}
                    <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
                        <div className="relative z-10 flex items-center gap-6">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-3xl font-bold border-2 border-white/30">
                                {student_profile?.name?.[0] || 'S'}
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold">Welcome back, {student_profile?.name}!</h3>
                                <p className="text-blue-200 mt-1 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">school</span>
                                    Class: {student_profile?.class_assigned || 'Unassigned'}
                                </p>
                            </div>
                        </div>
                        <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 transform origin-bottom-right"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Results Section */}
                        <div className="md:col-span-2 bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-blue-600">analytics</span>
                                    Recent Results
                                </h3>
                                <a href={route('student.results.index')} className="text-sm text-blue-600 hover:text-blue-800 font-medium">View All</a>
                            </div>
                            <div className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-100">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Term</th>
                                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Score</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-100">
                                            {results.map((result) => (
                                                <tr key={result.id} className="hover:bg-gray-50/50 transition">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{result.subject}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{result.term}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${result.final_score >= 70 ? 'bg-green-100 text-green-800' :
                                                                result.final_score >= 50 ? 'bg-yellow-100 text-yellow-800' :
                                                                    'bg-red-100 text-red-800'
                                                            }`}>
                                                            {result.final_score}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                            {results.length === 0 && (
                                                <tr>
                                                    <td colSpan="3" className="px-6 py-8 text-center text-gray-400">
                                                        No results released yet.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Assignments / Quick Links */}
                        <div className="space-y-6">
                            <div className="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100">
                                <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                                    <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-amber-500">assignment_late</span>
                                        Pending Tasks
                                    </h3>
                                </div>
                                <ul className="divide-y divide-gray-100">
                                    {assignments.map((assignment) => (
                                        <li key={assignment.id} className="p-4 hover:bg-gray-50 transition group cursor-pointer">
                                            <div className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{assignment.title}</div>
                                            <div className="text-xs text-gray-500 mt-1 flex justify-between">
                                                <span>{assignment.subject}</span>
                                                <span className="text-red-500 font-medium">Due: {new Date(assignment.due_date).toLocaleDateString()}</span>
                                            </div>
                                        </li>
                                    ))}
                                    {assignments.length === 0 && (
                                        <li className="p-8 text-center">
                                            <div className="inline-block p-3 bg-green-50 rounded-full text-green-500 mb-2">
                                                <span className="material-symbols-outlined">check_circle</span>
                                            </div>
                                            <p className="text-gray-500 text-sm">All caught up! No pending assignments.</p>
                                        </li>
                                    )}
                                </ul>
                            </div>

                            {/* Quick Action Card example */}
                            <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                                <h4 className="font-bold text-indigo-900 mb-2">School Fees</h4>
                                <p className="text-indigo-700 text-sm mb-4">You have no outstanding payments.</p>
                                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                                    View History
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
