import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, X } from 'lucide-react';

export default function ExperienceForm({ experience }) {
    const isEdit = !!experience;

    const { data, setData, post, put, processing, errors } = useForm({
        company:          experience?.company          || '',
        role:             experience?.role             || '',
        duration:         experience?.duration         || '',
        responsibilities: experience?.responsibilities || [''],
    });

    const addItem    = ()       => setData('responsibilities', [...data.responsibilities, '']);
    const removeItem = (i)      => setData('responsibilities', data.responsibilities.filter((_, idx) => idx !== i));
    const updateItem = (i, val) => {
        const u = [...data.responsibilities]; u[i] = val;
        setData('responsibilities', u);
    };

    const submit = (e) => {
        e.preventDefault();
        setData('responsibilities', data.responsibilities.filter(r => r.trim()));
        if (isEdit) put(route('admin.experience.update', experience.id));
        else post(route('admin.experience.store'));
    };

    const inputClass = "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
    const errorClass = "text-red-500 text-xs mt-1";

    return (
        <AuthenticatedLayout header={isEdit ? 'Edit Experience' : 'Add Experience'}>
            <Head title={isEdit ? 'Edit Experience' : 'Add Experience'} />
            <div className="max-w-2xl mx-auto">
                <Link href={route('admin.experience.index')} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6">
                    <ArrowLeft size={16} /> Back to Experience
                </Link>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">{isEdit ? 'Edit Experience' : 'Add Work Experience'}</h1>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className={labelClass}>Company Name *</label>
                            <input className={inputClass} value={data.company} onChange={e => setData('company', e.target.value)} placeholder="e.g. Sridipta Research & Development" />
                            {errors.company && <p className={errorClass}>{errors.company}</p>}
                        </div>
                        <div>
                            <label className={labelClass}>Role / Position *</label>
                            <input className={inputClass} value={data.role} onChange={e => setData('role', e.target.value)} placeholder="e.g. Laravel Developer" />
                            {errors.role && <p className={errorClass}>{errors.role}</p>}
                        </div>
                        <div>
                            <label className={labelClass}>Duration *</label>
                            <input className={inputClass} value={data.duration} onChange={e => setData('duration', e.target.value)} placeholder="e.g. January 2026 – Present" />
                            {errors.duration && <p className={errorClass}>{errors.duration}</p>}
                        </div>
                        <div>
                            <label className={labelClass}>Responsibilities</label>
                            <div className="space-y-2">
                                {data.responsibilities.map((r, i) => (
                                    <div key={i} className="flex gap-2 items-center">
                                        <input className={inputClass} value={r} onChange={e => updateItem(i, e.target.value)} placeholder={`Responsibility ${i + 1}...`} />
                                        {data.responsibilities.length > 1 && (
                                            <button type="button" onClick={() => removeItem(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg flex-shrink-0">
                                                <X size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={addItem} className="mt-2 flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium">
                                <Plus size={15} /> Add Responsibility
                            </button>
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                            <button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-60 shadow-sm">
                                {processing ? 'Saving...' : (isEdit ? 'Update' : 'Create')}
                            </button>
                            <Link href={route('admin.experience.index')} className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</Link>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
