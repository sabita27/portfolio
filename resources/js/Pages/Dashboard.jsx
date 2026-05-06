import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Briefcase, BookOpen, Code, Award, TrendingUp, Plus, ArrowRight } from 'lucide-react';

export default function Dashboard({ stats }) {
    const statCards = [
        { title: 'Total Projects',     value: stats.projects,   icon: Briefcase, color: 'bg-blue-500',   border: 'border-blue-100', href: route('admin.projects.index') },
        { title: 'Experience Roles',   value: stats.experience, icon: Award,     color: 'bg-indigo-500', border: 'border-indigo-100', href: route('admin.experience.index') },
        { title: 'Education Entries',  value: stats.education,  icon: BookOpen,  color: 'bg-emerald-500',border: 'border-emerald-100', href: route('admin.education.index') },
        { title: 'Skill Categories',   value: stats.skills,     icon: Code,      color: 'bg-orange-500', border: 'border-orange-100', href: route('admin.skills.index') },
    ];

    const quickActions = [
        { label: 'Add New Project',    href: route('admin.projects.create'),   icon: Briefcase, color: 'text-blue-600 bg-blue-50 border-blue-200' },
        { label: 'Add Experience',     href: route('admin.experience.create'), icon: Award,     color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
        { label: 'Add Education',      href: route('admin.education.create'),  icon: BookOpen,  color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
        { label: 'Add Skill Category', href: route('admin.skills.create'),     icon: Code,      color: 'text-orange-600 bg-orange-50 border-orange-200' },
    ];

    return (
        <AuthenticatedLayout header="Dashboard Overview">
            <Head title="Dashboard" />
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Welcome Banner */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-md flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-1">Welcome to your Portfolio Admin!</h3>
                        <p className="text-blue-100 text-sm">Manage your portfolio content. All changes reflect live on your site.</p>
                    </div>
                    <Link href={route('home')} target="_blank"
                        className="hidden sm:flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white border border-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        View Live Site <ArrowRight size={16} />
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {statCards.map((stat, idx) => {
                        const Icon = stat.icon;
                        return (
                            <Link key={idx} href={stat.href} className={`bg-white rounded-xl p-6 shadow-sm border ${stat.border} hover:shadow-md transition-all group`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                                        <h4 className="text-4xl font-bold text-gray-900 mt-1">{stat.value}</h4>
                                    </div>
                                    <div className={`${stat.color} p-3 rounded-lg bg-opacity-10`}>
                                        <Icon size={22} className={`text-${stat.color.split('-')[1]}-500`} />
                                    </div>
                                </div>
                                <p className="text-xs text-blue-600 font-medium group-hover:underline flex items-center gap-1">
                                    Manage <ArrowRight size={12} />
                                </p>
                            </Link>
                        );
                    })}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                    <h3 className="text-base font-bold text-gray-800 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        {quickActions.map((action, idx) => {
                            const Icon = action.icon;
                            return (
                                <Link key={idx} href={action.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium transition-all hover:shadow-sm ${action.color}`}>
                                    <Icon size={18} />
                                    {action.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-start gap-3">
                    <div className="text-blue-500 flex-shrink-0 mt-0.5">
                        <TrendingUp size={20} />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-blue-800">Live Database Connected</p>
                        <p className="text-sm text-blue-600 mt-0.5">All edits made here are instantly reflected on your public portfolio. Use the sidebar to navigate and manage each section.</p>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
