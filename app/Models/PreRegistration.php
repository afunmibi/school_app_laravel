<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PreRegistration extends Model
{
    protected $fillable = [
        'full_name', 'email', 'phone', 'registration_id', 'student_id', 'unique_reg_id', 'status', 'payment_amount', 'payment_status'
    ];
}
