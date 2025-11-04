# NutriVet API Documentation

## Base URL
```
http://127.0.0.1:8000/api/v1
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer {token}
```

## Response Format

### Success Response
```json
{
  "data": [...],
  "message": "Success message"
}
```

### Error Response
```json
{
  "message": "Error message",
  "errors": {
    "field": ["Validation error"]
  }
}
```

## Endpoints

### Authentication

#### Register
```http
POST /api/v1/register
Content-Type: application/json

{
  "name": "Farmer Name",
  "email": "farmer@example.com",
  "password": "password123",
  "password_confirmation": "password123",
  "phone": "+63 912 345 6789",
  "address": "Bansud, Oriental Mindoro"
}
```

Response:
```json
{
  "message": "User registered successfully",
  "user": {...},
  "token": "1|..."
}
```

#### Login
```http
POST /api/v1/login
Content-Type: application/json

{
  "email": "farmer@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Login successful",
  "user": {...},
  "token": "1|..."
}
```

#### Get Current User
```http
GET /api/v1/user
Authorization: Bearer {token}
```

#### Update Profile
```http
PUT /api/v1/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "+63 912 345 6789",
  "address": "Updated Address"
}
```

#### Logout
```http
POST /api/v1/logout
Authorization: Bearer {token}
```

### Animals

#### List Animals
```http
GET /api/v1/animals
Authorization: Bearer {token}
```

#### Create Animal
```http
POST /api/v1/animals
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Cow #1",
  "species": "Cattle",
  "age": 3,
  "weight": 450.5,
  "health_status": "Healthy"
}
```

#### Update Animal
```http
PUT /api/v1/animals/{id}
Authorization: Bearer {token}
```

#### Delete Animal
```http
DELETE /api/v1/animals/{id}
Authorization: Bearer {token}
```

### Reports

#### List Reports
```http
GET /api/v1/reports
Authorization: Bearer {token}
```

#### Create Report (with photo)
```http
POST /api/v1/reports
Authorization: Bearer {token}
Content-Type: multipart/form-data

animal_id: 1
disease_name: "Foot-and-mouth"
description: "Description here"
photo: [file]
latitude: 12.8549
longitude: 121.4371
```

#### Update Report
```http
PUT /api/v1/reports/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "Under Review"
}
```

#### Delete Report
```http
DELETE /api/v1/reports/{id}
Authorization: Bearer {token}
```

#### Get Reports as GeoJSON
```http
GET /api/v1/map/reports
```

Response:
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
        "reporter": "Farmer Name",
        "animal": "Cow #1",
        "species": "Cattle"
      }
    }
  ]
}
```

### Feeds

#### List Feeds (Public)
```http
GET /api/v1/feeds
```

#### Create Feed (Admin Only)
```http
POST /api/v1/feeds
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Cattle Feed",
  "type": "Concentrate",
  "protein": 18.5,
  "fat": 3.2,
  "fiber": 8.0,
  "moisture": 12.0,
  "description": "High-protein feed",
  "applicable_species": "Cattle"
}
```

### Advisories

#### List Advisories (Public)
```http
GET /api/v1/advisories
```

#### Create Advisory (Admin Only)
```http
POST /api/v1/advisories
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "title": "Subsidy Available",
  "content": "DA-BAI is offering subsidies...",
  "type": "subsidy"
}
```

Type values: `general`, `subsidy`, `alert`

### Admin Endpoints

#### Get All Reports
```http
GET /api/v1/admin/reports
Authorization: Bearer {admin_token}
```

#### Get All Users
```http
GET /api/v1/admin/users
Authorization: Bearer {admin_token}
```

#### Create User
```http
POST /api/v1/admin/users
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "New User",
  "email": "user@example.com",
  "password": "password123",
  "phone": "+63 912 345 6789",
  "address": "Address",
  "role": "user"
}
```

#### Update User
```http
PUT /api/v1/admin/users/{id}
Authorization: Bearer {admin_token}
```

#### Delete User
```http
DELETE /api/v1/admin/users/{id}
Authorization: Bearer {admin_token}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Server Error

## File Uploads

Report photos are stored in `storage/app/public/reports/` and are accessible via:
```
http://127.0.0.1:8000/storage/reports/{filename}
```

The API returns the full URL in the `photo` field of report responses.

