import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function ExperienceIndex({ experiences }) {
    const destroy = (id) => {
        if (confirm('Delete this experience?')) router.delete(route('admin.experience.destroy', id));
    };

    return (
        <AuthenticatedLayout header="Experience">
            <Head title="Manage Experience" />
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Work Experience</h1>
                        <p className="text-sm text-gray-500 mt-1">{experiences.length} role(s) listed</p>
                    </div>
                    <Link href={route('admin.experience.create')}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
                        <Plus size={18} /> Add Experience
                    </Link>
                </div>

                <div className="space-y-4">
                    {experiences.length === 0 && (
                        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">
                            No experience listed yet.
                        </div>
                    )}
                    {experiences.map((exp) => (
                        <div key={exp.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-gray-900">{exp.role}</h3>
                                    <p className="text-blue-600 font-medium text-sm mt-0.5">{exp.company}</p>
                                    <p className="text-xs text-gray-400 mt-1">{exp.duration}</p>
                                    {exp.responsibilities && (
                                        <ul className="mt-3 space-y-1">
                                            {exp.responsibilities.slice(0, 2).map((r, i) => (
                                                <li key={i} className="text-sm text-gray-600 flex gap-2">
                                                    <span className="text-blue-400 flex-shrink-0">▹</span>
                                                    <span>{r}</span>
                                                </li>
                                            ))}
                                            {exp.responsibilities.length > 2 && (
                                                <li className="text-xs text-gray-400">+{exp.responsibilities.length - 2} more...</li>
                                            )}
                                        </ul>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <Link href={route('admin.experience.edit', exp.id)}
                                        className="p-2 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-500 rounded-lg transition-colors">
                                        <Pencil size={16} />
                                    </Link>
                                    <button onClick={() => destroy(exp.id)}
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
