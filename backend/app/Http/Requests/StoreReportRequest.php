<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreReportRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'animal_id' => 'required|exists:animals,id',
            'disease_name' => 'required|string|max:255',
            'description' => 'required|string',
            'photo' => [
                'nullable',
                'image',
                'mimes:jpeg,png,jpg',
                'max:5120', // 5MB max
            ],
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
        ];
    }

    public function messages()
    {
        return [
            'photo.max' => 'The photo must not be larger than 5MB.',
            'photo.mimes' => 'The photo must be a JPEG, PNG, or JPG file.',
        ];
    }

    protected function prepareForValidation()
    {
        if ($this->hasFile('photo')) {
            $this->photo = $this->file('photo');
        }
    }
}