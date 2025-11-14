# Ninetentech - Corporate Website

[![Laravel](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=flat&logo=laravel)](https://laravel.com)
[![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat&logo=vue.js)](https://vuejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com)

Modern, elegant, and professional corporate website for Ninetentech - a software solutions company serving private, public, and government sectors.

## 🚀 Features

- **Premium Design**: Dark-themed UI with cyan and gold accents
- **Smooth Animations**: GSAP-powered animations and Lenis smooth scrolling
- **Responsive**: Fully responsive design for all devices
- **Modern Stack**: Laravel 12 + Vue 3 + Inertia.js + Tailwind CSS
- **Performance Optimized**: Fast loading and smooth interactions
- **SEO Ready**: Proper meta tags and semantic HTML

## 📋 Prerequisites

- PHP >= 8.2
- Composer
- Node.js >= 18.x
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ninetentech.git
   cd ninetentech
   ```

2. **Install PHP dependencies**
   ```bash
   composer install
   ```

3. **Install JavaScript dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

4. **Environment setup**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

5. **Configure your database** in `.env`
   ```env
   DB_CONNECTION=sqlite
   # OR
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=ninetentech
   DB_USERNAME=root
   DB_PASSWORD=
   ```

6. **Run migrations**
   ```bash
   php artisan migrate
   ```

7. **Build assets**
   ```bash
   npm run dev
   ```

8. **Start the development server**
   ```bash
   php artisan serve
   ```

   Visit `http://localhost:8000`

## 🏗️ Tech Stack

### Backend
- **Laravel 12** - PHP Framework
- **Inertia.js** - Modern monolith architecture

### Frontend
- **Vue 3** - Progressive JavaScript framework (Composition API)
- **Tailwind CSS** - Utility-first CSS framework
- **GSAP** - Professional-grade animation library
- **Lenis** - Smooth scroll library

### Development
- **Vite** - Next generation frontend tooling
- **Laravel Breeze** - Authentication scaffolding

## 📁 Project Structure

```
ninetentech/
├── app/
│   └── Http/
│       └── Controllers/
│           └── HomeController.php    # Main page controller
├── resources/
│   ├── css/
│   │   └── app.css                   # Main styles
│   └── js/
│       ├── Pages/
│       │   └── Home.vue              # Homepage component
│       └── app.js                    # Main JavaScript entry
├── routes/
│   └── web.php                       # Web routes
└── tailwind.config.js                # Tailwind configuration
```

## 🎨 Key Sections

1. **Hero** - Bold introduction with animated stats
2. **Capabilities** - Four core service offerings with asymmetric grid
3. **Trusted Sectors** - Private, Public, and Government sector cards
4. **Our Approach** - Four-pillar methodology (Security, UX, Scale, QA)
5. **Tech Stack** - Modern technologies showcase
6. **Contact** - Interactive contact form with sector pre-fill
7. **Footer** - Complete with social links and quick navigation

## 🚢 Production Deployment

### Build for Production

```bash
npm run build
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Environment Variables (Production)

```env
APP_NAME=Ninetentech
APP_ENV=production
APP_DEBUG=false
APP_URL=https://ninetentech.com

# Database
DB_CONNECTION=mysql
DB_HOST=your-host
DB_PORT=3306
DB_DATABASE=your-database
DB_USERNAME=your-username
DB_PASSWORD=your-password
```

### Hostinger Deployment

1. Upload files via FTP or Git
2. Set document root to `/public`
3. Run composer install on server
4. Set proper permissions:
   ```bash
   chmod -R 755 storage bootstrap/cache
   ```
5. Configure `.env` for production
6. Run migrations and cache commands

## ⚙️ Configuration

### Update Company Information

Edit `app/Http/Controllers/HomeController.php`:

```php
return Inertia::render('Home', [
    'company' => [
        'name' => 'Ninetentech',
        'tagline' => 'Your custom tagline...',
        // Update sectors, stats, etc.
    ]
]);
```

### Update Social Media Links

Edit footer section in `resources/js/Pages/Home.vue` (lines ~820-860)

### Customize Colors

Edit `tailwind.config.js` to change cyan/gold accent colors

## 📧 Contact Form

**Note**: The contact form currently simulates submission. To enable real email functionality:

1. Configure mail settings in `.env`:
   ```env
   MAIL_MAILER=smtp
   MAIL_HOST=your-smtp-host
   MAIL_PORT=587
   MAIL_USERNAME=your-email
   MAIL_PASSWORD=your-password
   ```

2. Create a mail controller and route to handle form submission

## 🤝 Contributing

This is a proprietary project for Ninetentech. Internal contributions welcome.

## 📄 License

Proprietary - All rights reserved © 2024 Ninetentech

## 👤 Contact

**Ninetentech**
- Website: [ninetentech.com](https://ninetentech.com)
- Email: info@ninetentech.com
- Location: Abuja, Nigeria

---

Built with ❤️ using Laravel, Vue, and modern web technologies