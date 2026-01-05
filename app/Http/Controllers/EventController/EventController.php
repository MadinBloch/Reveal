<?php

namespace App\Http\Controllers\EventController;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\EventMedia;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class EventController extends Controller
{

     /**
     * Show create event page
     */

    public function create(){
        return Inertia::render('Events/Create');
    }


     /**
     * Store event
     */
    public function store(Request $request){

        $validated = $request->validate([
            'sender_name' => 'required|string|max:100',
            'receiver_name' => 'required|string|max:100',
            'title' => 'required|string|max:255',
            'event_at' => 'required|date',
            'content' => 'nullable|string',
            'images.*' => 'nullable|image|max:2048',
        ]);

        $event = Event::create([
            'sender_name' => $validated['sender_name'],
            'receiver_name' => $validated['receiver_name'],
            'title' => $validated['title'],
            'slug' => Str::slug($validated['title']) . '-' . uniqid(),
            'event_at' => $validated['event_at'],
            'content' => $validated['content'] ?? null,
            'template' => 'romantic',
            'is_free' => true,
            'status' => 'active',
        ]);

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $path = $image->store('events', 'public');

                EventMedia::create([
                    'event_id' => $event->id,
                    'path' => $path,
                ]);
            }
        }

        return redirect()->route('events.created', $event->slug);

    }


     /**
     * Show public event page
     */
    public function show(string $slug)
    {
        $event = Event::where('slug', $slug)->firstOrFail();

        return Inertia::render('Events/Show', [
            'event' => $event,
        ]);
    }

    /**
     * Preview event page
     */
    public function preview(string $slug)
    {
        $event = Event::with('media')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Events/Preview', [
            'event' => $event,
        ]);
    }

    public function receiver(string $slug)
    {
        $event = Event::with('media')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Events/Receiver', [
            'event' => $event,
        ]);
    }


    public function created(string $slug){
        $event = Event::with('media')->where('slug', $slug)->firstOrFail();

        return Inertia::render('Events/Created', [
            'event' => $event,
        ]);
    }



}
