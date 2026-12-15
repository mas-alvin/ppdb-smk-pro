<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiswaPusat extends Model
{
    protected $connection = 'datacenter';

    protected $table = 'students';

    protected $fillable = [
        'person_id',
        'nipd',
        'nisn',
        'transportation_id',
        'distance_to_school_km',
        'skhun',
        'un_participant_number',
        'diploma_serial_number',
        'is_kps_recipient',
        'kps_number',
        'is_kip_recipient',
        'kip_number',
        'kip_name',
        'kks_number',
        'is_pip_eligible',
        'pip_reason_id',
    ];
}
