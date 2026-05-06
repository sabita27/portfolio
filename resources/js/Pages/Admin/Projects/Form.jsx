import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus, X, Upload, Image as ImageIcon } from 'lucide-react';
import { useRef, useState } from 'react';

export default function ProjectForm({ project }) {
    const isEdit = !!project;
    const fileRef = useRef(null);
    const [preview, setPreview] = useState(project?.image ? `/storage/${project.image}` : null);

    const { data, setData, post, processing, errors } = useForm({
        name:        project?.name       || '',
        duration:    project?.duration   || '',
        tech_stack:  project?.tech_stack || '',
        link:        project?.link       || '',
        highlights:  project?.highlights || [''],
        image:       null,
        _method:     isEdit ? 'PUT' : 'POST', // Inertia needs _method for PUT requests with files
    });

    const addHighlight    = ()       => setData('highlights', [...data.highlights, '']);
    const removeHighlight = (i)      => setData('highlights', data.highlights.filter((_, idx) => idx !== i));
    const updateHighlight = (i, val) => {
        const updated = [...data.highlights];
        updated[i] = val;
        setData('highlights', updated);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setData('image', file);
        setPreview(URL.createObjectURL(file));
    };

    const submit = (e) => {
        e.preventDefault();
        setData('highlights', data.highlights.filter(h => h.trim() !== ''));
        
        if (isEdit) {
            post(route('admin.projects.update', project.id), { forceFormData: true });
        } else {
            post(route('admin.projects.store'), { forceFormData: true });
        }
    };

    const inputClass = "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all";
    const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
    const errorClass = "text-red-500 text-xs mt-1";

    return (
        <AuthenticatedLayout header={isEdit ? 'Edit Project' : 'Add Project'}>
            <Head title={isEdit ? 'Edit Project' : 'Add Project'} />
            <div className="max-w-2xl mx-auto">
                <Link href={route('admin.projects.index')} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
                    <ArrowLeft size={16} /> Back to Projects
                </Link>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">{isEdit ? 'Edit Project' : 'Add New Project'}</h1>

                    <form onSubmit={submit} className="space-y-6">

                        {/* Project Image Upload */}
                        <div>
                            <label className={labelClass}>Project Image</label>
                            <div className="flex items-start gap-6">
                                <div className="w-32 h-24 rounded-lg overflow-hidden bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center flex-shrink-0">
                                    {preview ? (
                                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <ImageIcon size={30} className="text-gray-300" />
                                    )}
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="button"
                                        onClick={() => fileRef.current.click()}
                                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                        <Upload size={16} /> Upload Image
                                    </button>
                                    <p className="text-xs text-gray-400 mt-2">JPG, PNG or WebP. Max 2MB.<br />Aspect ratio 16:9 recommended.</p>
                                </div>
                                <input
                                    ref={fileRef}
                                    type="file"
                                    accept="image/jpg,image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </div>
                            {errors.image && <p className={errorClass}>{errors.image}</p>}
                        </div>

                        <hr className="border-gray-100" />

                        <div>
                            <label className={labelClass}>Project Name *</label>
                            <input className={inputClass} value={data.name} onChange={e => setData('name', e.target.value)} placeholder="e.g. TMS PRO" />
                            {errors.name && <p className={errorClass}>{errors.name}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>Duration *</label>
                            <input className={inputClass} value={data.duration} onChange={e => setData('duration', e.target.value)} placeholder="e.g. January 2026" />
                            {errors.duration && <p className={errorClass}>{errors.duration}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>Tech Stack *</label>
                            <input className={inputClass} value={data.tech_stack} onChange={e => setData('tech_stack', e.target.value)} placeholder="e.g. Laravel, MySQL, React" />
                            {errors.tech_stack && <p className={errorClass}>{errors.tech_stack}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>GitHub / Live Link</label>
                            <input className={inputClass} type="url" value={data.link} onChange={e => setData('link', e.target.value)} placeholder="https://github.com/..." />
                            {errors.link && <p className={errorClass}>{errors.link}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>Highlights / Key Points</label>
                            <div className="space-y-2">
                                {data.highlights.map((h, i) => (
                                    <div key={i} className="flex gap-2 items-center">
                                        <input className={inputClass} value={h} onChange={e => updateHighlight(i, e.target.value)} placeholder={`Highlight ${i + 1}...`} />
                                        {data.highlights.length > 1 && (
                                            <button type="button" onClick={() => removeHighlight(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg flex-shrink-0">
                                                <X size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={addHighlight} className="mt-2 flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium">
                                <Plus size={15} /> Add Highlight
                            </button>
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                            <button type="submit" disabled={processing}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-60 shadow-sm">
                                {processing ? 'Saving...' : (isEdit ? 'Update Project' : 'Create Project')}
                            </button>
                            <Link href={route('admin.projects.index')} className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
