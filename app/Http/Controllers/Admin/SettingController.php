<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    /**
     * Display configuration system panel.
     */
    public function index(): Response
    {
        $brochurePath = Setting::getValue('school_brochure');

        return Inertia::render('Admin/Settings/Index', [
            'settings' => [
                'school_name' => Setting::getValue('school_name', "SMK AL-MUJTAMA'"),
                'academic_year' => Setting::getValue('academic_year', '2026/2027'),
                'max_upload_size' => (int) (Setting::getValue('max_upload_size', 2048) / 1024),
                'timezone' => Setting::getValue('timezone', 'WIB'),
                'school_address' => Setting::getValue('school_address', 'Jl. Raya Pegantenan No.KM. 09, Tengracak, Plakpak, Kec. Pegantenan, Kabupaten Pamekasan, Jawa Timur 69361'),
                'school_brochure' => $brochurePath,
                'brochure_url' => $brochurePath ? Storage::url($brochurePath) : null,
            ],
        ]);
    }

    /**
     * Update general settings.
     */
    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'school_name' => 'required|string|max:255',
            'timezone' => 'required|string|in:WIB,WITA,WIT',
            'max_upload_size' => 'required|integer|min:1',
            'academic_year' => 'required|string|max:50',
            'school_address' => 'required|string|max:500',
            'phone_number' => 'required|string|max:50',
            'whatsapp_number' => 'nullable|string|max:50',
        ]);

        try {
            Setting::updateOrCreate(
                ['key' => 'school_name'],
                ['value' => $request->school_name, 'type' => 'string']
            );

            Setting::updateOrCreate(
                ['key' => 'timezone'],
                ['value' => $request->timezone, 'type' => 'string']
            );

            Setting::updateOrCreate(
                ['key' => 'max_upload_size'],
                ['value' => $request->max_upload_size * 1024, 'type' => 'integer']
            );

            Setting::updateOrCreate(
                ['key' => 'academic_year'],
                ['value' => $request->academic_year, 'type' => 'string']
            );

            Setting::updateOrCreate(
                ['key' => 'school_address'],
                ['value' => $request->school_address, 'type' => 'string']
            );

            Setting::updateOrCreate(
                ['key' => 'phone_number'],
                ['value' => $request->phone_number, 'type' => 'string']
            );

            Setting::updateOrCreate(
                ['key' => 'whatsapp_number'],
                ['value' => $request->whatsapp_number, 'type' => 'string']
            );

            return back()->with('success', 'Konfigurasi umum berhasil disimpan!');
        } catch (Exception $e) {
            return back()->with('error', 'Gagal menyimpan konfigurasi: '.$e->getMessage());
        }
    }

    /**
     * Upload the school brochure.
     */
    public function uploadBrochure(Request $request): RedirectResponse
    {
        $request->validate([
            'brochure' => 'required|file|mimes:pdf,jpg,jpeg,png|max:5120',
        ]);

        try {
            if ($request->hasFile('brochure')) {
                $file = $request->file('brochure');

                $oldPath = Setting::getValue('school_brochure');
                if ($oldPath && Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }

                $filename = 'brosur_ppdb_' . time() . '.' . $file->getClientOriginalExtension();
                $path = $file->storeAs('brochures', $filename, 'public');

                if (! $path) {
                    throw new Exception('Gagal menulis file brosur ke disk.');
                }

                Setting::updateOrCreate(
                    ['key' => 'school_brochure'],
                    [
                        'value' => $path,
                        'description' => 'File brosur pendaftaran PPDB resmi',
                        'type' => 'string',
                    ]
                );

                return back()->with('success', 'Brosur pendaftaran berhasil diunggah!');
            }

            return back()->with('error', 'Tidak ada file brosur yang diunggah.');
        } catch (Exception $e) {
            return back()->with('error', 'Gagal mengunggah brosur: '.$e->getMessage());
        }
    }

    /**
     * Delete the school brochure.
     */
    public function deleteBrochure(): RedirectResponse
    {
        try {
            $path = Setting::getValue('school_brochure');
            if ($path && Storage::disk('public')->exists($path)) {
                Storage::disk('public')->delete($path);
            }

            Setting::where('key', 'school_brochure')->delete();

            return back()->with('success', 'Brosur pendaftaran berhasil dihapus!');
        } catch (Exception $e) {
            return back()->with('error', 'Gagal menghapus brosur: '.$e->getMessage());
        }
    }
}
