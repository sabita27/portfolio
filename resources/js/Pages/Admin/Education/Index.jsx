import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, MapPin } from 'lucide-react';

export default function EducationIndex({ educations }) {
    const destroy = (id) => {
        if (confirm('Delete this education entry?')) router.delete(route('admin.education.destroy', id));
    };

    return (
        <AuthenticatedLayout header="Education">
            <Head title="Manage Education" />
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Education</h1>
                        <p className="text-sm text-gray-500 mt-1">{educations.length} education record(s)</p>
                    </div>
                    <Link href={route('admin.education.create')}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm transition-colors">
                        <Plus size={18} /> Add Education
                    </Link>
                </div>

                <div className="space-y-4">
                    {educations.length === 0 && (
                        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">No education records yet.</div>
                    )}
                    {educations.map((edu) => (
                        <div key={edu.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-gray-900">{edu.degree}</h3>
                                    <p className="text-blue-600 font-medium text-sm mt-0.5">{edu.institution}</p>
                                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                                        <span className="flex items-center gap-1"><MapPin size={12} />{edu.location}</span>
                                        <span>{edu.duration}</span>
                                        {edu.cgpa && <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">CGPA: {edu.cgpa}</span>}
                                        {edu.percentage && <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">{edu.percentage}</span>}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <Link href={route('admin.education.edit', edu.id)}
                                        className="p-2 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-500 rounded-lg transition-colors">
                                        <Pencil size={16} />
                                    </Link>
                                    <button onClick={() => destroy(edu.id)}
                                        className="p-2 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-500 rounded-lg transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
