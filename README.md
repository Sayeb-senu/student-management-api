# Student Management REST API

A REST API built with Node.js, Express.js, MongoDB and Mongoose.

## Project structure

```text
student-management-api/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── middleware/
│   ├── errorHandler.js
│   ├── notFound.js
│   └── requestLogger.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Requirements

- Node.js LTS
- MongoDB local server or MongoDB Atlas
- Postman

## Installation and setup

1. Clone this repository.
2. Open the project folder in your terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file by copying `.env.example`.
5. Set `MONGODB_URI` to your local MongoDB URI or MongoDB Atlas connection string.
6. Start the server:

   ```bash
   npm run dev
   ```

   Or run `npm start`.

The API runs at `http://localhost:5000` by default.

## Student API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Create a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Example POST request body

Select **Body → raw → JSON** in Postman:

```json
{
  "fullName": "Rahim Ahmed",
  "email": "rahim@example.com",
  "phoneNumber": "01712345678",
  "course": "BSc in Computer Science and Engineering",
  "department": "CSE",
  "semester": "8th",
  "address": "Dhaka, Bangladesh"
}
```

For an update request, send only the fields that need to change.

## Postman testing

Import `postman/Student-Management-API.postman_collection.json` into Postman. The collection includes Create, Get All, Get By ID, Update and Delete requests. Set the `studentId` collection variable to the `_id` returned by the Create Student request before testing the ID-based requests.

## Postman testing checklist

1. Send POST to `http://localhost:5000/api/students` with the example JSON.
2. Copy the returned `data._id`.
3. Test GET all students.
4. Test GET one student using the copied ID.
5. Test PUT using the same ID and a JSON body containing the changed fields.
6. Test DELETE using the same ID.
7. Try creating another student with the same email to test duplicate-email validation.
8. Try an unknown URL to test the 404 middleware.

All responses use a consistent `success` and `message` structure. Mongoose automatically creates `createdAt` and `updatedAt`.

## Notes

- The real `.env` file is excluded from Git. Never upload database credentials.
- Email is unique. MongoDB enforces uniqueness through a unique index; duplicate email requests return HTTP 409.
- Mongoose schema validation runs on create and update.
