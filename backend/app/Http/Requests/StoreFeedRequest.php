<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreFeedRequest extends FormRequest
{
    public function authorize()
    {
        return $this->user()->role === 'admin';
    }

    public function rules()
    {
        return [
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|string|max:255',
            'nutrients' => 'required|string',
            'usage_instructions' => 'required|string',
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