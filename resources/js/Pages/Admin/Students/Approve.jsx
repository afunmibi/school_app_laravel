import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react'; // Import router for manual visits
import { useState } from 'react';

export default function Approve({ pending_students, available_classes }) {
    const { post } = useForm();
    const [selectedClasses, setSelectedClasses] = useState({});

    const handleClassChange = (studentId, className) => {
        setSelectedClasses(prev => ({
            ...prev,
            [studentId]: className
        }));
    };

    const handleApprove = (id) => {
        const assignedClass = selectedClasses[id];
        if (!assignedClass) {
            alert('Please select a class to assign before approving.');
            return;
        }

        if (confirm(`Are you sure you want to approve this student and assign them to ${assignedClass}?`)) {
            router.post(route('admin.students.approve.post', id), {
                class_assigned: assignedClass
            });
        }
    };

    const handleReject = (id) => {
        if (confirm('Are you sure you want to REJECT this registration?')) {
            router.post(route('admin.students.reject.post', id));
        }
    };

    // ... (rest of the component structure)

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Approve Student Registrations
                </h2>
            }
        >
            <Head title="Approve Students" />

            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email/Phone</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assign Class</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {pending_students.map((student) => (
                                <tr key={student.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.registration_id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.full_name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div>{student.email}</div>
                                        <div>{student.phone}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <select
                                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                            value={selectedClasses[student.id] || ''}
                                            onChange={(e) => handleClassChange(student.id, e.target.value)}
                                        >
                                            <option value="">Select Class</option>
                                            {available_classes.map((cls) => (
                                                <option key={cls} value={cls}>{cls}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => handleApprove(student.id)}
                                            className="text-green-600 hover:text-green-900 font-bold"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleReject(student.id)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Reject
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {pending_students.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                                        No pending registrations found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
