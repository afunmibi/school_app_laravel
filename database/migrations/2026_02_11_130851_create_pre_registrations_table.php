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
        Schema::create('pre_registrations', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email')->unique();
            $table->string('phone');
            $table->string('registration_id')->unique();
            $table->string('student_id')->unique(); // The SID... generated
            $table->string('unique_reg_id')->unique(); // The XXX1234 generated
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->decimal('payment_amount', 10, 2)->default(1000.00);
            $table->enum('payment_status', ['pending', 'paid'])->default('pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pre_registrations');
    }
};
