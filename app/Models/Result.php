<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Result extends Model
{
    protected $fillable = [
        'student_id', 'teacher_id', 'subject', 'term', 'session', 
        'assessments', 'exam_score', 'final_score', 'class_assigned', 'status'
    ];

    public function student() { return $this->belongsTo(User::class, 'student_id'); }
    public function teacher() { return $this->belongsTo(User::class, 'teacher_id'); }
}
