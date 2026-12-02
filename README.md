# VEGA — Practice Management Platform

**Your practice, in sync.**

VEGA is a practice operations and administrative management platform concept designed for independent physical therapy practices.

The project explores how everyday practice workflows can be brought together in one organized workspace, helping practice managers coordinate patients, appointments, referrals, and administrative tasks.

## Project Overview

Independent physical therapy practices often rely on disconnected tools, spreadsheets, and manual processes to manage daily operations.

VEGA explores a more unified approach through a modern administrative workspace built around the people and processes that keep a practice running.

This is a portfolio project built to demonstrate product thinking, interface design, frontend development, application architecture, and technical planning.

## Core Modules

### Dashboard
A centralized overview of practice activity, operational metrics, and items requiring attention.

### Patient Management
An administrative patient directory with searchable fictional patient records.

### Appointment Coordination
A weekly scheduling workspace for viewing and coordinating appointments.

### Referral Management
A referral pipeline for tracking incoming referrals and their administrative progress.

### Task Management
An interactive task workspace with priorities, categories, filtering, completion tracking, and status summaries.

### AI Assistant & Insights
An administrative assistant concept that summarizes sample operational records, identifies items requiring attention, and suggests next steps.

## Technology Stack

**Current implementation**
- React
- TypeScript
- Vite
- CSS
- JavaScript application state

**Planned production architecture**
- Supabase
- PostgreSQL
- Supabase Authentication
- Row Level Security (RLS)
- Vercel deployment

The planned production technologies are architectural targets, not currently connected services.

## Application Architecture & Implementation Status

VEGA currently operates as an interactive frontend demonstration using fictional sample data and local application state.

The repository is intended to document the architecture and implementation approach required to extend the application into a connected full-stack system.

Planned backend capabilities include:

- Relational database design and schema
- User authentication and session management
- Practice-level user access and permissions
- Persistent patient, appointment, referral, and task records
- Database access policies and Row Level Security
- Environment configuration and deployment

Live database connectivity, authentication, and production integrations are intentionally not activated.

The demo is designed to remain accessible without requiring external service credentials.

## Demo Data & Privacy

All records displayed in the application are fictional sample data.

VEGA is an administrative portfolio demonstration, not a clinical electronic health record system.

The application is not intended for storing real patient information or protected health information (PHI), and it is not represented as HIPAA compliant.

## Running Locally

### Prerequisites
- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/rpburke2/vega-practice-management.git
```

Navigate into the project:

```bash
cd vega-practice-management
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Goals

VEGA is being developed as a portfolio project to demonstrate:

- Translating operational problems into product functionality
- Designing cohesive application workflows
- Building interactive interfaces with React and TypeScript
- Managing shared application state
- Planning relational data models and backend integrations
- Documenting technical decisions and implementation boundaries

## Development Status

The interactive frontend includes the six core modules described above.

Additional development will focus on application refinement, reporting and settings, architectural documentation, and preparing the project for future backend integration.

---

**VEGA — Your practice, in sync.**