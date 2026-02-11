import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link } from '@inertiajs/react';

export default function PreRegisterSummary({ credentials }) {
    return (
        <GuestLayout>
            <Head title="Pre-Registration Successful" />

            <div className="text-center">
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Pre-Registration Successful!</h2>
                <p className="text-gray-600 mb-6">Please save your credentials below to complete your registration.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 space-y-4 mb-6 border border-gray-200">
                <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500 text-sm">Registration ID:</span>
                    <span className="font-mono font-bold">{credentials.registration_id}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500 text-sm">Student ID:</span>
                    <span className="font-mono font-bold">{credentials.student_id}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2 text-blue-600">
                    <span className="text-sm font-medium">Unique ID (Username):</span>
                    <span className="font-mono font-bold text-lg">{credentials.unique_id}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2 text-rose-600">
                    <span className="text-sm font-medium">Temp Password:</span>
                    <span className="font-mono font-bold text-lg">{credentials.temporary_password}</span>
                </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                <p className="text-amber-800 text-sm">
                    ⚠️ Kindly make a payment of <strong>N{new Intl.NumberFormat().format(credentials.payment_amount)}</strong> to the school account.
                    <br />
                    Return to the portal to log in and complete your registration after payment.
                </p>
            </div>

            <div className="flex flex-col gap-3">
                <Link
                    href={route('login')}
                    className="w-full inline-flex justify-center items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 focus:bg-blue-700 active:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                >
                    Proceed to Login
                </Link>
            </div>
        </GuestLayout>
    );
}
