import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

export default function EducationForm({ education }) {
    const isEdit = !!education;
    const { data, setData, post, put, processing, errors } = useForm({
        institution: education?.institution || '',
        degree: education?.degree || '',
        location: education?.location || '',
        duration: education?.duration || '',
        cgpa: education?.cgpa || '',
        percentage: education?.percentage || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) put(route('admin.education.update', education.id));
        else post(route('admin.education.store'));
    };

    const inputClass = "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
    const errorClass = "text-red-500 text-xs mt-1";

    return (
        <AuthenticatedLayout header={isEdit ? 'Edit Education' : 'Add Education'}>
            <Head title={isEdit ? 'Edit Education' : 'Add Education'} />
            <div className="max-w-2xl mx-auto">
                <Link href={route('admin.education.index')} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6">
                    <ArrowLeft size={16} /> Back to Education
                </Link>
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">{isEdit ? 'Edit Education' : 'Add Education'}</h1>
                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className={labelClass}>Institution *</label>
                            <input className={inputClass} value={data.institution} onChange={e => setData('institution', e.target.value)} placeholder="e.g. Siksha O Anusandhan University" />
                            {errors.institution && <p className={errorClass}>{errors.institution}</p>}
                        </div>
                        <div>
                            <label className={labelClass}>Degree *</label>
                            <input className={inputClass} value={data.degree} onChange={e => setData('degree', e.target.value)} placeholder="e.g. Master of Computer Application (MCA)" />
                            {errors.degree && <p className={errorClass}>{errors.degree}</p>}
                        </div>
                        <div>
                            <label className={labelClass}>Location *</label>
                            <input className={inputClass} value={data.location} onChange={e => setData('location', e.target.value)} placeholder="e.g. Bhubaneswar, Odisha" />
                            {errors.location && <p className={errorClass}>{errors.location}</p>}
                        </div>
                        <div>
                            <label className={labelClass}>Duration *</label>
                            <input className={inputClass} value={data.duration} onChange={e => setData('duration', e.target.value)} placeholder="e.g. Sep 2023 – Jun 2025" />
                            {errors.duration && <p className={errorClass}>{errors.duration}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>CGPA (if applicable)</label>
                                <input className={inputClass} value={data.cgpa} onChange={e => setData('cgpa', e.target.value)} placeholder="e.g. 9.29" />
                            </div>
                            <div>
                                <label className={labelClass}>Percentage (if applicable)</label>
                                <input className={inputClass} value={data.percentage} onChange={e => setData('percentage', e.target.value)} placeholder="e.g. 86%" />
                            </div>
                        </div>
                        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                            <button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-60 shadow-sm">
                                {processing ? 'Saving...' : (isEdit ? 'Update' : 'Create')}
                            </button>
                            <Link href={route('admin.education.index')} className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</Link>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
