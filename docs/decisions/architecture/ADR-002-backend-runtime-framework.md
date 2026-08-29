# ADR-002 — Backend Language & Runtime Framework: TypeScript on Node.js (NestJS)

## Status

**Accepted** (Formal Decision: `D-070`)

## Context

The Duggu backend requires a robust, type-safe, and modular application framework capable of implementing the Modular Monolith architecture, generating typed OpenAPI contracts, validating request payloads, executing WebSocket event gateways, and processing background queues.

The frontend applications (Buyer, Vendor, Rider) are built in React Native (TypeScript), and the Admin web portal is built in React (TypeScript).

We evaluated the following backend framework and runtime candidates:
1. **TypeScript on Node.js with NestJS**
2. **TypeScript on Node.js with Fastify / Express**
3. **Go (Golang) with Gin / Fiber**
4. **Python with FastAPI / Django**

## Decision

We formally select **TypeScript 5.x** running on **Node.js (LTS)** using the **NestJS** framework for the Duggu backend.

Key characteristics:
1. **Architectural Modularity by Design:** NestJS provides native module encapsulation (`@Module`), dependency injection, controller-service layering, and lifecycle hooks that enforce clean domain boundaries.
2. **Full-Stack Type Alignment:** Shared DTOs, interfaces, and enums can be imported or generated directly across backend services, client adapters, and frontend applications.
3. **Automated OpenAPI / Swagger Generation:** NestJS's `@nestjs/swagger` decorators automatically compile typed OpenAPI 3.0 documentation directly from application code and DTO classes.
4. **Declarative Validation:** Seamless integration with `class-validator` and `class-transformer` guarantees fail-closed request validation across all endpoints.
5. **Ecosystem Integration:** Built-in first-class modules for WebSockets (`@nestjs/websockets`), Redis task queues (`@nestjs/bullmq`), and ORM integration (`nestjs-prisma`).

## Consequences

### Positive
- Unified language stack (TypeScript) across backend, mobile applications, and web admin portal.
- Enforced modular architecture prevents code drift and accidental circular dependencies.
- Fast onboarding and high code generation accuracy with AI coding assistants.
- Extensive ecosystem of production-grade libraries for payments, notifications, and telemetry.

### Negative / Trade-offs
- Node.js single-threaded event loop requires careful handling of CPU-intensive operations (mitigated by offloading heavy background tasks to BullMQ workers).
- NestJS introduces decorators and metadata overhead compared to minimalist frameworks like Fastify.

## Alternatives Considered

- **Fastify / Express (Raw Node.js):** Lacks structured dependency injection and out-of-the-box architectural conventions, placing the burden of architectural boundary enforcement entirely on developer discipline.
- **Go (Golang):** Offers exceptional concurrency and raw performance, but introduces a dual-language stack, duplicates DTO modeling between Go and TypeScript clients, and increases development time for initial CRUD/domain models.
- **Python (FastAPI):** Strong OpenAPI generation, but introduces dual-language friction and lacks the structured dependency injection container of NestJS.
