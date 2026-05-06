import React, { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import { Mail, Phone, MapPin, ExternalLink, Award, Book, Briefcase, Code, User, ArrowRight, Menu, X } from 'lucide-react';

const ParticleNetwork = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const particles = [];
        const properties = {
            particleColor: 'rgba(59, 130, 246, 0.6)', 
            lineColor: 'rgba(59, 130, 246, 0.2)',
            particleAmount: Math.floor((width * height) / 12000),
            defaultRadius: 1.5,
            variantRadius: 2,
            defaultSpeed: 0.3,
            variantSpeed: 0.3,
            linkRadius: 130,
        };

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.speed = properties.defaultSpeed + Math.random() * properties.variantSpeed;
                this.directionAngle = Math.floor(Math.random() * 360);
                this.color = properties.particleColor;
                this.radius = properties.defaultRadius + Math.random() * properties.variantRadius;
                this.vector = {
                    x: Math.cos(this.directionAngle) * this.speed,
                    y: Math.sin(this.directionAngle) * this.speed
                };
            }
            update() {
                this.border();
                this.x += this.vector.x;
                this.y += this.vector.y;
            }
            border() {
                if (this.x >= width || this.x <= 0) this.vector.x *= -1;
                if (this.y >= height || this.y <= 0) this.vector.y *= -1;
                if (this.x > width) this.x = width;
                if (this.y > height) this.y = height;
                if (this.x < 0) this.x = 0;
                if (this.y < 0) this.y = 0;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        const setup = () => {
            particles.length = 0;
            properties.particleAmount = Math.floor((width * height) / 12000);
            for (let i = 0; i < properties.particleAmount; i++) {
                particles.push(new Particle());
            }
        };

        const drawLines = () => {
            let x1, y1, x2, y2, length, opacity;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    x1 = particles[i].x;
                    y1 = particles[i].y;
                    x2 = particles[j].x;
                    y2 = particles[j].y;
                    length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
                    if (length < properties.linkRadius) {
                        opacity = 1 - length / properties.linkRadius;
                        ctx.lineWidth = 1;
                        ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.35})`;
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(x2, y2);
                        ctx.closePath();
                        ctx.stroke();
                    }
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            drawLines();
            animationFrameId = requestAnimationFrame(animate);
        };

        setup();
        animate();

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            setup();
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-60" style={{ width: '100%', height: '100%' }} />;
};

class ErrorBoundary extends React.Component {
    constructor(props) { super(props); this.state = { hasError: false, error: null }; }
    static getDerivedStateFromError(error) { return { hasError: true, error }; }
    render() {
        if (this.state.hasError) return (
            <div className="p-8 text-red-400 bg-gray-900 min-h-screen flex items-center justify-center">
                <div className="bg-gray-800 p-6 rounded-lg"><h1 className="text-2xl font-bold mb-2 text-white">Error</h1>
                <pre className="whitespace-pre-wrap text-sm">{this.state.error?.toString()}</pre></div>
            </div>
        );
        return this.props.children;
    }
}

const GithubIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);
const LinkedinIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

function SectionHeading({ icon: Icon, label, title }) {
    return (
        <div className="flex flex-col items-center mb-10 md:mb-14 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-3 md:mb-4">
                <Icon size={15} /> {label}
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-tight">{title}</h2>
        </div>
    );
}

function PortfolioContent({ resumeData }) {
    const { personal, summary, experience, skills, education, projects } = resumeData;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];

    return (
        <div className="min-h-screen bg-[#0d0f11] text-gray-300 font-sans overflow-x-hidden relative">
            <Head title={`${personal.name} – Portfolio`} />

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 bg-[#0d0f11]/90 backdrop-blur-md border-b border-gray-800/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <span className="text-xl font-heading font-bold text-white tracking-tight">{personal.name.split(' ')[0]}<span className="text-blue-500">.</span></span>
                    
                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navItems.map(item => (
                            <a key={item} href={`#${item}`} className="text-sm font-medium text-gray-400 hover:text-white capitalize transition-colors tracking-wide">{item}</a>
                        ))}
                    </div>
                    <div className="hidden lg:block">
                        <a href="#contact" className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-md transition-colors font-medium shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]">Hire Me</a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="lg:hidden text-gray-300 hover:text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Dropdown */}
                {mobileMenuOpen && (
                    <div className="lg:hidden absolute top-16 left-0 w-full bg-[#111315] border-b border-gray-800 shadow-2xl py-4 flex flex-col items-center space-y-4 animate-in slide-in-from-top-2">
                        {navItems.map(item => (
                            <a key={item} href={`#${item}`} onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-gray-300 hover:text-blue-400 capitalize w-full text-center py-2">{item}</a>
                        ))}
                        <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="w-[90%] text-center text-sm bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-md font-medium mt-2">Hire Me</a>
                    </div>
                )}
            </nav>

            {/* ——— HERO ——— */}
            <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-16 lg:pt-16 lg:pb-0">
                <ParticleNetwork />
                {/* Glows */}
                <div className="absolute top-1/3 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-blue-600/10 rounded-full blur-[100px] md:blur-[130px] pointer-events-none" />
                <div className="absolute bottom-1/4 left-1/4 w-48 h-48 md:w-64 md:h-64 bg-cyan-600/8 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
                    {/* Left content */}
                    <div className="text-center lg:text-left w-full mt-8 lg:mt-0">
                        <div className="inline-block px-4 py-1.5 rounded-full border border-gray-700 bg-gray-800/50 text-gray-300 text-xs sm:text-sm font-medium mb-6 sm:mb-8 whitespace-normal max-w-full text-center">
                            {personal.headline}
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white tracking-tight mb-2 leading-tight">Hi, I'm</h1>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 tracking-tight mb-6 lg:mb-8 leading-tight break-words pb-2 drop-shadow-sm">{personal.name}</h1>
                        <p className="text-base md:text-lg text-gray-400 mb-8 lg:mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed px-4 lg:px-0">
                            {summary}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 lg:mb-12">
                            <a href="#projects" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-md font-medium transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                                View Projects <ArrowRight size={18} />
                            </a>
                            <a href="#contact" className="w-full sm:w-auto bg-transparent hover:bg-gray-800 text-gray-300 border border-gray-600 px-6 py-3.5 rounded-md font-medium transition-colors text-center">
                                Contact Me
                            </a>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start gap-4">
                            <a href={personal.github} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-gray-800/80 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 transition-all shadow-md">
                                <GithubIcon />
                            </a>
                            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-gray-800/80 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 transition-all shadow-md">
                                <LinkedinIcon />
                            </a>
                            <a href={`mailto:${personal.email}`} className="w-12 h-12 rounded-full bg-gray-800/80 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 transition-all shadow-md">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Right – Profile Ring */}
                    <div className="flex justify-center relative w-full lg:h-full lg:min-h-[500px] items-center pt-10 lg:pt-0">
                        <div className="hidden md:block absolute top-10 left-10 lg:top-8 lg:left-8 text-gray-700 font-mono text-lg opacity-60">&lt; /&gt;</div>
                        <div className="hidden md:block absolute bottom-10 right-10 lg:bottom-16 lg:right-8 text-gray-700 font-mono text-lg opacity-60">&#123; &#125;</div>
                        
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 group">
                            {/* Decorative Glow & Layers */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-cyan-500/20 rounded-[3rem] rotate-6 scale-105 blur-md group-hover:rotate-12 transition-transform duration-1000"></div>
                            <div className="absolute inset-0 border border-blue-500/10 rounded-[3rem] -rotate-3 scale-105 group-hover:-rotate-6 transition-transform duration-1000"></div>
                            
                            {/* Main Image Container */}
                            <div className="relative w-full h-full rounded-[3rem] bg-gradient-to-tr from-gray-800 to-gray-900 border-4 border-[#0d0f11] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden z-10 transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(37,99,235,0.25)]">
                                {personal.profile_image ? (
                                    <img
                                        src={personal.profile_image}
                                        alt={personal.name}
                                        className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-1000"
                                    />
                                ) : (
                                    <User size={110} className="text-blue-500/20" />
                                )}
                            </div>


                        </div>
                    </div>
                </div>


            </section>

            {/* ——— ABOUT ——— */}
            <section id="about" className="py-16 md:py-24 bg-[#111315] border-t border-gray-800/60">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <SectionHeading icon={User} label="About Me" title="Professional Summary" />
                    <p className="text-base md:text-lg text-gray-400 leading-relaxed">{summary}</p>
                </div>
            </section>

            {/* ——— SKILLS ——— */}
            <section id="skills" className="py-16 md:py-24 bg-[#0d0f11] border-t border-gray-800/60">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading icon={Code} label="Expertise" title="Technical Arsenal" />
                    {skills && Object.keys(skills).length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                            {Object.entries(skills).map(([category, items], idx) => (
                                <div key={idx} className="bg-gray-800/30 border border-gray-800 hover:border-blue-500/30 rounded-2xl p-5 md:p-6 transition-colors">
                                    <h3 className="text-base font-heading font-semibold text-gray-200 mb-4">{category}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {items.map((skill, i) => (
                                            <span key={i} className="bg-gray-900 border border-gray-700 text-gray-400 hover:text-blue-400 hover:border-blue-500/40 text-xs px-3 py-1.5 rounded-md transition-colors cursor-default">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-center text-gray-600">No skills added yet.</p>}
                </div>
            </section>

            {/* ——— EXPERIENCE ——— */}
            <section id="experience" className="py-16 md:py-24 bg-[#111315] border-t border-gray-800/60">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading icon={Award} label="Career" title="Work Experience" />
                    {experience && experience.length > 0 ? (
                        <div className="space-y-8">
                            {experience.map((exp, idx) => (
                                <div key={idx} className="relative pl-6 md:pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-gradient-to-b before:from-blue-500 before:to-transparent">
                                    <div className="absolute -left-[5px] top-1.5 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.7)]"></div>
                                    <div className="bg-gray-800/30 border border-gray-800 hover:border-blue-500/20 rounded-2xl p-5 md:p-6 transition-colors">
                                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-2 sm:gap-4">
                                            <div>
                                                <h3 className="text-lg md:text-xl font-heading font-bold text-white leading-tight">{exp.role}</h3>
                                                <p className="text-blue-400 font-medium mt-1">{exp.company}</p>
                                            </div>
                                            <span className="inline-block text-xs text-gray-500 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-700 sm:flex-shrink-0 mt-1 sm:mt-0 self-start">{exp.duration}</span>
                                        </div>
                                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                                            <ul className="space-y-2.5 mt-5">
                                                {exp.responsibilities.map((r, i) => (
                                                    <li key={i} className="text-gray-400 text-sm flex gap-3 leading-relaxed">
                                                        <span className="text-blue-500 flex-shrink-0 mt-1">▹</span><span>{r}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-center text-gray-600">No experience added yet.</p>}
                </div>
            </section>

            {/* ——— PROJECTS ——— */}
            <section id="projects" className="py-16 md:py-24 bg-[#0d0f11] border-t border-gray-800/60">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading icon={Briefcase} label="Portfolio" title="Featured Projects" />
                    {projects && projects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                            {projects.map((project, idx) => (
                                <div key={idx} className="group bg-gray-800/30 border border-gray-800 hover:border-blue-500/40 rounded-2xl overflow-hidden transition-all flex flex-col h-full hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(37,99,235,0.1)]">
                                    {project.image && (
                                        <div className="w-full h-48 sm:h-56 overflow-hidden border-b border-gray-800 bg-gray-900">
                                            <img src={`/storage/${project.image}`} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                        </div>
                                    )}
                                    <div className="p-6 md:p-8 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-lg md:text-xl font-heading font-bold text-white group-hover:text-blue-400 transition-colors leading-snug pr-4">{project.name}</h3>
                                            {project.link && (
                                                <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white flex-shrink-0 transition-colors p-1 bg-gray-800 rounded hover:bg-blue-600">
                                                    <ExternalLink size={16} />
                                                </a>
                                            )}
                                        </div>
                                        <p className="text-xs font-mono text-blue-400 mb-5 pb-4 border-b border-gray-800 leading-relaxed">{project.tech_stack}</p>
                                        <ul className="space-y-3 flex-grow mb-6">
                                            {project.highlights && project.highlights.map((h, i) => (
                                                <li key={i} className="text-gray-400 text-sm flex gap-3 leading-relaxed">
                                                    <span className="text-blue-500 flex-shrink-0 mt-1">▹</span><span>{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="mt-auto pt-4 flex items-center justify-between">
                                            <span className="text-xs font-medium text-gray-500 bg-gray-900 px-3 py-1.5 rounded-md border border-gray-800">{project.duration}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-center text-gray-600">No projects added yet.</p>}
                </div>
            </section>

            {/* ——— EDUCATION ——— */}
            <section id="education" className="py-16 md:py-24 bg-[#111315] border-t border-gray-800/60">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading icon={Book} label="Academic" title="Education" />
                    {education && education.length > 0 ? (
                        <div className="space-y-4 md:space-y-5">
                            {education.map((edu, idx) => (
                                <div key={idx} className="bg-gray-800/30 border border-gray-800 hover:border-blue-500/20 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-start md:items-center justify-between gap-4 md:gap-5 transition-colors">
                                    <div className="flex-1">
                                        <h3 className="text-lg md:text-xl font-heading font-bold text-white leading-tight">{edu.degree}</h3>
                                        <p className="text-blue-400 font-medium mt-1.5 text-sm md:text-base">{edu.institution}</p>
                                        <p className="text-xs text-gray-500 mt-2 flex items-center gap-1.5"><MapPin size={12} className="text-gray-600" />{edu.location}</p>
                                    </div>
                                    <div className="sm:text-right flex-shrink-0 mt-2 sm:mt-0 flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto">
                                        <span className="bg-gray-900 border border-gray-700 text-gray-300 px-3 py-1.5 rounded-full text-xs font-medium">{edu.duration}</span>
                                        {(edu.cgpa || edu.percentage) && (
                                            <p className="text-blue-300 font-semibold text-sm sm:mt-3 bg-blue-500/10 px-3 py-1 rounded-md border border-blue-500/20">
                                                Score: {edu.cgpa || edu.percentage}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-center text-gray-600">No education records added yet.</p>}
                </div>
            </section>

            {/* ——— CONTACT / FOOTER ——— */}
            <footer id="contact" className="bg-[#0d0f11] border-t border-gray-800/60 py-16 md:py-24 relative overflow-hidden">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full md:w-1/2 h-32 bg-blue-600/10 blur-[100px] pointer-events-none"></div>
                <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4 tracking-tight">Let's Work Together</h2>
                    <p className="text-gray-400 mb-8 md:mb-10 text-sm md:text-base">Currently available for new opportunities. Drop me a message!</p>
                    <a href={`mailto:${personal.email}`} className="inline-block border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white px-6 md:px-8 py-3.5 rounded-md font-mono text-sm transition-all mb-10 md:mb-14 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                        {personal.email}
                    </a>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-10">
                        <div className="flex items-center gap-2 text-gray-400 text-sm bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800"><Phone size={16} className="text-blue-500" />+91-{personal.phone}</div>
                        <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gray-700"></div>
                        <a href={`mailto:${personal.email}`} className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800"><Mail size={16} className="text-blue-500" />{personal.email}</a>
                    </div>
                    
                    <div className="flex items-center justify-center gap-5 mb-10">
                        <a href={personal.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all"><GithubIcon /></a>
                        <a href={personal.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all"><LinkedinIcon /></a>
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm font-mono">Designed & Built by {personal.name}</p>
                </div>
            </footer>
        </div>
    );
}

export default function Index(props) {
    return <ErrorBoundary><PortfolioContent {...props} /></ErrorBoundary>;
}
