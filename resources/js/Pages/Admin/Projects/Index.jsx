import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react';

export default function ProjectsIndex({ projects }) {
    const destroy = (id) => {
        if (confirm('Are you sure you want to delete this project?')) {
            router.delete(route('admin.projects.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout header="Projects">
            <Head title="Manage Projects" />
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
                        <p className="text-sm text-gray-500 mt-1">{projects.length} project(s) on your portfolio</p>
                    </div>
                    <Link href={route('admin.projects.create')}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
                        <Plus size={18} /> Add Project
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-5">
                    {projects.length === 0 && (
                        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">
                            No projects yet. Click "Add Project" to get started.
                        </div>
                    )}
                    {projects.map((project) => (
                        <div key={project.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-gray-900 truncate">{project.name}</h3>
                                        {project.link && (
                                            <a href={project.link} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-700 flex-shrink-0">
                                                <ExternalLink size={16} />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-xs text-blue-600 font-medium mb-2">{project.duration}</p>
                                    <p className="text-sm text-gray-500 mb-3 font-mono">{project.tech_stack}</p>
                                    {project.highlights && (
                                        <ul className="space-y-1">
                                            {project.highlights.slice(0, 2).map((h, i) => (
                                                <li key={i} className="text-sm text-gray-600 flex gap-2">
                                                    <span className="text-blue-400 flex-shrink-0">▹</span>
                                                    <span className="truncate">{h}</span>
                                                </li>
                                            ))}
                                            {project.highlights.length > 2 && (
                                                <li className="text-xs text-gray-400">+{project.highlights.length - 2} more highlights...</li>
                                            )}
                                        </ul>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <Link href={route('admin.projects.edit', project.id)}
                                        className="p-2 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-500 rounded-lg transition-colors">
                                        <Pencil size={16} />
                                    </Link>
                                    <button onClick={() => destroy(project.id)}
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
