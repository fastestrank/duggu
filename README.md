# Duggu Delivery Platform

Internal product and engineering repository for a multi-vendor food, grocery, and hyperlocal delivery platform.

## Project Goal
Build one scalable commerce and delivery platform connecting:

- Customers
- Restaurants and stores
- Delivery riders
- Platform administrators

The initial product should support restaurant ordering and local grocery/general-store ordering without taking on full dark-store/quick-commerce complexity in V1.

## Source of Truth
This repository is the canonical project source of truth. Important decisions should not live only in chat.

Start here:

1. `AGENTS.md`
2. `docs/00-START-HERE.md`
3. `docs/PROGRESS.md`

## Current Direction

- Enatega Multi-Vendor is being used as the primary frontend/product reference and possible reusable UI foundation.
- Enatega's proprietary backend will not be treated as the core platform dependency.
- The backend will be owned by this project and designed around our product requirements.
- Customer, vendor, rider, and admin experiences will share one commerce and delivery domain.
- Restaurant and grocery behavior will be modeled as capabilities of the same platform rather than separate systems.

These are planning decisions, not permission to start implementation. Engineering work must follow approved specifications in this repository.
