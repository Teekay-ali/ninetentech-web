<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { Head } from '@inertiajs/vue3';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

gsap.registerPlugin(ScrollTrigger);

const props = defineProps({
    company: Object
});

const form = ref({
    name: '',
    email: '',
    organization: '',
    message: '',
    processing: false,
    success: false
});

const prefillSector = (sectorName) => {
    form.value.message = `I'm interested in learning more about your ${sectorName} solutions.`;
    
    // Smooth scroll to contact
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Focus on message field after scroll
    setTimeout(() => {
        const messageField = document.querySelector('textarea');
        if (messageField) {
            messageField.focus();
        }
    }, 1000);
};

const handleSubmit = () => {
    form.value.processing = true;
    setTimeout(() => {
        form.value.processing = false;
        form.value.success = true;
        
        setTimeout(() => {
            form.value.success = false;
            form.value.name = '';
            form.value.email = '';
            form.value.organization = '';
            form.value.message = '';
        }, 3000);
    }, 1500);
};

onMounted(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        smoothTouch: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Simple hero reveal - no ScrollTrigger
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    
    tl.from('.hero-eyebrow', {
        opacity: 0,
        y: 20,
        duration: 0.8,
    })
    .from('.hero-title-line', {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 1.2,
    }, '-=0.4')
    .from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
    }, '-=0.6')
    .from('.hero-cta-group', {
        opacity: 0,
        y: 30,
        duration: 1,
    }, '-=0.5');

    // Magnetic button effect only
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)',
            });
        });
    });
});

onUnmounted(() => {
    // Cleanup if needed
});
</script>

