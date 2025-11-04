# NutriVet Backend API

Production-ready Laravel 12 backend for the Veterinary Nutrition and Animal Health Management System, developed in collaboration with the Department of Agriculture – Bureau of Animal Industry (DA-BAI).

## Technology Stack

- **Laravel 12** - PHP Framework
- **PHP 8.2+** - Programming Language
- **MySQL 8** - Database
- **Laravel Sanctum** - API Authentication
- **Spatie Laravel Permission** - Role-based Authorization
- **DomPDF** - PDF Generation
- **Laravel Excel** - Excel Export

## Installation

### 1. Install Dependencies

```bash
cd backend
composer install
```

### 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
php artisan key:generate
```

Update `.env` with your database configuration:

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

### 3. Publish Vendor Files

```bash
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"
```

### 4. Run Migrations

```bash
php artisan migrate
```

### 5. Seed Database

```bash
php artisan db:seed
```

This will create:
- Admin user: `admin@nutrivet.local` / `password`
- Regular user: `farmer@nutrivet.local` / `password`
- Sample feeds data
- Roles (admin, user)

### 6. Create Storage Link

```bash
php artisan storage:link
```

This creates a symbolic link from `public/storage` to `storage/app/public` for file uploads.

### 7. Start Development Server

```bash
php artisan serve
```

The API will be available at `http://127.0.0.1:8000`

## API Endpoints

### Base URL
```
http://127.0.0.1:8000/api/v1
```

### Authentication Endpoints

- `POST /api/v1/register` - Register new user
- `POST /api/v1/login` - Login user
- `POST /api/v1/logout` - Logout user (requires auth)
- `GET /api/v1/user` - Get authenticated user (requires auth)
- `PUT /api/v1/profile` - Update user profile (requires auth)

### Animal Management

- `GET /api/v1/animals` - Get user's animals (requires auth)
- `POST /api/v1/animals` - Create animal (requires auth)
- `GET /api/v1/animals/{id}` - Get animal (requires auth)
- `PUT /api/v1/animals/{id}` - Update animal (requires auth)
- `DELETE /api/v1/animals/{id}` - Delete animal (requires auth)

### Report Management

- `GET /api/v1/reports` - Get user's reports (requires auth)
- `POST /api/v1/reports` - Create report with photo upload (requires auth)
- `GET /api/v1/reports/{id}` - Get report (requires auth)
- `PUT /api/v1/reports/{id}` - Update report (requires auth)
- `DELETE /api/v1/reports/{id}` - Delete report (requires auth)
- `GET /api/v1/map/reports` - Get reports as GeoJSON (public)

### Feed Management

- `GET /api/v1/feeds` - Get all feeds (public)
- `POST /api/v1/feeds` - Create feed (admin only)
- `PUT /api/v1/feeds/{id}` - Update feed (admin only)
- `DELETE /api/v1/feeds/{id}` - Delete feed (admin only)

### Advisory Management

- `GET /api/v1/advisories` - Get all advisories (public)
- `POST /api/v1/advisories` - Create advisory (admin only)
- `PUT /api/v1/advisories/{id}` - Update advisory (admin only)
- `DELETE /api/v1/advisories/{id}` - Delete advisory (admin only)

### Admin Endpoints

- `GET /api/v1/admin/reports` - Get all reports (admin only)
- `GET /api/v1/admin/users` - Get all users (admin only)
- `POST /api/v1/admin/users` - Create user (admin only)
- `PUT /api/v1/admin/users/{id}` - Update user (admin only)
- `DELETE /api/v1/admin/users/{id}` - Delete user (admin only)

## Authentication

The API uses Laravel Sanctum for authentication. Include the token in the Authorization header:

```
Authorization: Bearer {token}
```

### Example Login Request

```json
POST /api/v1/login
Content-Type: application/json

{
  "email": "farmer@nutrivet.local",
  "password": "password"
}
```

### Example Response

```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "Farmer Juan",
    "email": "farmer@nutrivet.local",
    "roles": [{"name": "user"}]
  },
  "token": "1|..."
}
```

## File Uploads

Report photos are uploaded via `multipart/form-data`:

```javascript
const formData = new FormData();
formData.append('animal_id', 1);
formData.append('disease_name', 'Foot-and-mouth');
formData.append('description', 'Description here');
formData.append('photo', fileInput.files[0]);
formData.append('latitude', 12.8549);
formData.append('longitude', 121.4371);

await axios.post('/api/v1/reports', formData, {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'multipart/form-data'
  }
});
```

## GeoJSON Map Endpoint

The `/api/v1/map/reports` endpoint returns GeoJSON format for mapping:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [121.4371, 12.8549]
      },
      "properties": {
        "id": 1,
        "disease": "Foot-and-mouth",
        "status": "Pending",
        "reporter": "Farmer Juan",
        "animal": "Cow #1",
        "species": "Cattle"
      }
    }
  ]
}
```

## CORS Configuration

CORS is configured to allow requests from:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000` (Alternative)

Update `config/cors.php` to add additional origins.

## Database Structure

### Users
- id, name, email, password, phone, address, timestamps

### Animals
- id, user_id, name, species, age, weight, health_status, timestamps

### Reports
- id, user_id, animal_id, disease_name, description, photo, latitude, longitude, status, timestamps

### Feeds
- id, name, type, protein, fat, fiber, moisture, description, applicable_species, timestamps

### Advisories
- id, created_by, title, content, type, timestamps

## Roles and Permissions

- **admin** - Full access to all endpoints
- **user** - Access to own resources (animals, reports)

## Development

### Running Tests

```bash
php artisan test
```

### Code Style

```bash
./vendor/bin/pint
```

## Production Deployment

1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false` in `.env`
3. Run `php artisan config:cache`
4. Run `php artisan route:cache`
5. Ensure storage link exists: `php artisan storage:link`

## Notes

- All timestamps use Laravel's default format
- File uploads are stored in `storage/app/public/reports`
- Photos are accessible via `http://127.0.0.1:8000/storage/{path}`
- API responses follow Laravel's standard format with `data` key
