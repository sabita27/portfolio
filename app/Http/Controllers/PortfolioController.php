<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use App\Models\Setting;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Education;
use App\Models\Skill;

class PortfolioController extends Controller
{
    public function index()
    {
        $settings = Setting::pluck('value', 'key')->toArray();

        $skillsData = Skill::all();
        $skills = [];
        foreach ($skillsData as $skill) {
            $skills[$skill->category] = $skill->items;
        }

        // Build full public URL for profile image
        $profileImage = null;
        if (!empty($settings['profile_image'])) {
            $profileImage = asset('storage/' . $settings['profile_image']);
        }

        $resumeData = [
            'personal' => [
                'name'            => $settings['name']          ?? 'Your Name',
                'headline'        => $settings['headline']       ?? 'Developer | Engineer',
                'phone'           => $settings['phone']          ?? '',
                'email'           => $settings['email']          ?? '',
                'linkedin'        => $settings['linkedin']       ?? '#',
                'github'          => $settings['github']         ?? '#',
                'profile_image'   => $profileImage,
            ],
            'summary'    => $settings['summary']  ?? '',
            'education'  => Education::all()->toArray(),
            'experience' => Experience::all()->toArray(),
            'skills'     => $skills,
            'projects'   => Project::all()->toArray(),
        ];

        return Inertia::render('Portfolio/Index', [
            'resumeData' => $resumeData
        ]);
    }
}
