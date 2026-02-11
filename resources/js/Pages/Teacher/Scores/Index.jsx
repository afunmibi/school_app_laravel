import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ class_info, students, subjects }) {
    const { data, setData, post, processing, errors } = useForm({
        student_id: '',
        subject: '',
        ca_score: '',
        exam_score: '',
        term: 'First Term',
        session: '2025/2026',
        class_assigned: class_info,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('teacher.scores.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Record Scores - {class_info}
                </h2>
            }
        >
            <Head title="Record Scores" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white border-b border-gray-200">
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Student</label>
                                    <select
                                        name="student_id"
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        onChange={e => setData('student_id', e.target.value)}
                                        value={data.student_id}
                                        required
                                    >
                                        <option value="">Select Student</option>
                                        {students.map(student => (
                                            <option key={student.user_id} value={student.user_id}>
                                                {student.user.name} ({student.student_id_number})
                                            </option>
                                        ))}
                                    </select>
                                    {errors.student_id && <div className="text-red-500 text-sm mt-1">{errors.student_id}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Subject</label>
                                    <select
                                        name="subject"
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        onChange={e => setData('subject', e.target.value)}
                                        value={data.subject}
                                        required
                                    >
                                        <option value="">Select Subject</option>
                                        {subjects.map(sub => (
                                            <option key={sub} value={sub}>{sub}</option>
                                        ))}
                                    </select>
                                    {errors.subject && <div className="text-red-500 text-sm mt-1">{errors.subject}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">CA Score (Max 40)</label>
                                    <input
                                        type="number"
                                        name="ca_score"
                                        max="40"
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        onChange={e => setData('ca_score', e.target.value)}
                                        value={data.ca_score}
                                        required
                                    />
                                    {errors.ca_score && <div className="text-red-500 text-sm mt-1">{errors.ca_score}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Exam Score (Max 60)</label>
                                    <input
                                        type="number"
                                        name="exam_score"
                                        max="60"
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        onChange={e => setData('exam_score', e.target.value)}
                                        value={data.exam_score}
                                        required
                                    />
                                    {errors.exam_score && <div className="text-red-500 text-sm mt-1">{errors.exam_score}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Term</label>
                                    <select
                                        name="term"
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        onChange={e => setData('term', e.target.value)}
                                        value={data.term}
                                    >
                                        <option value="First Term">First Term</option>
                                        <option value="Second Term">Second Term</option>
                                        <option value="Third Term">Third Term</option>
                                    </select>
                                </div>

                                <div className="flex items-end">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                                    >
                                        Save Score
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
