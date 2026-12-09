<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\PortalUserService;
use Exception;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PortalUserController extends Controller
{
    protected $portalUserService;

    public function __construct(PortalUserService $portalUserService)
    {
        $this->portalUserService = $portalUserService;
    }

    public function index(): Response
    {
        $users = $this->portalUserService->getAllStudents()->map(fn ($user) => [
            'id' => $user->id,
            'name' => $user->name,
            'username' => $user->username,
            'email' => $user->email,
            'status' => $user->status,
            'created_at_formatted' => $user->created_at?->format('d M Y H:i'),
        ]);

        return Inertia::render('Admin/PortalUsers/Index', [
            'users' => $users,
        ]);
    }

    public function destroy(User $portalUser): RedirectResponse
    {
        try {
            $this->portalUserService->deleteUser($portalUser);

            return back()->with('success', 'Akun pengguna berhasil dihapus.');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    public function resetPassword(User $portalUser): RedirectResponse
    {
        try {
            $this->portalUserService->resetPassword($portalUser, 'password123');

            return back()->with('success', 'Password akun siswa "' . $portalUser->name . '" berhasil direset menjadi "password123".');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}
