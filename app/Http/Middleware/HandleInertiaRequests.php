<?php

namespace App\Http\Middleware;

use App\Models\Registration;
use App\Models\Setting;
use App\Support\AdminNav;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        $flashSuccess = $request->session()->get('success');
        $flashError = $request->session()->get('error');
        $flashWarning = $request->session()->get('warning');
        $flashInfo = $request->session()->get('info');

        $hasFlash = $flashSuccess || $flashError || $flashWarning || $flashInfo;

        $appSettings = [
            'school_name' => "SMK AL-MUJTAMA'",
            'academic_year' => now()->year . '/' . (now()->year + 1),
            'school_address' => 'Jl. Raya Pegantenan No.KM. 09, Tengracak, Plakpak, Kec. Pegantenan, Kabupaten Pamekasan, Jawa Timur 69361',
            'school_brochure' => null,
            'max_upload_size' => 2048,
            'timezone' => 'WIB',
        ];

        $adminNotifications = null;
        $adminNavigation = [];

        try {
            $appSettings = [
                'school_name' => Setting::getValue('school_name', "SMK AL-MUJTAMA'"),
                'academic_year' => Setting::getValue('academic_year', now()->year . '/' . (now()->year + 1)),
                'school_address' => Setting::getValue('school_address', $appSettings['school_address']),
                'school_brochure' => Setting::getValue('school_brochure'),
                'max_upload_size' => (int) Setting::getValue('max_upload_size', 2048),
                'timezone' => Setting::getValue('timezone', 'WIB'),
            ];

            if ($user && $user->role === 'admin') {
                $pendingCount = Registration::where('status', 'pending')->count();
                $latestPending = Registration::where('status', 'pending')
                    ->latest()
                    ->take(5)
                    ->get()
                    ->map(fn ($reg) => [
                        'id' => $reg->id,
                        'nama_lengkap' => $reg->nama_lengkap,
                        'created_at_human' => $reg->created_at?->diffForHumans(),
                        'url' => route('admin.registrations.show', $reg->id),
                    ])
                    ->values()
                    ->all();

                $adminNotifications = [
                    'pending_count' => $pendingCount,
                    'items' => $latestPending,
                ];

                $adminNavigation = collect(config('ppdb_admin.navigation', []))
                    ->map(function ($group) {
                        $items = collect($group['items'] ?? [])->map(function ($item) {
                            $routeName = $item['route'] ?? '';
                            $url = AdminNav::routeUrl($routeName);

                            return [
                                'id' => $item['id'] ?? '',
                                'route' => $routeName,
                                'url' => $url,
                                'icon' => $item['icon'] ?? 'layout-dashboard',
                                'label' => $item['label'] ?? ($item['id'] ?? ''),
                                'active' => AdminNav::routeIsActive($routeName),
                                'disabled' => $url === '#',
                            ];
                        })->values()->all();

                        return [
                            'id' => $group['id'] ?? '',
                            'section_label' => $group['section_label'] ?? ($group['id'] ?? ''),
                            'items' => $items,
                        ];
                    })
                    ->values()
                    ->all();
            }
        } catch (\Throwable $e) {
            // Ignore DB errors when tables are not yet migrated
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'username' => $user->username,
                    'email' => $user->email,
                    'role' => $user->role,
                    'status' => $user->status,
                ] : null,
            ],
            'flash' => [
                'success' => $flashSuccess,
                'error' => $flashError,
                'warning' => $flashWarning,
                'info' => $flashInfo,
                'active_tab' => $request->session()->get('active_tab'),
                'id' => $hasFlash ? uniqid('', true) : null,
            ],
            'appSettings' => $appSettings,
            'adminNotifications' => $adminNotifications,
            'adminNavigation' => $adminNavigation,
            'currentYear' => now()->year,
        ];
    }
}
