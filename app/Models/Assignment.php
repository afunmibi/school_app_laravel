<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Assignment extends Model
{
    protected $fillable = [
        'user_id', 'class_assigned', 'subject', 'title', 'description', 'due_date'
    ];

    public function teacher() { return $this->belongsTo(User::class, 'user_id'); }
}
