import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, X } from 'lucide-react';

export default function SkillForm({ skill }) {
    const isEdit = !!skill;

    const { data, setData, post, put, processing, errors } = useForm({
        category: skill?.category || '',
        items:    skill?.items    || [''],
    });

    const addItem    = ()       => setData('items', [...data.items, '']);
    const removeItem = (i)      => setData('items', data.items.filter((_, idx) => idx !== i));
    const updateItem = (i, val) => {
        const u = [...data.items]; u[i] = val;
        setData('items', u);
    };

    const submit = (e) => {
        e.preventDefault();
        setData('items', data.items.filter(item => item.trim()));
        if (isEdit) put(route('admin.skills.update', skill.id));
        else post(route('admin.skills.store'));
    };

    const inputClass = "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";

    return (
        <AuthenticatedLayout header={isEdit ? 'Edit Skill Category' : 'Add Skill Category'}>
            <Head title={isEdit ? 'Edit Skill' : 'Add Skill'} />
            <div className="max-w-2xl mx-auto">
                <Link href={route('admin.skills.index')} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6">
                    <ArrowLeft size={16} /> Back to Skills
                </Link>
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">{isEdit ? 'Edit Skill Category' : 'Add Skill Category'}</h1>
                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className={labelClass}>Category Name *</label>
                            <input className={inputClass} value={data.category} onChange={e => setData('category', e.target.value)} placeholder="e.g. Programming Languages" />
                            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                        </div>
                        <div>
                            <label className={labelClass}>Skills *</label>
                            <div className="space-y-2">
                                {data.items.map((item, i) => (
                                    <div key={i} className="flex gap-2 items-center">
                                        <input className={inputClass} value={item} onChange={e => updateItem(i, e.target.value)} placeholder={`Skill ${i + 1} (e.g. PHP)`} />
                                        {data.items.length > 1 && (
                                            <button type="button" onClick={() => removeItem(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg flex-shrink-0">
                                                <X size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={addItem} className="mt-2 flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium">
                                <Plus size={15} /> Add Skill
                            </button>
                            {errors.items && <p className="text-red-500 text-xs mt-1">{errors.items}</p>}
                        </div>
                        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                            <button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-60 shadow-sm">
                                {processing ? 'Saving...' : (isEdit ? 'Update' : 'Create')}
                            </button>
                            <Link href={route('admin.skills.index')} className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</Link>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
