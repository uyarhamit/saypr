# Saypr Case: Tutor Booking API

This is a backend application developed as a technical case for Saypr. It provides a RESTful API for managing tutors, students, and lesson bookings using **NestJS**, **Prisma**, and **SQLite**.

# Part A Answers
 - Laravel has 2 routes. They help to create booking and return availability of tutor by given date for work hours.
 - For startdate and andDate should check if date are valid and endDate comes after startDate.
 - Overlap controlling query missing booking status. And also query is too confused. Only →where(’start_time’, ‘<’, $end)→where(’end_time’, ‘>’, $start)→exists(); will be enough and we should add status=’confirmed’ also.
 - Tutor daily booking duration limit control query is missing status control too “status=’confirmed’”.
 - For ergunt time diff it check lower than 24. But if date before today it means diffInHours will be < 0. It should control $urgent > 0 and $urgent <= 24.

## 🚀 Tech Stack

- **Framework:** [NestJS](https://nestjs.com/) (TypeScript)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Database:** SQLite
- **Documentation:** [Swagger/OpenAPI](https://swagger.io/)
- **Validation:** Class-validator & Class-transformer
- **Testing:** Jest

## ✨ Features

- **Tutor Management:** Create, update, and manage tutor profiles.
- **Student Management:** Manage student information.
- **Booking System:**
  - Create lesson bookings between students and tutors.
  - Check tutor availability for specific dates.
  - Support for urgent bookings.
  - Automatic duration calculation and status management.
- **Validation:** Global validation pipes for robust data handling.
- **API Documentation:** Integrated Swagger UI for easy endpoint exploration.

## 🛠 Installation

Follow these steps to set up the project locally:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd saypr-case
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a .env file:**
   Copy the `.env.example` file to a new file named `.env` and update the environment variables as needed.

4. **Database Setup (Prisma):**
   The project uses SQLite, so no external database installation is required.
   ```bash
   # Run migrations
   npx prisma migrate dev
   
   # Generate Prisma Client
   npx prisma generate
   ```

## 🏃 Running the App

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The application will be available at: `http://localhost:8080/api`

## 📖 API Documentation

Once the application is running, you can access the interactive Swagger documentation at:

🔗 **[http://localhost:8080/swagger](http://localhost:8080/swagger)**

## 🧪 Testing

```bash
# Run unit tests
npm run test

test generated for tutors.controller.spec.ts
npm run test -- --testPathPattern=tutors.controller.spec.ts

# Run e2e tests
npm run test:e2e

# Test coverage
npm run test:cov
```

---
*Developed for the Saypr Work Case.*
