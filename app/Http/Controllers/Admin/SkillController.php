<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SkillController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Skills/Index', [
            'skills' => Skill::latest()->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Skills/Form', ['skill' => null]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'category' => 'required|string|max:255',
            'items'    => 'required|array|min:1',
        ]);

        Skill::create($data);
        return redirect()->route('admin.skills.index')->with('success', 'Skill category created!');
    }

    public function edit(Skill $skill)
    {
        return Inertia::render('Admin/Skills/Form', ['skill' => $skill]);
    }

    public function update(Request $request, Skill $skill)
    {
        $data = $request->validate([
            'category' => 'required|string|max:255',
            'items'    => 'required|array|min:1',
        ]);

        $skill->update($data);
        return redirect()->route('admin.skills.index')->with('success', 'Skill category updated!');
    }

    public function destroy(Skill $skill)
    {
        $skill->delete();
        return redirect()->route('admin.skills.index')->with('success', 'Skill category deleted!');
    }
}
