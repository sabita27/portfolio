<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Setting;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Education;
use App\Models\Skill;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Settings
        Setting::create(['key' => 'name', 'value' => 'Sabita Sau']);
        Setting::create(['key' => 'phone', 'value' => '9002950224']);
        Setting::create(['key' => 'email', 'value' => 'sausabita62@gmail.com']);
        Setting::create(['key' => 'linkedin', 'value' => 'https://www.linkedin.com/in/sabita-sau']);
        Setting::create(['key' => 'github', 'value' => 'https://github.com/sabita27']);
        Setting::create(['key' => 'summary', 'value' => 'Laravel Developer with experience in building scalable web applications and CRM systems. Proficient in Laravel, Spatie (Roles & Permissions), REST API development, AJAX, Fetch API, and jQuery. Strong focus on clean architecture, performance optimization, and secure backend development.']);

        // 2. Experience
        Experience::create([
            'company' => 'Sridipta Research & Development Consultancy Pvt. Ltd',
            'role' => 'Laravel Developer (Incoming)',
            'duration' => 'January 2026 – Present',
            'responsibilities' => [
                "Selected to join as a Laravel Developer contributing to backend development and API-based systems.",
                "Working on bug fixing, performance optimization, and enhancement of existing applications.",
                "Handling REST API development, third-party API integration, and backend logic implementation.",
                "Collaborating with development teams to improve system architecture, validation, and error handling.",
                "Using API testing tools like Postman and following documentation practices."
            ]
        ]);

        // 3. Education
        Education::create([
            'institution' => 'Siksha ’O’ Anusandhan University (ITER)',
            'degree' => 'Master of Computer Application (MCA)',
            'location' => 'Bhubaneswar, Odisha',
            'duration' => 'Sep 2023 – Jun 2025',
            'cgpa' => '9.29'
        ]);
        Education::create([
            'institution' => 'Maharaja Purna Chandra Autonomous College',
            'degree' => 'Bachelor of Computer Application (BCA)',
            'location' => 'Baripada, Odisha',
            'duration' => 'Sep 2020 – Jul 2023',
            'cgpa' => '9.07'
        ]);
        Education::create([
            'institution' => 'Aguibani High School (H.S.)',
            'degree' => 'WBCHSE – Class XII',
            'location' => 'West Bengal',
            'duration' => 'Jun 2018 – Jul 2020',
            'percentage' => '86%'
        ]);

        // 4. Skills
        Skill::create([
            'category' => 'Programming Languages',
            'items' => ['PHP', 'Python', 'C', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Java']
        ]);
        Skill::create([
            'category' => 'Frameworks & Libraries',
            'items' => ['Laravel', 'Bootstrap', 'jQuery', 'AJAX', 'React', 'Inertia.js']
        ]);
        Skill::create([
            'category' => 'API Development',
            'items' => ['REST API Development', 'Postman']
        ]);
        Skill::create([
            'category' => 'Database',
            'items' => ['MySQL', 'DBMS']
        ]);
        Skill::create([
            'category' => 'Tools & Technologies',
            'items' => ['VS Code', 'Git/GitHub', 'Jupyter Notebook', 'Power BI']
        ]);

        // 5. Projects
        Project::create([
            'name' => 'Ticket Management System – TMS PRO',
            'duration' => '2026',
            'tech_stack' => 'Laravel, PHP, MySQL, Bootstrap, AJAX, jQuery, Spatie Permission, HTML, CSS, JavaScript',
            'link' => 'https://github.com/sabita27/TMS.git',
            'highlights' => [
                "Developed a complete web-based Ticket Management System (TMS PRO) to streamline business operations and customer support workflows.",
                "Implemented modules for: User Management, Client Management, Product & Service Management, Project Tracking, Ticket Management, Role & Permission Management.",
                "Built role-based access control using Spatie Laravel Permissions.",
                "Developed real-time ticket communication system between Admin, Manager, Staff, and Users.",
                "Added ticket priority, status tracking, assignment system, and support messaging hub."
            ]
        ]);
        Project::create([
            'name' => 'Machine Learning Project – Personalized Medical Recommendation System',
            'duration' => 'June 2025',
            'tech_stack' => 'Python, Flask, Machine Learning, SVC, Random Forest, GaussianNB',
            'link' => 'https://github.com/sabita27/personalized-medical-recommendation-system.git',
            'highlights' => [
                "Developed a Flask-based medical recommendation system where users input symptoms to receive disease predictions.",
                "Implemented Machine Learning models including: SVC, Random Forest, GaussianNB.",
                "Added medicine suggestions, user-friendly web interface, and security features.",
                "Designed the system architecture for scalability and future enhancements."
            ]
        ]);
        Project::create([
            'name' => 'Full Stack Project – Agrotech',
            'duration' => 'August 2024',
            'tech_stack' => 'Full Stack Web Development, HTML, CSS, JavaScript, Database Management',
            'link' => 'https://github.com/sabita27/AgroTech.git',
            'highlights' => [
                "Developed an agriculture support platform providing soil testing access and crop-based pH and fertilizer recommendations.",
                "Integrated weather-based farming guidance and farming equipment suggestions.",
                "Added reminder systems, e-commerce functionality for farming products, and personalized user profiles."
            ]
        ]);
    }
}
