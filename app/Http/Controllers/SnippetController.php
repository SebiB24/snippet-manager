<?php

namespace App\Http\Controllers;

use App\Models\Snippet;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SnippetController extends Controller
{
    public function index()
    {
        $snippets = Snippet::where('user_id', auth()->id())->latest()->get();

        return Inertia::render('Snippets/Index', [
            'snippets' => $snippets
        ]);
    }

    public function store(Request $request)
    {
        // validation
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'language' => 'required|string',
            'code_block' => 'required|string',
        ]);

        // save in db
        $request->user()->snippets()->create($validated);

        // redirect
        return redirect()->route('snippets.index');
    }
}
