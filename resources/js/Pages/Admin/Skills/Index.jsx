import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function SkillsIndex({ skills }) {
    const destroy = (id) => {
        if (confirm('Delete this skill category?')) router.delete(route('admin.skills.destroy', id));
    };

    return (
        <AuthenticatedLayout header="Skills">
            <Head title="Manage Skills" />
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Technical Skills</h1>
                        <p className="text-sm text-gray-500 mt-1">{skills.length} skill categories</p>
                    </div>
                    <Link href={route('admin.skills.create')} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm transition-colors">
                        <Plus size={18} /> Add Category
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {skills.length === 0 && (
                        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">No skills listed yet.</div>
                    )}
                    {skills.map((skill) => (
                        <div key={skill.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-base font-bold text-gray-900">{skill.category}</h3>
                                <div className="flex gap-2">
                                    <Link href={route('admin.skills.edit', skill.id)} className="p-2 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-500 rounded-lg transition-colors">
                                        <Pencil size={14} />
                                    </Link>
                                    <button onClick={() => destroy(skill.id)} className="p-2 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-500 rounded-lg transition-colors">
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {skill.items && skill.items.map((item, i) => (
                                    <span key={i} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium border border-blue-100">{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
