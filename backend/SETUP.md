# NutriVet Backend Setup Guide

## Quick Start

### 1. Install Composer Dependencies

```bash
cd backend
composer install
```

### 2. Configure Environment

```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate
```

### 3. Update .env File

```env
APP_NAME=NutriVet
APP_URL=http://127.0.0.1:8000
FRONTEND_URL=http://localhost:5173

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nutrivet_db
DB_USERNAME=root
DB_PASSWORD=

FILESYSTEM_DISK=public
```

### 4. Publish Vendor Configurations

```bash
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
```

### 5. Run Migrations and Seeders

```bash
php artisan migrate
php artisan db:seed
```

This will create:
- Database tables
- Admin user: `admin@nutrivet.local` / `password`
- Regular user: `farmer@nutrivet.local` / `password`
- Sample feeds
- Roles (admin, user)

### 6. Create Storage Link

```bash
php artisan storage:link
```

This creates a symbolic link for file uploads (report photos).

### 7. Start the Server

```bash
php artisan serve
```

API will be available at: `http://127.0.0.1:8000`

## Testing the API

### Test Login

```bash
curl -X POST http://127.0.0.1:8000/api/v1/login \
  -H "Content-Type: application/json" \
  -d '{"email":"farmer@nutrivet.local","password":"password"}'
```

### Test Protected Route

```bash
# First, get token from login response, then:
curl -X GET http://127.0.0.1:8000/api/v1/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Accept: application/json"
```

## Troubleshooting

### CORS Issues
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Clear config cache: `php artisan config:clear`

### Permission Issues
- Run: `php artisan permission:cache-reset`
- Re-seed roles: `php artisan db:seed --class=RoleSeeder`

### File Upload Issues
- Ensure storage link exists: `php artisan storage:link`
- Check `storage/app/public/reports` directory has write permissions

### Database Connection
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database `nutrivet_db` exists

## Next Steps

1. Start the backend: `php artisan serve`
2. Start the frontend: `cd ../frontend && npm run dev`
3. Test login at: `http://localhost:5173/login`
4. Use `admin@nutrivet.local` / `password` for admin access
5. Use `farmer@nutrivet.local` / `password` for user access