<template>
    <Head title="Ninetentech - Enterprise Software Solutions" />

    <div class="min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden">

        <!-- Ambient Background -->
        <div class="fixed inset-0 overflow-hidden pointer-events-none">
            <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#030712] to-black"></div>
            <div class="hero-gradient-1 absolute -top-40 -right-40 w-[600px] h-[600px] bg-cyan/5 rounded-full mix-blend-screen filter blur-[120px]"></div>
            <div class="hero-gradient-2 absolute top-1/4 -left-40 w-[500px] h-[500px] bg-gold/5 rounded-full mix-blend-screen filter blur-[120px]"></div>
            <div class="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-purple-500/5 rounded-full mix-blend-screen filter blur-[120px]"></div>
            
            <!-- Grid overlay -->
            <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"></div>
        </div>

        <!-- Navigation -->
        <nav class="relative z-50 px-6 lg:px-12 py-8">
            <div class="max-w-[1600px] mx-auto flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-cyan via-cyan-400 to-gold rounded-lg flex items-center justify-center">
                        <span class="text-black font-bold text-lg">N</span>
                    </div>
                    <div>
                        <div class="text-xl font-bold tracking-tight text-white">{{ company.name }}</div>
                        <div class="text-[10px] text-gray-500 tracking-widest uppercase">Software Solutions</div>
                    </div>
                </div>
                
                <div class="hidden md:flex items-center gap-8">
                    <a href="#capabilities" class="text-sm text-gray-400 hover:text-white transition-colors duration-300">Capabilities</a>
                    <a href="#sectors" class="text-sm text-gray-400 hover:text-white transition-colors duration-300">Sectors</a>
                    <a href="#approach" class="text-sm text-gray-400 hover:text-white transition-colors duration-300">Approach</a>
                </div>

                <a href="#contact" class="magnetic-btn group relative px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-sm font-medium text-white hover:border-cyan/50 transition-all duration-300 overflow-hidden">
                    <span class="relative z-10 flex items-center gap-2">
                        Start a Project
                        <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </span>
                    <div class="absolute inset-0 bg-gradient-to-r from-cyan/0 via-cyan/10 to-cyan/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                </a>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="hero-section relative z-10 px-6 lg:px-12 pt-20 pb-32 lg:pt-32 lg:pb-48">
            <div class="max-w-[1400px] mx-auto">
                <div class="max-w-5xl">
                    <div class="hero-eyebrow inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8">
                        <span class="relative flex h-2 w-2">
                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
                            <span class="relative inline-flex rounded-full h-2 w-2 bg-cyan"></span>
                        </span>
                        <span class="text-xs text-gray-400 tracking-wide">Enterprise-Grade Solutions</span>
                    </div>

                    <h1 class="mb-8 leading-[1.1]">
                        <div class="hero-title-line text-6xl lg:text-8xl font-bold tracking-tight mb-2">
                            <span class="inline-block text-white">Building</span>
                        </div>
                        <div class="hero-title-line text-6xl lg:text-8xl font-bold tracking-tight mb-2">
                            <span class="inline-block bg-gradient-to-r from-cyan via-cyan-300 to-gold bg-clip-text text-transparent">Software That</span>
                        </div>
                        <div class="hero-title-line text-6xl lg:text-8xl font-bold tracking-tight">
                            <span class="inline-block text-white">Powers Nations</span>
                        </div>
                    </h1>

                    <p class="hero-subtitle text-xl lg:text-2xl text-gray-400 mb-12 max-w-3xl leading-relaxed font-light">
                        {{ company.tagline }}
                    </p>

                    <div class="hero-cta-group flex flex-col sm:flex-row gap-4 items-start">
                        <a href="#capabilities" class="magnetic-btn group relative px-8 py-4 bg-gradient-to-r from-cyan to-cyan-500 rounded-full text-white font-medium overflow-hidden">
                            <span class="relative z-10 flex items-center gap-2">
                                Explore Capabilities
                                <svg class="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                            <div class="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </a>
                        
                        <a href="#contact" class="magnetic-btn group px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                            <span class="flex items-center gap-2">
                                Get in Touch
                                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </span>
                        </a>
                    </div>
                </div>

                <!-- Stats -->
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-32 max-w-4xl">
                    <div class="text-center lg:text-left">
                        <div class="text-4xl lg:text-5xl font-bold mb-2">
                            <span class="stat-number text-cyan">10</span>
                        </div>
                        <div class="text-sm text-gray-500 uppercase tracking-wider">Years Experience</div>
                    </div>
                    <div class="text-center lg:text-left">
                        <div class="text-4xl lg:text-5xl font-bold mb-2">
                            <span class="stat-number text-gold">50</span>
                        </div>
                        <div class="text-sm text-gray-500 uppercase tracking-wider">Projects Delivered</div>
                    </div>
                    <div class="text-center lg:text-left">
                        <div class="text-4xl lg:text-5xl font-bold mb-2">
                            <span class="stat-number text-cyan">3</span>
                        </div>
                        <div class="text-sm text-gray-500 uppercase tracking-wider">Sectors Served</div>
                    </div>
                    <div class="text-center lg:text-left">
                        <div class="text-4xl lg:text-5xl font-bold mb-2">
                            <span class="stat-number text-gold">99</span>
                        </div>
                        <div class="text-sm text-gray-500 uppercase tracking-wider">Uptime SLA</div>
                    </div>
                </div>

                <!-- Scroll Indicator -->
                <div class="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 opacity-50">
                    <span class="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
                    <div class="w-[1px] h-16 bg-gradient-to-b from-gray-500 to-transparent"></div>
                </div>
            </div>
        </section>

        <!-- Capabilities Section -->
        <section id="capabilities" class="relative z-10 px-6 lg:px-12 py-32 lg:py-48">
            <div class="max-w-[1600px] mx-auto">
                <div class="max-w-3xl mb-20">
                    <div class="inline-block px-4 py-1.5 bg-cyan/10 border border-cyan/20 rounded-full text-xs text-cyan font-medium mb-6 uppercase tracking-wider">
                        What We Build
                    </div>
                    <h2 class="text-5xl lg:text-7xl font-bold mb-6 tracking-tight">
                        <span class="text-white">Capabilities</span>
                    </h2>
                    <p class="text-xl text-gray-400 leading-relaxed">
                        Enterprise-grade solutions crafted with precision, security, and scalability at their core
                    </p>
                </div>

                <div class="capabilities-grid grid lg:grid-cols-2 gap-4">
                    <!-- Large Featured Card -->
                    <div class="capability-card group lg:row-span-2 relative p-12 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-cyan/30 transition-all duration-500 overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="w-16 h-16 bg-gradient-to-br from-cyan/20 to-cyan/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                                <svg class="w-8 h-8 text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <h3 class="text-3xl font-bold mb-4 text-white">Custom Applications</h3>
                            <p class="text-gray-400 text-lg leading-relaxed mb-8">
                                Bespoke web and mobile applications tailored to your specific operational requirements and workflows. Built with modern architectures that ensure longevity and adaptability.
                            </p>
                            <div class="flex flex-wrap gap-2">
                                <span class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">Web Apps</span>
                                <span class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">Mobile</span>
                                <span class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">APIs</span>
                            </div>
                        </div>
                    </div>

                    <!-- Regular Cards -->
                    <div class="capability-card group relative p-8 bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-gold/30 transition-all duration-500 overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="w-14 h-14 bg-gradient-to-br from-gold/20 to-gold/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                <svg class="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-bold mb-3 text-white">Secure Systems</h3>
                            <p class="text-gray-400 leading-relaxed">
                                Enterprise security architecture with compliance frameworks for sensitive data and critical operations.
                            </p>
                        </div>
                    </div>

                    <div class="capability-card group relative p-8 bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-cyan/30 transition-all duration-500 overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="w-14 h-14 bg-gradient-to-br from-cyan/20 to-cyan/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                <svg class="w-7 h-7 text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-bold mb-3 text-white">Digital Transformation</h3>
                            <p class="text-gray-400 leading-relaxed">
                                Modernization of legacy systems with cutting-edge technologies that scale with your organization.
                            </p>
                        </div>
                    </div>

                    <div class="capability-card group lg:col-span-2 relative p-8 bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-gold/30 transition-all duration-500 overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <div class="w-14 h-14 bg-gradient-to-br from-gold/20 to-gold/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <svg class="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <h3 class="text-2xl font-bold mb-3 text-white">Data Platforms</h3>
                                <p class="text-gray-400 text-lg leading-relaxed">
                                    Analytics and reporting infrastructure that transforms data into actionable intelligence for strategic decision-making.
                                </p>
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div class="text-2xl font-bold text-cyan mb-1">Real-time</div>
                                    <div class="text-xs text-gray-500">Analytics</div>
                                </div>
                                <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div class="text-2xl font-bold text-gold mb-1">ETL</div>
                                    <div class="text-xs text-gray-500">Pipelines</div>
                                </div>
                                <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div class="text-2xl font-bold text-cyan mb-1">ML</div>
                                    <div class="text-xs text-gray-500">Models</div>
                                </div>
                                <div class="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div class="text-2xl font-bold text-gold mb-1">BI</div>
                                    <div class="text-xs text-gray-500">Dashboards</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Sectors Section -->
        <section id="sectors" class="relative z-10 px-6 lg:px-12 py-32 lg:py-48">
            <div class="max-w-[1600px] mx-auto">
                <div class="text-center max-w-3xl mx-auto mb-20">
                    <div class="inline-block px-4 py-1.5 bg-gold/10 border border-gold/20 rounded-full text-xs text-gold font-medium mb-6 uppercase tracking-wider">
                        Who We Serve
                    </div>
                    <h2 class="text-5xl lg:text-7xl font-bold tracking-tight text-white">
                        Trusted Sectors
                    </h2>
                </div>

                <div class="sectors-container grid lg:grid-cols-3 gap-6">
                    <div v-for="(sector, index) in company.sectors" :key="sector.name" class="sector-card group relative">
                        <div class="h-full p-10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-gold/30 transition-all duration-700 hover:scale-[1.02] overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            
                            <div class="relative z-10">
                                <div class="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">
                                    {{ sector.icon }}
                                </div>
                                <h3 class="text-2xl font-bold mb-4 text-white">{{ sector.name }}</h3>
                                <p class="text-gray-400 leading-relaxed mb-6">
                                    {{ sector.description }}
                                </p>
                                
                                <a 
                                    @click.prevent="prefillSector(sector.name)"
                                    href="#contact" 
                                    class="flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-4 transition-all duration-300 cursor-pointer"
                                >
                                    <span>Learn more</span>
                                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Approach Section -->
        <section id="approach" class="relative z-10 px-6 lg:px-12 py-32 lg:py-48">
            <div class="max-w-[1400px] mx-auto">
                <div class="grid lg:grid-cols-2 gap-20 items-start">
                    <div class="lg:sticky lg:top-32">
                        <div class="inline-block px-4 py-1.5 bg-cyan/10 border border-cyan/20 rounded-full text-xs text-cyan font-medium mb-6 uppercase tracking-wider">
                            Our Methodology
                        </div>
                        <h2 class="text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-white">
                            How We Build
                        </h2>
                        <p class="text-xl text-gray-400 leading-relaxed">
                            A disciplined approach to creating software that stands the test of time and scrutiny.
                        </p>
                    </div>

                    <div class="approach-container space-y-6">
                        <div class="approach-item group relative p-10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border-l-4 border-cyan rounded-r-3xl hover:bg-white/[0.1] transition-all duration-500 overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="relative z-10">
                                <div class="flex items-start gap-4 mb-4">
                                    <div class="w-12 h-12 bg-cyan/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-cyan/20 transition-colors duration-300">
                                        <svg class="w-6 h-6 text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-bold mb-3 text-white">Security First</h3>
                                        <p class="text-gray-400 leading-relaxed text-lg">
                                            Every line of code is written with security at its foundation. We implement industry-leading practices, encryption standards, and compliance frameworks from day one. Your data security isn't an afterthought—it's our starting point.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="approach-item group relative p-10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border-l-4 border-gold rounded-r-3xl hover:bg-white/[0.1] transition-all duration-500 overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="relative z-10">
                                <div class="flex items-start gap-4 mb-4">
                                    <div class="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                                        <svg class="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-bold mb-3 text-white">User-Centric Design</h3>
                                        <p class="text-gray-400 leading-relaxed text-lg">
                                            Complex systems don't have to feel complex. We craft intuitive interfaces that empower users while handling sophisticated operations behind the scenes. Every interaction is designed to reduce cognitive load and increase productivity.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="approach-item group relative p-10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border-l-4 border-cyan rounded-r-3xl hover:bg-white/[0.1] transition-all duration-500 overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="relative z-10">
                                <div class="flex items-start gap-4 mb-4">
                                    <div class="w-12 h-12 bg-cyan/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-cyan/20 transition-colors duration-300">
                                        <svg class="w-6 h-6 text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-bold mb-3 text-white">Built to Scale</h3>
                                        <p class="text-gray-400 leading-relaxed text-lg">
                                            Your organization will grow, and so will your demands. Our architectures are engineered to handle increasing complexity, data volume, and user loads without degradation. We build systems that evolve with you, not against you.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="approach-item group relative p-10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border-l-4 border-gold rounded-r-3xl hover:bg-white/[0.1] transition-all duration-500 overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-r from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="relative z-10">
                                <div class="flex items-start gap-4 mb-4">
                                    <div class="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                                        <svg class="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-bold mb-3 text-white">Quality Assurance</h3>
                                        <p class="text-gray-400 leading-relaxed text-lg">
                                            Rigorous testing protocols, continuous integration, and comprehensive documentation ensure reliability. We don't ship code that we wouldn't trust with our own critical operations.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Tech Stack Section -->
        <section class="relative z-10 px-6 lg:px-12 py-32 lg:py-48">
            <div class="max-w-[1400px] mx-auto">
                <div class="text-center max-w-3xl mx-auto mb-20">
                    <div class="inline-block px-4 py-1.5 bg-cyan/10 border border-cyan/20 rounded-full text-xs text-cyan font-medium mb-6 uppercase tracking-wider">
                        Technology Stack
                    </div>
                    <h2 class="text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-white">
                        Modern Architecture
                    </h2>
                    <p class="text-xl text-gray-400 leading-relaxed">
                        Leveraging cutting-edge technologies to build performant, maintainable solutions
                    </p>
                </div>

                <div class="tech-grid grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">⚡</div>
                            <div class="font-bold text-white mb-1">Laravel</div>
                            <div class="text-xs text-gray-500">Backend</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">💚</div>
                            <div class="font-bold text-white mb-1">Vue.js</div>
                            <div class="text-xs text-gray-500">Frontend</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🎨</div>
                            <div class="font-bold text-white mb-1">Tailwind</div>
                            <div class="text-xs text-gray-500">Styling</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🔄</div>
                            <div class="font-bold text-white mb-1">Inertia</div>
                            <div class="text-xs text-gray-500">Bridge</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🗄️</div>
                            <div class="font-bold text-white mb-1">PostgreSQL</div>
                            <div class="text-xs text-gray-500">Database</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🚀</div>
                            <div class="font-bold text-white mb-1">Redis</div>
                            <div class="text-xs text-gray-500">Cache</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">☁️</div>
                            <div class="font-bold text-white mb-1">AWS</div>
                            <div class="text-xs text-gray-500">Cloud</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🐳</div>
                            <div class="font-bold text-white mb-1">Docker</div>
                            <div class="text-xs text-gray-500">Container</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🔧</div>
                            <div class="font-bold text-white mb-1">GitHub</div>
                            <div class="text-xs text-gray-500">DevOps</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">📊</div>
                            <div class="font-bold text-white mb-1">Grafana</div>
                            <div class="text-xs text-gray-500">Monitor</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🔐</div>
                            <div class="font-bold text-white mb-1">OAuth</div>
                            <div class="text-xs text-gray-500">Auth</div>
                        </div>
                    </div>

                    <div class="tech-item group relative p-8 bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl hover:border-cyan/30 hover:bg-white/[0.1] transition-all duration-500 text-center overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-br from-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative z-10">
                            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">🧪</div>
                            <div class="font-bold text-white mb-1">PHPUnit</div>
                            <div class="text-xs text-gray-500">Testing</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="relative z-10 px-6 lg:px-12 py-32 lg:py-48">
            <div class="max-w-[1200px] mx-auto">
                <div class="grid lg:grid-cols-5 gap-12 lg:gap-20">
                    <!-- Left Column - Info -->
                    <div class="lg:col-span-2">
                        <div class="lg:sticky lg:top-32">
                            <div class="inline-block px-4 py-1.5 bg-gold/10 border border-gold/20 rounded-full text-xs text-gold font-medium mb-6 uppercase tracking-wider">
                                Get in Touch
                            </div>
                            <h2 class="text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-white">
                                Let's Build Together
                            </h2>
                            <p class="text-xl text-gray-400 leading-relaxed mb-12">
                                Tell us about your project and let's discuss how we can help transform your vision into reality.
                            </p>

                            <div class="space-y-6">
                                <div class="flex items-start gap-4">
                                    <div class="w-12 h-12 bg-cyan/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <svg class="w-6 h-6 text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div class="text-sm text-gray-500 mb-1">Email us</div>
                                        <div class="text-white font-medium">hello@ninetentech.com</div>
                                    </div>
                                </div>

                                <div class="flex items-start gap-4">
                                    <div class="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <svg class="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div class="text-sm text-gray-500 mb-1">Visit us</div>
                                        <div class="text-white font-medium">Abuja, Nigeria</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column - Form -->
                    <div class="lg:col-span-3">
                        <form @submit.prevent="handleSubmit" class="space-y-6">
                            <div class="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-sm font-medium text-gray-400 mb-3">Full Name</label>
                                    <input 
                                        v-model="form.name"
                                        type="text" 
                                        required
                                        class="w-full px-5 py-4 bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-2xl focus:border-cyan focus:ring-2 focus:ring-cyan/20 outline-none transition-all text-white placeholder-gray-600"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-gray-400 mb-3">Email Address</label>
                                    <input 
                                        v-model="form.email"
                                        type="email" 
                                        required
                                        class="w-full px-5 py-4 bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-2xl focus:border-cyan focus:ring-2 focus:ring-cyan/20 outline-none transition-all text-white placeholder-gray-600"
                                        placeholder="john@company.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-3">Organization</label>
                                <input 
                                    v-model="form.organization"
                                    type="text" 
                                    required
                                    class="w-full px-5 py-4 bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-2xl focus:border-cyan focus:ring-2 focus:ring-cyan/20 outline-none transition-all text-white placeholder-gray-600"
                                    placeholder="Your organization name"
                                />
                            </div>

                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-3">Project Details</label>
                                <textarea 
                                    v-model="form.message"
                                    required
                                    rows="6"
                                    class="w-full px-5 py-4 bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-2xl focus:border-cyan focus:ring-2 focus:ring-cyan/20 outline-none transition-all text-white placeholder-gray-600 resize-none"
                                    placeholder="Tell us about your project, requirements, and timeline..."
                                ></textarea>
                            </div>

                            <button 
                                type="submit"
                                :disabled="form.processing"
                                class="magnetic-btn group relative w-full px-8 py-5 bg-gradient-to-r from-cyan to-cyan-500 rounded-2xl text-white font-medium overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span class="relative z-10 flex items-center justify-center gap-3">
                                    <span v-if="!form.processing && !form.success">Send Message</span>
                                    <span v-else-if="form.processing">Sending...</span>
                                    <span v-else class="flex items-center gap-2">
                                        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Message Sent Successfully!
                                    </span>
                                    <svg v-if="!form.processing && !form.success" class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </span>
                                <div class="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>

                            <p class="text-sm text-gray-500 text-center">
                                We typically respond within 24 hours
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="relative z-10 px-6 lg:px-12 py-16 border-t border-white/10">
            <div class="max-w-[1600px] mx-auto">
                <div class="grid lg:grid-cols-4 gap-12 mb-12">
                    <!-- Brand -->
                    <div class="lg:col-span-2">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="w-12 h-12 bg-gradient-to-br from-cyan via-cyan-400 to-gold rounded-xl flex items-center justify-center">
                                <span class="text-black font-bold text-xl">N</span>
                            </div>
                            <div>
                                <div class="text-2xl font-bold tracking-tight text-white">{{ company.name }}</div>
                                <div class="text-xs text-gray-500 tracking-widest uppercase">Software Solutions</div>
                            </div>
                        </div>
                        <p class="text-gray-400 leading-relaxed max-w-md mb-6">
                            Building sophisticated software solutions for organizations that demand excellence, security, and scale.
                        </p>
                        <div class="flex items-center gap-4">
                            <a href="https://facebook.com/ninetentech" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300" aria-label="Facebook">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                            <a href="https://twitter.com/ninetentech" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300" aria-label="Twitter">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                </svg>
                            </a>
                            <a href="https://linkedin.com/company/ninetentech" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300" aria-label="LinkedIn">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </a>
                            <a href="https://github.com/ninetentech" target="_blank" rel="noopener noreferrer" class="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300" aria-label="GitHub">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                            </a>
                        </div>
                    </div>

                    <!-- Quick Links -->
                    <div>
                        <h4 class="text-white font-semibold mb-4">Quick Links</h4>
                        <ul class="space-y-3">
                            <li><a href="#capabilities" class="text-gray-400 hover:text-white transition-colors duration-300">Capabilities</a></li>
                            <li><a href="#sectors" class="text-gray-400 hover:text-white transition-colors duration-300">Sectors</a></li>
                            <li><a href="#approach" class="text-gray-400 hover:text-white transition-colors duration-300">Our Approach</a></li>
                            <li><a href="#contact" class="text-gray-400 hover:text-white transition-colors duration-300">Contact</a></li>
                        </ul>
                    </div>

                    <!-- Services -->
                    <div>
                        <h4 class="text-white font-semibold mb-4">Services</h4>
                        <ul class="space-y-3">
                            <li class="text-gray-400">Custom Development</li>
                            <li class="text-gray-400">System Integration</li>
                            <li class="text-gray-400">Cloud Migration</li>
                            <li class="text-gray-400">Technical Consulting</li>
                        </ul>
                    </div>
                </div>

                <!-- Bottom Bar -->
                <div class="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p class="text-gray-500 text-sm">
                        © {{ new Date().getFullYear() }} {{ company.name }}. All rights reserved.
                    </p>
                    <div class="flex items-center gap-6 text-sm">
                        <a href="#" class="text-gray-500 hover:text-white transition-colors duration-300">Privacy Policy</a>
                        <a href="#" class="text-gray-500 hover:text-white transition-colors duration-300">Terms of Service</a>
                        <a href="#" class="text-gray-500 hover:text-white transition-colors duration-300">Security</a>
                    </div>
                </div>
            </div>
        </footer>
    </div>
</template>

<style scoped>
/* Hide scrollbar but keep functionality */
::-webkit-scrollbar {
    width: 0px;
    background: transparent;
}
</style>