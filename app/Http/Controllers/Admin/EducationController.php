<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Education;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EducationController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Education/Index', [
            'educations' => Education::latest()->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Education/Form', ['education' => null]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'institution' => 'required|string|max:255',
            'degree'      => 'required|string|max:255',
            'location'    => 'required|string|max:255',
            'duration'    => 'required|string|max:100',
            'cgpa'        => 'nullable|string|max:10',
            'percentage'  => 'nullable|string|max:10',
        ]);

        Education::create($data);
        return redirect()->route('admin.education.index')->with('success', 'Education created!');
    }

    public function edit(Education $education)
    {
        return Inertia::render('Admin/Education/Form', ['education' => $education]);
    }

    public function update(Request $request, Education $education)
    {
        $data = $request->validate([
            'institution' => 'required|string|max:255',
            'degree'      => 'required|string|max:255',
            'location'    => 'required|string|max:255',
            'duration'    => 'required|string|max:100',
            'cgpa'        => 'nullable|string|max:10',
            'percentage'  => 'nullable|string|max:10',
        ]);

        $education->update($data);
        return redirect()->route('admin.education.index')->with('success', 'Education updated!');
    }

    public function destroy(Education $education)
    {
        $education->delete();
        return redirect()->route('admin.education.index')->with('success', 'Education deleted!');
    }
}
