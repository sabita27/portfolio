import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard, Briefcase, BookOpen, Code, Settings, LogOut,
    User, Menu, X, Globe, ChevronDown, Award
} from 'lucide-react';

export default function Authenticated({ header, children }) {
    const user = usePage().props.auth.user;
    const flash = usePage().props.flash || {};
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showFlash, setShowFlash] = useState(true);

    const navLinks = [
        { name: 'Dashboard',   href: route('dashboard'),              icon: LayoutDashboard, match: 'dashboard' },
        { name: 'Projects',    href: route('admin.projects.index'),   icon: Briefcase,       match: 'admin.projects' },
        { name: 'Experience',  href: route('admin.experience.index'), icon: Award,           match: 'admin.experience' },
        { name: 'Education',   href: route('admin.education.index'),  icon: BookOpen,        match: 'admin.education' },
        { name: 'Skills',      href: route('admin.skills.index'),     icon: Code,            match: 'admin.skills' },
        { name: 'Settings',    href: route('admin.settings.index'),   icon: Settings,        match: 'admin.settings' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Mobile backdrop */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-[#111315] text-gray-300 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                {/* Logo */}
                <div className="h-16 flex items-center px-6 border-b border-gray-800 flex-shrink-0">
                    <span className="text-xl font-bold text-white">Portfolio <span className="text-blue-500">Admin</span></span>
                </div>

                {/* Nav */}
                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = route().current(link.match) || route().current(link.match + '.*');
                        return (
                            <Link key={link.name} href={link.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                    : 'hover:bg-gray-800/70 hover:text-white text-gray-400'}`}
                            >
                                <Icon size={18} />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom */}
                <div className="p-4 border-t border-gray-800 flex-shrink-0 space-y-1">
                    <Link href={route('home')} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-400 hover:bg-gray-800 hover:text-white transition-all">
                        <Globe size={18} /> View Live Site
                    </Link>
                    <Link method="post" href={route('logout')} as="button"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all">
                        <LogOut size={18} /> Log Out
                    </Link>
                </div>
            </aside>

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 z-10">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100 transition-colors">
                            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                        {header && <h2 className="font-semibold text-lg text-gray-800">{header}</h2>}
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-full">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-medium text-gray-700">{user.name}</span>
                        </div>
                    </div>
                </header>

                {/* Flash message */}
                {flash.success && showFlash && (
                    <div className="mx-4 sm:mx-6 mt-4 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center justify-between shadow-sm">
                        <span className="text-sm font-medium">✓ {flash.success}</span>
                        <button onClick={() => setShowFlash(false)} className="text-green-600 hover:text-green-800 ml-4"><X size={16} /></button>
                    </div>
                )}

                {/* Content */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    {children}
                </main>

                {/* Footer */}
                <footer className="bg-white border-t border-gray-200 py-3 px-6 text-center text-xs text-gray-400 flex-shrink-0">
                    © {new Date().getFullYear()} Portfolio Admin — Built with Laravel & React
                </footer>
            </div>
        </div>
    );
}
