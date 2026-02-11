<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'user_id', 'registration_id', 'student_id', 'student_id_number', 'dob', 'address', 'sex', 'tribe', 
        'state_of_origin', 'lga_origin', 'state_of_residence', 'lga_of_residence', 
        'town_of_residence', 'postal_address', 'schools_attended', 'exam_center', 
        'present_class', 'parent_name', 'parent_address', 'parent_occupation', 
        'parent_email', 'parent_phone', 'parent_marital_status', 'religion', 
        'child_comment', 'emotional_behavior', 'spiritual_behavior', 
        'social_behavior', 'passport_photo', 'birth_certificate', 
        'testimonial', 'class_assigned'
    ];

    public function user() { return $this->belongsTo(User::class); }
    
    public function classes()
    {
        return $this->belongsToMany(ClassModel::class, 'class_student')
            ->withPivot('academic_year', 'term')
            ->withTimestamps();
    }
}
