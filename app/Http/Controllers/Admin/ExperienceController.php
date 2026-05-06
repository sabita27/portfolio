<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExperienceController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Experience/Index', [
            'experiences' => Experience::latest()->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Experience/Form', ['experience' => null]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'company'          => 'required|string|max:255',
            'role'             => 'required|string|max:255',
            'duration'         => 'required|string|max:100',
            'responsibilities' => 'nullable|array',
        ]);

        Experience::create($data);
        return redirect()->route('admin.experience.index')->with('success', 'Experience created!');
    }

    public function edit(Experience $experience)
    {
        return Inertia::render('Admin/Experience/Form', ['experience' => $experience]);
    }

    public function update(Request $request, Experience $experience)
    {
        $data = $request->validate([
            'company'          => 'required|string|max:255',
            'role'             => 'required|string|max:255',
            'duration'         => 'required|string|max:100',
            'responsibilities' => 'nullable|array',
        ]);

        $experience->update($data);
        return redirect()->route('admin.experience.index')->with('success', 'Experience updated!');
    }

    public function destroy(Experience $experience)
    {
        $experience->delete();
        return redirect()->route('admin.experience.index')->with('success', 'Experience deleted!');
    }
}
