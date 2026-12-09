<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Jurusan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class JurusanController extends Controller
{
    public function index(): Response
    {
        $jurusans = Jurusan::orderBy('id')->get()->map(fn ($j) => [
            'id' => $j->id,
            'nama_jurusan' => $j->nama_jurusan,
            'kode_jurusan' => $j->kode_jurusan,
            'deskripsi' => $j->deskripsi,
            'is_active' => (bool) $j->is_active,
        ]);

        return Inertia::render('Admin/Jurusan/Index', [
            'jurusans' => $jurusans,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Jurusan/Form', [
            'jurusan' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'nama_jurusan' => 'required|string|max:255',
            'kode_jurusan' => 'required|string|max:10|unique:jurusans',
            'deskripsi' => 'nullable|string',
            'is_active' => 'required|boolean',
        ]);

        Jurusan::create($request->only(['nama_jurusan', 'kode_jurusan', 'deskripsi', 'is_active']));

        return redirect()->route('admin.jurusan.index')->with('success', 'Jurusan berhasil ditambahkan.');
    }

    public function edit(Jurusan $jurusan): Response
    {
        return Inertia::render('Admin/Jurusan/Form', [
            'jurusan' => [
                'id' => $jurusan->id,
                'nama_jurusan' => $jurusan->nama_jurusan,
                'kode_jurusan' => $jurusan->kode_jurusan,
                'deskripsi' => $jurusan->deskripsi,
                'is_active' => (bool) $jurusan->is_active,
            ],
        ]);
    }

    public function update(Request $request, Jurusan $jurusan): RedirectResponse
    {
        $request->validate([
            'nama_jurusan' => 'required|string|max:255',
            'kode_jurusan' => 'required|string|max:10|unique:jurusans,kode_jurusan,' . $jurusan->id,
            'deskripsi' => 'nullable|string',
            'is_active' => 'required|boolean',
        ]);

        $jurusan->update($request->only(['nama_jurusan', 'kode_jurusan', 'deskripsi', 'is_active']));

        return redirect()->route('admin.jurusan.index')->with('success', 'Jurusan berhasil diperbarui.');
    }

    public function destroy(Jurusan $jurusan): RedirectResponse
    {
        $jurusan->delete();

        return redirect()->route('admin.jurusan.index')->with('success', 'Jurusan berhasil dihapus.');
    }
}
