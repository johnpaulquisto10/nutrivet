<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAdvisoryRequest extends FormRequest
{
    public function authorize()
    {
        return $this->user()->role === 'admin';
    }

    public function rules()
    {
        return [
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'severity' => 'required|in:Low,Medium,High',
            'expiry_date' => 'nullable|date|after:today',
            'attachments' => [
                'nullable',
                'array',
                'max:5', // Maximum 5 attachments
            ],
            'attachments.*' => [
                'file',
                'mimes:jpeg,png,jpg,pdf,doc,docx',
                'max:10240', // 10MB max per file
            ],
        ];
    }

    public function messages()
    {
        return [
            'attachments.max' => 'You may only upload up to 5 attachments.',
            'attachments.*.max' => 'Each attachment must not be larger than 10MB.',
            'attachments.*.mimes' => 'Attachments must be images, PDFs, or Word documents.',
        ];
    }
}