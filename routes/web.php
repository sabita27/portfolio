<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Admin;

Route::get('/', [\App\Http\Controllers\PortfolioController::class, 'index'])->name('home');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard', [
        'stats' => [
            'projects'   => \App\Models\Project::count(),
            'experience' => \App\Models\Experience::count(),
            'education'  => \App\Models\Education::count(),
            'skills'     => \App\Models\Skill::count(),
        ]
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('projects',   Admin\ProjectController::class);
    Route::resource('experience', Admin\ExperienceController::class);
    Route::resource('education',  Admin\EducationController::class);
    Route::resource('skills',     Admin\SkillController::class);
    Route::get('settings',        [Admin\SettingController::class, 'index'])->name('settings.index');
    Route::post('settings',       [Admin\SettingController::class, 'update'])->name('settings.update');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
