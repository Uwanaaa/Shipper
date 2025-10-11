# 🚢 Shipper — A robust shipping management system

**Shipper** is a scalable, secure backend system built with **NestJS**, **MongoDB**, **NodeJS** and **TypeScript**, following **Hexagonal Architecture** principles. It provides robust user authentication, clean separation of concerns, and a foundation for future expansion.

---

## 📦 Core Features

- 🔐 **Authentication Service**
  - User registration and login
  - Secure password hashing via Hasher Port
  - JWT-based authentication via TokenService Port

- 👤 **User Service**
  - User profile management
  - Role-based access control
  - Account activation/deactivation

- 📦 **Shipping Service** *(planned/optional)*
  - Shipment creation and tracking
  - Integration with external logistics APIs

- 🧾 **Notification Service**
  - Email and SMS notifications
  - Event-driven messaging architecture

---

## 🧰 Tech Stack

| Layer         | Technology        |
|---------------|-------------------|
| Framework     | NestJS            |
| Language      | TypeScript, NodeJS|
| Database      | MongoDB           |
| Auth          | JWT               |
| Architecture  | Hexagonal (Ports & Adapters) |

---

## 📁 Project Structure

src/
├── domain/                    # Core business logic
│   ├── entities/              # Domain entities (e.g., User, Shipment)
│   ├── value-objects/         # Validated, immutable value objects (e.g., EmailVO, PasswordVO)
│   ├── ports/                 # Interfaces for external services (e.g., Hasher, TokenService)
│
├── application/               # Use cases and application services
│   ├── use-cases/             # Business workflows (e.g., RegisterUser, LoginUser)
│
├── infrastructure/            # Implementations of ports
│   ├── services/              # External service adapters (e.g., BcryptHasher, JwtTokenService)
│   ├── repositories/          # Database access logic (e.g., MongoUserRepository)
│
├── presentation/              # API layer
│   ├── controllers/           # Route handlers (e.g., AuthController, UserController)
│   ├── validators/            # DTOs and input validation
│
├── shared/                    # Common utilities and constants
│   ├── utils/                 # Helper functions
│   ├── constants/             # Global constants and enums

---

## 🔐 Authentication Flow

1. Controller receives raw input via DTO
2. Converts input to Value Objects (`EmailVO`, `PasswordVO`)
3. Hashes password via `Hasher` port
4. Creates `User` entity
5. Saves user via `UserRepository`
6. Returns JWT token via `TokenService`

---

## 🧠 Design Principles

- **DTOs**: Used in controllers to receive raw input.
- **Value Objects**: Validate and encapsulate domain values.
- **Entities**: Represent core domain models like `User`, `Shipment`.
- **Ports**: Define interfaces for external services (e.g., `Hasher`, `TokenService`, `NotificationService`).
- **Adapters**: Implement those interfaces (e.g., `BcryptHasher`, `JwtTokenService`).

---

## 📦 Future Improvements

- Refresh tokens
- Admin dashboard
- Shipment tracking dashboard
- Webhooks for delivery updates
- Multi-tenant support

---


## 🧪 Running Locally

```bash
# Install dependencies
npm install

# Start the server
npm run start:dev
```

---

## 👨‍💻 Author

Built with ❤️ by **Unwana**

---

## 📄 License

This project is licensed under the **MIT License**.

---

## ⌨️ Contributing
This project is open for any suggestions for modification 🤗

