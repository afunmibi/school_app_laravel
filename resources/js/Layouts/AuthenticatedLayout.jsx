import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const role = user.role; // 'admin', 'teacher', 'student'

    const navLinks = {
        admin: [
            { name: 'Dashboard', href: route('admin.dashboard'), icon: 'dashboard' },
            { name: 'Manage Teachers', href: route('admin.teachers.index'), icon: 'people' },
            { name: 'Approve Students', href: route('admin.students.approve'), icon: 'how_to_reg' },
            { name: 'Results Approval', href: route('admin.results.approve'), icon: 'check_circle' },
        ],
        teacher: [
            { name: 'Dashboard', href: route('teacher.dashboard'), icon: 'dashboard' },
            { name: 'Record Scores', href: route('teacher.scores.index'), icon: 'edit_note' },
            { name: 'Assignments', href: route('teacher.assignments.index'), icon: 'assignment' },
            { name: 'Attendance', href: route('teacher.attendance.index'), icon: 'calendar_today' },
        ],
        student: [
            { name: 'Dashboard', href: route('student.dashboard'), icon: 'dashboard' },
            { name: 'My Profile', href: route('profile.edit'), icon: 'person' },
            { name: 'View Results', href: route('student.results.index'), icon: 'article' },
            { name: 'Homework', href: route('student.homework.index'), icon: 'book' },
            { name: 'ID Card', href: route('student.id_card'), icon: 'badge' },
        ],
    };

    const currentLinks = navLinks[role] || [];

    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside
                className={`${isSidebarOpen ? 'w-64' : 'w-20'
                    } transition-all duration-300 ease-in-out bg-slate-900 text-white flex flex-col shadow-xl z-20`}
            >
                {/* Logo Section */}
                <div className="h-16 flex items-center px-6 bg-slate-800">
                    <Link href="/" className="flex items-center gap-3">
                        <ApplicationLogo className="h-8 w-8 fill-current text-blue-400" />
                        {isSidebarOpen && <span className="font-bold text-lg tracking-tight">SCHOOL APP</span>}
                    </Link>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 mt-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">
                    {currentLinks.map((link, idx) => (
                        <Link
                            key={idx}
                            href={link.href}
                            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${route().current() === link.href ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
                                {link.icon}
                            </span>
                            {isSidebarOpen && <span className="font-medium">{link.name}</span>}
                        </Link>
                    ))}
                </nav>

                {/* Bottom User Section */}
                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400"
                    >
                        <span className="material-symbols-outlined italic">
                            {isSidebarOpen ? 'keyboard_double_arrow_left' : 'keyboard_double_arrow_right'}
                        </span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header / Top Nav */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
                    <div>
                        {header}
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors group">
                                        <div className="text-right hidden sm:block">
                                            <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{user.name}</div>
                                            <div className="text-xs text-gray-500 capitalize">{user.role}</div>
                                        </div>
                                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
                                            {user.name[0]}
                                        </div>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                                    <Dropdown.Link href={route('logout')} method="post" as="button">
                                        Log Out
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <div className="max-w-7xl mx-auto animation-fade-in">
                        {usePage().props.flash?.success && (
                            <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
                                <span className="block sm:inline">{usePage().props.flash.success}</span>
                            </div>
                        )}
                        {usePage().props.flash?.error && (
                            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                                <span className="block sm:inline">{usePage().props.flash.error}</span>
                            </div>
                        )}
                        {children}
                    </div>
                </main>
            </div>

            {/* CSS Variables for Material Symbols and Animations */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0');
                
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #94a3b8;
                }

                .animation-fade-in {
                    animation: fadeIn 0.4s ease-out;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}} />
        </div>
    );
}
