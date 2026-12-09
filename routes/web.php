<?php

use App\Http\Controllers\Admin\ActivityController;
use App\Http\Controllers\Admin\AnnouncementController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\DocumentController as AdminDocumentController;
use App\Http\Controllers\Admin\JurusanController;
use App\Http\Controllers\Admin\PipelineController;
use App\Http\Controllers\Admin\PortalUserController;
use App\Http\Controllers\Admin\ReportingController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Admin\WaveController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Public\BrochureController;
use App\Http\Controllers\Public\LandingController;
use App\Http\Controllers\RegistrationController;
use App\Http\Controllers\Student\DashboardController as StudentDashboardController;
use App\Http\Controllers\Student\DocumentController as StudentDocumentController;
use App\Http\Controllers\Student\SettingController as StudentSettingController;
use App\Models\Registration;
use App\Models\Stage;
use App\Models\Wave;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public Routes
Route::get('/', [LandingController::class, 'index'])->name('landing');
Route::post('/cek-status', [LandingController::class, 'checkStatus'])->name('landing.check-status');

Route::get('/profile', function () {
    return Inertia::render('Public/Profile');
})->name('public.profile');

Route::get('/kontak', function () {
    return Inertia::render('Public/Contact');
})->name('public.contact');

Route::get('/informasi', function () {
    $waves = Wave::orderBy('start_date')->get()->map(fn ($wave) => [
        'id' => $wave->id,
        'name' => $wave->name,
        'description' => $wave->description,
        'status' => $wave->status,
        'start_date_formatted' => $wave->start_date?->translatedFormat('d F'),
        'end_date_formatted' => $wave->end_date?->translatedFormat('d F Y'),
    ]);

    return Inertia::render('Public/Information', [
        'waves' => $waves,
    ]);
})->name('public.information');

Route::get('/brosur', [BrochureController::class, 'index'])->name('public.brochure');

// Auth Routes
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);
});

Route::post('/logout', [AuthController::class, 'logout'])->name('logout')->middleware('auth');

// Student Routes
Route::middleware(['auth', 'role:student'])->group(function () {
    Route::get('/dashboard', [StudentDashboardController::class, 'index'])->name('student.dashboard');

    Route::prefix('pendaftaran')->name('student.pendaftaran.')->group(function () {
        Route::get('/', [RegistrationController::class, 'create'])->name('wizard');
        Route::post('/store', [RegistrationController::class, 'store'])->name('store');
        Route::get('/download-bukti', [RegistrationController::class, 'downloadProof'])->name('download');
    });

    Route::get('/dokumen', [StudentDocumentController::class, 'index'])->name('student.documents.index');
    Route::post('/dokumen/store', [StudentDocumentController::class, 'store'])->name('student.documents.store');

    Route::get('/status', function () {
        $user = auth()->user();
        $registration = Registration::with('jurusan')->where('user_id', $user->id)->first();
        $progress = $user->calculateProgress();
        $stages = Stage::where('is_active', true)->orderBy('order')->get()->map(fn ($stage) => [
            'id' => $stage->id,
            'key' => $stage->key,
            'label' => $stage->label,
            'description' => $stage->description,
            'start_date_formatted' => $stage->start_date?->format('d M Y'),
            'end_date_formatted' => $stage->end_date?->format('d M Y'),
        ]);

        return Inertia::render('Student/Status', [
            'registration' => $registration ? [
                'id' => $registration->id,
                'reg_code' => '#REG-' . date('Y') . '-' . str_pad((string) $registration->id, 6, '0', STR_PAD_LEFT),
                'status' => $registration->status,
                'jurusan_name' => $registration->jurusan?->nama_jurusan ?? '-',
                'updated_at_formatted' => $registration->updated_at?->format('d F Y, H:i') . ' WIB',
            ] : null,
            'progress' => $progress,
            'stages' => $stages,
        ]);
    })->name('student.status');

    Route::get('/settings', [StudentSettingController::class, 'index'])->name('student.settings');
    Route::post('/settings/password', [StudentSettingController::class, 'updatePassword'])->name('student.settings.update-password');
});

// Admin Routes
Route::prefix('admin')->name('admin.')->middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
    Route::get('/dashboard/stats', [AdminDashboardController::class, 'stats'])->name('dashboard.stats');

    // Registrations
    Route::get('/registrations/export-pdf', [RegistrationController::class, 'exportPdf'])->name('registrations.export-pdf');
    Route::get('/registrations', [RegistrationController::class, 'index'])->name('registrations.index');
    Route::get('/registrations/{id}', [RegistrationController::class, 'show'])->name('registrations.show');

    Route::patch('/registrations/{id}/status', [RegistrationController::class, 'updateStatus'])->name('registrations.update-status');
    Route::post('/registrations/{id}/promote', [RegistrationController::class, 'manualPromote'])->name('registrations.promote');

    // Documents Verification
    Route::patch('/documents/{id}/status', [RegistrationController::class, 'updateDocumentStatus'])->name('documents.update-status');
    Route::get('/documents', [AdminDocumentController::class, 'index'])->name('documents.index');

    // Jurusans
    Route::resource('jurusan', JurusanController::class);

    // Wave / Schedule
    Route::resource('schedule', WaveController::class);
    Route::resource('portal-users', PortalUserController::class);
    Route::post('/portal-users/{portal_user}/reset-password', [PortalUserController::class, 'resetPassword'])->name('portal-users.reset-password');
    Route::resource('content', AnnouncementController::class);
    Route::patch('/content/{content}/toggle', [AnnouncementController::class, 'toggleStatus'])->name('content.toggle');

    // Pipeline, Reporting & Activity
    Route::get('/pipeline', [PipelineController::class, 'index'])->name('pipeline.index');
    Route::post('/pipeline', [PipelineController::class, 'store'])->name('pipeline.store');
    Route::put('/pipeline/{stage}', [PipelineController::class, 'update'])->name('pipeline.update');
    Route::patch('/pipeline/{stage}/toggle', [PipelineController::class, 'toggleStatus'])->name('pipeline.toggle');

    Route::get('/reporting', [ReportingController::class, 'index'])->name('reporting.index');
    Route::get('/reporting/data', [ReportingController::class, 'data'])->name('reporting.data');
    Route::get('/activity', [ActivityController::class, 'index'])->name('activity.index');

    // Settings
    Route::get('/settings', [AdminSettingController::class, 'index'])->name('settings.index');
    Route::post('/settings/update', [AdminSettingController::class, 'update'])->name('settings.update');
    Route::post('/settings/brochure', [AdminSettingController::class, 'uploadBrochure'])->name('settings.brochure');
    Route::delete('/settings/brochure', [AdminSettingController::class, 'deleteBrochure'])->name('settings.brochure.delete');
});
