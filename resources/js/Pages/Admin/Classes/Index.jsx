import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function ClassesIndex({ classes, teachers, students }) {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showAssignTeacherModal, setShowAssignTeacherModal] = useState(false);
    const [showAssignStudentsModal, setShowAssignStudentsModal] = useState(false);
    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedStudents, setSelectedStudents] = useState([]);

    const createForm = useForm({
        name: '',
        level: '',
        section: '',
        capacity: 40,
        teacher_id: '',
    });

    const editForm = useForm({
        name: '',
        level: '',
        section: '',
        capacity: 40,
        teacher_id: '',
    });

    const assignTeacherForm = useForm({
        teacher_id: '',
    });

    const assignStudentsForm = useForm({
        student_ids: [],
        academic_year: new Date().getFullYear().toString(),
        term: 'First Term',
    });

    const handleCreate = (e) => {
        e.preventDefault();
        createForm.post(route('admin.classes.store'), {
            onSuccess: () => {
                setShowCreateModal(false);
                createForm.reset();
            },
        });
    };

    const handleEdit = (e) => {
        e.preventDefault();
        editForm.put(route('admin.classes.update', selectedClass.id), {
            onSuccess: () => {
                setShowEditModal(false);
                setSelectedClass(null);
            },
        });
    };

    const handleAssignTeacher = (e) => {
        e.preventDefault();
        assignTeacherForm.post(route('admin.classes.assign-teacher', selectedClass.id), {
            onSuccess: () => {
                setShowAssignTeacherModal(false);
                setSelectedClass(null);
                assignTeacherForm.reset();
            },
        });
    };

    const handleAssignStudents = (e) => {
        e.preventDefault();
        assignStudentsForm.post(route('admin.classes.assign-students', selectedClass.id), {
            onSuccess: () => {
                setShowAssignStudentsModal(false);
                setSelectedClass(null);
                setSelectedStudents([]);
                assignStudentsForm.reset();
            },
        });
    };

    const openEditModal = (classItem) => {
        setSelectedClass(classItem);
        editForm.setData({
            name: classItem.name,
            level: classItem.level,
            section: classItem.section || '',
            capacity: classItem.capacity,
            teacher_id: classItem.teacher_id || '',
        });
        setShowEditModal(true);
    };

    const openAssignTeacherModal = (classItem) => {
        setSelectedClass(classItem);
        assignTeacherForm.setData({ teacher_id: classItem.teacher_id || '' });
        setShowAssignTeacherModal(true);
    };

    const openAssignStudentsModal = (classItem) => {
        setSelectedClass(classItem);
        setSelectedStudents([]);
        assignStudentsForm.setData({
            student_ids: [],
            academic_year: new Date().getFullYear().toString(),
            term: 'First Term',
        });
        setShowAssignStudentsModal(true);
    };

    const handleDelete = (classId) => {
        if (confirm('Are you sure you want to delete this class?')) {
            router.delete(route('admin.classes.destroy', classId));
        }
    };

    const handleRemoveStudent = (classId, studentId) => {
        if (confirm('Are you sure you want to remove this student from the class?')) {
            router.delete(route('admin.classes.remove-student', [classId, studentId]));
        }
    };

    const toggleStudentSelection = (studentId) => {
        const newSelection = selectedStudents.includes(studentId)
            ? selectedStudents.filter(id => id !== studentId)
            : [...selectedStudents, studentId];
        setSelectedStudents(newSelection);
        assignStudentsForm.setData('student_ids', newSelection);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Class Management
                    </h2>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Create Class
                    </button>
                </div>
            }
        >
            <Head title="Class Management" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Classes Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {classes.map((classItem) => (
                            <div key={classItem.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{classItem.name}</h3>
                                            <p className="text-sm text-gray-500">{classItem.level}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => openEditModal(classItem)}
                                                className="p-2 text-gray-400 hover:text-blue-600 transition"
                                                title="Edit"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(classItem.id)}
                                                className="p-2 text-gray-400 hover:text-red-600 transition"
                                                title="Delete"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">Capacity:</span>
                                            <span className="font-medium">{classItem.students?.length || 0} / {classItem.capacity}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">Teacher:</span>
                                            <span className="font-medium">
                                                {classItem.teacher ? classItem.teacher.user?.name : 'Not Assigned'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                                        <button
                                            onClick={() => openAssignTeacherModal(classItem)}
                                            className="w-full px-3 py-2 text-sm bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            {classItem.teacher ? 'Change Teacher' : 'Assign Teacher'}
                                        </button>
                                        <button
                                            onClick={() => openAssignStudentsModal(classItem)}
                                            className="w-full px-3 py-2 text-sm bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                            </svg>
                                            Assign Students
                                        </button>
                                    </div>
                                </div>

                                {/* Students List */}
                                {classItem.students && classItem.students.length > 0 && (
                                    <div className="px-6 pb-6">
                                        <h4 className="text-sm font-semibold text-gray-700 mb-3">Enrolled Students ({classItem.students.length})</h4>
                                        <div className="space-y-2 max-h-40 overflow-y-auto">
                                            {classItem.students.map((student) => (
                                                <div key={student.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">
                                                            {student.user?.name?.charAt(0) || 'S'}
                                                        </div>
                                                        <span className="text-sm text-gray-700">{student.user?.name || 'Unknown'}</span>
                                                    </div>
                                                    <button
                                                        onClick={() => handleRemoveStudent(classItem.id, student.id)}
                                                        className="p-1 text-gray-400 hover:text-red-600 transition"
                                                        title="Remove Student"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {classes.length === 0 && (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No Classes Created</h3>
                            <p className="text-gray-500 mb-4">Get started by creating your first class</p>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                            >
                                Create First Class
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Create New Class</h3>
                        <form onSubmit={handleCreate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
                                <input
                                    type="text"
                                    value={createForm.data.name}
                                    onChange={(e) => createForm.setData('name', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., JSS 1A"
                                    required
                                />
                                {createForm.errors.name && <p className="mt-1 text-sm text-red-600">{createForm.errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                                <select
                                    value={createForm.data.level}
                                    onChange={(e) => createForm.setData('level', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    required
                                >
                                    <option value="">Select Level</option>
                                    <option value="JSS1">JSS 1</option>
                                    <option value="JSS2">JSS 2</option>
                                    <option value="JSS3">JSS 3</option>
                                    <option value="SSS1">SSS 1</option>
                                    <option value="SSS2">SSS 2</option>
                                    <option value="SSS3">SSS 3</option>
                                </select>
                                {createForm.errors.level && <p className="mt-1 text-sm text-red-600">{createForm.errors.level}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Section (Optional)</label>
                                <input
                                    type="text"
                                    value={createForm.data.section}
                                    onChange={(e) => createForm.setData('section', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., A, B, C"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                                <input
                                    type="number"
                                    value={createForm.data.capacity}
                                    onChange={(e) => createForm.setData('capacity', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    min="1"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Class Teacher (Optional)</label>
                                <select
                                    value={createForm.data.teacher_id}
                                    onChange={(e) => createForm.setData('teacher_id', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">Select Teacher</option>
                                    {teachers.map((teacher) => (
                                        <option key={teacher.id} value={teacher.id}>
                                            {teacher.user?.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={createForm.processing}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                                >
                                    {createForm.processing ? 'Creating...' : 'Create Class'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {showEditModal && selectedClass && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Class</h3>
                        <form onSubmit={handleEdit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
                                <input
                                    type="text"
                                    value={editForm.data.name}
                                    onChange={(e) => editForm.setData('name', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                                <select
                                    value={editForm.data.level}
                                    onChange={(e) => editForm.setData('level', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    required
                                >
                                    <option value="JSS1">JSS 1</option>
                                    <option value="JSS2">JSS 2</option>
                                    <option value="JSS3">JSS 3</option>
                                    <option value="SSS1">SSS 1</option>
                                    <option value="SSS2">SSS 2</option>
                                    <option value="SSS3">SSS 3</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                                <input
                                    type="text"
                                    value={editForm.data.section}
                                    onChange={(e) => editForm.setData('section', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                                <input
                                    type="number"
                                    value={editForm.data.capacity}
                                    onChange={(e) => editForm.setData('capacity', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    min="1"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Class Teacher</label>
                                <select
                                    value={editForm.data.teacher_id}
                                    onChange={(e) => editForm.setData('teacher_id', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">Select Teacher</option>
                                    {teachers.map((teacher) => (
                                        <option key={teacher.id} value={teacher.id}>
                                            {teacher.user?.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                                >
                                    {editForm.processing ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Assign Teacher Modal */}
            {showAssignTeacherModal && selectedClass && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Assign Teacher</h3>
                        <p className="text-gray-500 mb-4">to {selectedClass.name}</p>
                        <form onSubmit={handleAssignTeacher} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select Teacher</label>
                                <select
                                    value={assignTeacherForm.data.teacher_id}
                                    onChange={(e) => assignTeacherForm.setData('teacher_id', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    required
                                >
                                    <option value="">Choose a teacher</option>
                                    {teachers.map((teacher) => (
                                        <option key={teacher.id} value={teacher.id}>
                                            {teacher.user?.name} {teacher.class_assigned && `(Currently: ${teacher.class_assigned})`}
                                        </option>
                                    ))}
                                </select>
                                {assignTeacherForm.errors.teacher_id && <p className="mt-1 text-sm text-red-600">{assignTeacherForm.errors.teacher_id}</p>}
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowAssignTeacherModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={assignTeacherForm.processing}
                                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
                                >
                                    {assignTeacherForm.processing ? 'Assigning...' : 'Assign Teacher'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Assign Students Modal */}
            {showAssignStudentsModal && selectedClass && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900">Assign Students</h3>
                            <p className="text-gray-500">to {selectedClass.name}</p>
                        </div>
                        <form onSubmit={handleAssignStudents} className="flex flex-col h-full">
                            <div className="p-6 space-y-4 overflow-y-auto">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
                                        <input
                                            type="text"
                                            value={assignStudentsForm.data.academic_year}
                                            onChange={(e) => assignStudentsForm.setData('academic_year', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
                                        <select
                                            value={assignStudentsForm.data.term}
                                            onChange={(e) => assignStudentsForm.setData('term', e.target.value)}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            required
                                        >
                                            <option value="First Term">First Term</option>
                                            <option value="Second Term">Second Term</option>
                                            <option value="Third Term">Third Term</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Select Students ({selectedStudents.length} selected)
                                    </label>
                                    <div className="max-h-64 overflow-y-auto border border-gray-200 rounded-lg p-2 space-y-2">
                                        {students.filter(s => !selectedClass.students?.find(cs => cs.id === s.id)).map((student) => (
                                            <label key={student.id} className="flex items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedStudents.includes(student.id)}
                                                    onChange={() => toggleStudentSelection(student.id)}
                                                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                                />
                                                <div className="ml-3 flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">
                                                        {student.user?.name?.charAt(0) || 'S'}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">{student.user?.name}</p>
                                                        <p className="text-xs text-gray-500">{student.student_id}</p>
                                                    </div>
                                                </div>
                                            </label>
                                        ))}
                                        {students.filter(s => !selectedClass.students?.find(cs => cs.id === s.id)).length === 0 && (
                                            <p className="text-center text-gray-500 py-4">All students are already enrolled in this class</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 border-t border-gray-200 bg-gray-50 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowAssignStudentsModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={assignStudentsForm.processing || selectedStudents.length === 0}
                                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                                >
                                    {assignStudentsForm.processing ? 'Assigning...' : `Assign ${selectedStudents.length} Students`}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
