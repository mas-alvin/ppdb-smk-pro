<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class BrochureController extends Controller
{
    /**
     * Display the brochure page.
     */
    public function index(): Response
    {
        $brochurePath = Setting::getValue('school_brochure');

        return Inertia::render('Public/Brochure', [
            'brochurePath' => $brochurePath,
            'brochureUrl' => $brochurePath ? Storage::url($brochurePath) : null,
            'brochureExtension' => $brochurePath ? strtolower(pathinfo($brochurePath, PATHINFO_EXTENSION)) : null,
        ]);
    }
}
