<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home', [
            'company' => [
                'name' => 'Ninetentech',
                'tagline' => 'Building sophisticated software solutions for organizations that can\'t afford compromise',
                'sectors' => [
                    [
                        'name' => 'Private Sector',
                        'description' => 'Enterprise solutions that scale with your ambition',
                        'icon' => '🏢'
                    ],
                    [
                        'name' => 'Public Sector',
                        'description' => 'Citizen-centric platforms built for transparency',
                        'icon' => '🏛️'
                    ],
                    [
                        'name' => 'Government',
                        'description' => 'Secure, compliant systems for critical operations',
                        'icon' => '⚖️'
                    ]
                ]
            ]
        ]);
    }
}