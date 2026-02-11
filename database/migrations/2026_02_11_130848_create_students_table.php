<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('registration_id')->unique()->nullable();
            $table->string('student_id')->unique()->nullable(); // The SID... generated
            $table->string('student_id_number')->unique()->nullable(); // The numeric ID from old system or similar
            $table->date('dob')->nullable();
            $table->text('address')->nullable();
            $table->string('sex')->nullable();
            $table->string('tribe')->nullable();
            $table->string('state_of_origin')->nullable();
            $table->string('lga_origin')->nullable();
            $table->string('state_of_residence')->nullable();
            $table->string('lga_of_residence')->nullable();
            $table->string('town_of_residence')->nullable();
            $table->text('postal_address')->nullable();
            $table->text('schools_attended')->nullable();
            $table->string('exam_center')->nullable();
            $table->string('present_class')->nullable();
            
            // Parent info
            $table->string('parent_name')->nullable();
            $table->text('parent_address')->nullable();
            $table->string('parent_occupation')->nullable();
            $table->string('parent_email')->nullable();
            $table->string('parent_phone')->nullable();
            $table->string('parent_marital_status')->nullable();
            
            // Other details
            $table->string('religion')->nullable();
            $table->text('child_comment')->nullable();
            $table->text('emotional_behavior')->nullable();
            $table->text('spiritual_behavior')->nullable();
            $table->text('social_behavior')->nullable();
            
            // Files
            $table->string('passport_photo')->nullable();
            $table->string('birth_certificate')->nullable();
            $table->string('testimonial')->nullable();
            
            $table->string('class_assigned')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
