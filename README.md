<div align="center">

# 💬 Bloop.web

**A modern, real-time chat platform built with Next.js 16 and React 19**

[![CI](https://github.com/Bloop-com/Bloop.web/actions/workflows/ci.yml/badge.svg)](https://github.com/Bloop-com/Bloop.web/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)

</div>

---

## 📖 Overview

Bloop.web is a **Discord-inspired chat and collaboration platform** featuring:

- ⚡ **Real-time messaging** with optimistic UI updates
- 🎨 **Material Design 3** theming with dark/light modes
- 📱 **Responsive design** for desktop and mobile
- 🖼️ **Rich media support** — GIFs, stickers, file attachments
- 🔄 **Virtualized rendering** for smooth performance with large chat histories
- 🎯 **Modular architecture** using Clean Architecture + DDD patterns

---

## 🏗️ Architecture

Bloop.web follows a **Modular Monolith** architecture with Domain-Driven Design:

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                      │
│  (React Components - consume hooks, no direct data access)  │
├─────────────────────────────────────────────────────────────┤
│                    APPLICATION LAYER                        │
│  (Custom Hooks/Use Cases - useChatData, Zustand store)      │
├─────────────────────────────────────────────────────────────┤
│                   INFRASTRUCTURE LAYER                      │
│  (Repository, DTOs, Mappers, Realtime Adapters)             │
├─────────────────────────────────────────────────────────────┤
│                      DOMAIN LAYER                           │
│  (Entities, Value Objects, Zod Schemas - pure business)     │
└─────────────────────────────────────────────────────────────┘
```

### System Context

```mermaid
C4Context
    title System Context Diagram - Bloop.web

    Person(user, "User", "Discord-like chat user")
    
    System(bloop, "Bloop.web", "Real-time chat platform built with Next.js")
    
    System_Ext(socketio, "Socket.io Server", "Real-time message delivery")
    System_Ext(api, "REST API", "Backend services for CRUD operations")
    System_Ext(cdn, "CDN/Static", "Media storage for attachments, GIFs, stickers")

    Rel(user, bloop, "Uses", "HTTPS")
    Rel(bloop, socketio, "Real-time events", "WebSocket")
    Rel(bloop, api, "CRUD operations", "HTTPS/REST")
    Rel(bloop, cdn, "Load media", "HTTPS")
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or later
- **npm** 10.x or later
- **Docker** (optional, for containerized deployment)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Bloop-com/Bloop.web.git
cd Bloop.web

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your API keys

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Docker Deployment

```bash
# Build the Docker image
docker build -t bloop-web .

# Run the container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_KLIPY_API_KEY=your_key_here \
  -e NEXT_PUBLIC_USE_MOCK_SOCKET=true \
  bloop-web
```

### Running Tests

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

---

## 🔧 Environment Variables

Create a `.env.local` file based on `.env.local.example`:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_KLIPY_API_KEY` | ✅ Yes | API key for KLIPY GIF service |
| `NEXT_PUBLIC_USE_MOCK_SOCKET` | No | Enable mock WebSocket mode (`true`/`false`) |
| `NEXT_PUBLIC_WS_URL` | No | WebSocket server URL for real-time features |

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js 16 App Router
├── modules/                # DDD Bounded Contexts
│   ├── chat/              # Messaging, reactions, replies
│   ├── channel/           # Channel management
│   ├── server/            # Server/guild management
│   └── identity/          # User authentication
├── components/ui/         # Radix UI primitives
├── shared/infrastructure/ # Cross-cutting concerns
├── providers/             # React context providers
└── lib/                   # Utilities
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16, React 19 |
| **Language** | TypeScript 5.8 |
| **State (Server)** | TanStack Query 5 |
| **State (Client)** | Zustand 5 |
| **UI Components** | Radix UI + Tailwind CSS 4 |
| **Animation** | Framer Motion 12 |
| **Validation** | Zod 4 |
| **Realtime** | Socket.io Client |
| **Testing** | Vitest + Storybook |

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest tests |
| `npm run storybook` | Launch Storybook |

---

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on how to contribute.

---

## 📄 License

This project is proprietary. All rights reserved.