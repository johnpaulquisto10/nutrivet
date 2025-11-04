<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAnimalRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'name' => 'required|string|max:255',
            'species' => 'required|string|max:255',
            'age' => 'nullable|integer|min:0',
            'weight' => 'nullable|numeric|min:0',
            'health_status' => 'required|in:Healthy,Sick,Under Treatment',
            'photo' => [
                'nullable',
                'image',
                'mimes:jpeg,png,jpg',
                'max:5120', // 5MB max
            ],
        ];
    }

    public function messages()
    {
        return [
            'photo.max' => 'The photo must not be larger than 5MB.',
            'photo.mimes' => 'The photo must be a JPEG, PNG, or JPG file.',
        ];
    }
}