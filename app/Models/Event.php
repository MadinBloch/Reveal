<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'event_at',
        'content',
        'sender_name',
        'receiver_name',
        'template',
        'is_free',
        'status',
    ];


    public function media()
    {
        return $this->hasMany(EventMedia::class);
    }

}
