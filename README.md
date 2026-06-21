# QueryHub

A full-stack Stack Overflow–inspired Q&A platform built with Next.js, Appwrite, and Zustand.

QueryHub allows users to create accounts, ask technical questions, post answers, vote on content, and build a knowledge-sharing community.

---

## Features

### Authentication

* User Signup
* User Login
* User Logout
* Session Persistence
* Protected User State

### Question System

* Create Questions
* View Questions
* Tag-Based Organization
* Latest Questions Feed

### State Management

* Global Authentication State using Zustand
* User Session Restoration
* Centralized Store Architecture

### Database Management

* Appwrite Database Integration
* User Collection
* Questions Collection
* Answers Collection
* Votes Collection

### Clean Architecture

* Service Layer Pattern
* Reusable Appwrite Configuration
* Zustand-Based State Management
* Modular Folder Structure

---

## Tech Stack

### Frontend

* Next.js
* React
* JavaScript
* CSS / Tailwind CSS

### Backend Services

* Appwrite

### State Management

* Zustand

### Authentication

* Appwrite Authentication

### Database

* Appwrite Database

---

## Project Structure

```bash
queryhub/
│
├── src/
│   ├── app/
│   │   ├── page.js
│   │   ├── login/
│   │   ├── signup/
│   │   ├── ask/
│   │   └── test/
│   │
│   ├── lib/
│   │   └── appwriteAuth.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   └── questionService.js
│   │
│   ├── store/
│   │   └── authStore.js
│   │
│   ├── providers/
│   │   └── AuthProvider.js
│   │
│   └── components/
│
├── scripts/
│
├── public/
│
└── .env.local
```

---

## Database Collections

### Users

| Field     | Type   |
| --------- | ------ |
| userId    | String |
| name      | String |
| email     | String |
| createdAt | String |

### Questions

| Field        | Type     |
| ------------ | -------- |
| title        | String   |
| description  | String   |
| userId       | String   |
| tags         | String[] |
| votes        | Integer  |
| answersCount | Integer  |
| createdAt    | String   |

### Answers

| Field      | Type    |
| ---------- | ------- |
| questionId | String  |
| userId     | String  |
| content    | String  |
| votes      | Integer |
| isAccepted | Boolean |

### Votes

| Field      | Type   |
| ---------- | ------ |
| userId     | String |
| targetId   | String |
| targetType | String |
| voteType   | String |

---

## Environment Variables

Create a `.env.local` file in the root directory.

```env
NEXT_PUBLIC_APPWRITE_ENDPOINT=
NEXT_PUBLIC_APPWRITE_PROJECT_ID=
NEXT_PUBLIC_APPWRITE_DATABASE_ID=

NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID=
NEXT_PUBLIC_APPWRITE_QUESTIONS_COLLECTION_ID=
NEXT_PUBLIC_APPWRITE_ANSWERS_COLLECTION_ID=
NEXT_PUBLIC_APPWRITE_VOTES_COLLECTION_ID=
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/queryhub.git
```

Navigate to the project:

```bash
cd queryhub
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## Current Progress

### Completed

* Project Setup
* Appwrite Integration
* Authentication System
* Zustand State Management
* Auth Provider
* User Database Sync
* Session Restoration
* Minimal Testing Interface

### In Progress

* Question Creation
* Question Feed
* Question Details Page

### Planned Features

* Answer System
* Voting System
* Accepted Answers
* User Profiles
* Reputation System
* Search Functionality
* Tag Filtering
* Rich Text Editor
* Notifications
* AI-Powered Duplicate Question Detection

---

## Learning Objectives

This project is being built to gain practical experience in:

* Full Stack Development
* Next.js App Router
* Appwrite Backend Services
* State Management with Zustand
* Database Design
* Authentication Workflows
* Scalable Application Architecture

---

## Future Roadmap

### Phase 1

* Authentication
* Questions CRUD

### Phase 2

* Answers System
* Voting System

### Phase 3

* Reputation System
* User Profiles

### Phase 4

* Advanced Search
* AI Features
* Performance Optimization

---

## Author

**Deekshith Shetty**

Computer Science Engineering Student

St Joseph Engineering College, Mangaluru

---

## License

This project is created for learning, portfolio development, and educational purposes.
