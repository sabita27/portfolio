import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Save, Upload, User } from 'lucide-react';
import { useRef, useState } from 'react';

export default function SettingsIndex({ settings }) {
    const fileRef = useRef(null);
    const [preview, setPreview] = useState(
        settings.profile_image ? `/storage/${settings.profile_image}` : null
    );

    const { data, setData, post, processing, errors } = useForm({
        name:           settings.name     || '',
        headline:       settings.headline || '',
        phone:          settings.phone    || '',
        email:          settings.email    || '',
        linkedin:       settings.linkedin || '',
        github:         settings.github   || '',
        summary:        settings.summary  || '',
        profile_image:  null,
    });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setData('profile_image', file);
        setPreview(URL.createObjectURL(file));
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.settings.update'), { forceFormData: true });
    };

    const inputClass = "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
    const errorClass = "text-red-500 text-xs mt-1";

    return (
        <AuthenticatedLayout header="Settings">
            <Head title="Portfolio Settings" />
            <div className="max-w-2xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Portfolio Settings</h1>
                    <p className="text-sm text-gray-500 mt-1">Your personal info shown across the public portfolio page.</p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
                    <form onSubmit={submit} className="space-y-6">

                        {/* Profile Image Upload */}
                        <div>
                            <label className={labelClass}>Profile Photo</label>
                            <div className="flex items-center gap-6">
                                {/* Preview */}
                                <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200 flex items-center justify-center flex-shrink-0">
                                    {preview ? (
                                        <img src={preview} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={40} className="text-gray-300" />
                                    )}
                                </div>
                                <div>
                                    <button
                                        type="button"
                                        onClick={() => fileRef.current.click()}
                                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                        <Upload size={16} /> Upload Photo
                                    </button>
                                    <p className="text-xs text-gray-400 mt-2">JPG, PNG or WebP. Max 2MB.<br />This photo appears in the hero section of your portfolio.</p>
                                </div>
                                <input
                                    ref={fileRef}
                                    type="file"
                                    accept="image/jpg,image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </div>
                            {errors.profile_image && <p className={errorClass}>{errors.profile_image}</p>}
                        </div>

                        <hr className="border-gray-100" />

                        <div>
                            <label className={labelClass}>Full Name *</label>
                            <input className={inputClass} value={data.name} onChange={e => setData('name', e.target.value)} placeholder="e.g. Sabita Sau" />
                            {errors.name && <p className={errorClass}>{errors.name}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>Headline / Badge Text *</label>
                            <input className={inputClass} value={data.headline} onChange={e => setData('headline', e.target.value)} placeholder="e.g. Laravel Developer | Full Stack Engineer" />
                            <p className="text-xs text-gray-400 mt-1">Shown as the badge in your portfolio hero section.</p>
                            {errors.headline && <p className={errorClass}>{errors.headline}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Phone *</label>
                                <input className={inputClass} value={data.phone} onChange={e => setData('phone', e.target.value)} placeholder="9002950224" />
                                {errors.phone && <p className={errorClass}>{errors.phone}</p>}
                            </div>
                            <div>
                                <label className={labelClass}>Email *</label>
                                <input className={inputClass} type="email" value={data.email} onChange={e => setData('email', e.target.value)} placeholder="you@email.com" />
                                {errors.email && <p className={errorClass}>{errors.email}</p>}
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>LinkedIn URL *</label>
                            <input className={inputClass} value={data.linkedin} onChange={e => setData('linkedin', e.target.value)} placeholder="https://linkedin.com/in/your-profile" />
                            {errors.linkedin && <p className={errorClass}>{errors.linkedin}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>GitHub URL *</label>
                            <input className={inputClass} value={data.github} onChange={e => setData('github', e.target.value)} placeholder="https://github.com/yourusername" />
                            {errors.github && <p className={errorClass}>{errors.github}</p>}
                        </div>

                        <div>
                            <label className={labelClass}>Professional Summary *</label>
                            <textarea className={inputClass} rows={5} value={data.summary} onChange={e => setData('summary', e.target.value)} placeholder="Write a brief professional summary..." />
                            {errors.summary && <p className={errorClass}>{errors.summary}</p>}
                        </div>

                        <div className="pt-2">
                            <button type="submit" disabled={processing}
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-60 shadow-sm transition-colors">
                                <Save size={16} /> {processing ? 'Saving...' : 'Save Settings'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
