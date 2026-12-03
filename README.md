# VEGA — Practice Management Platform


**[View Live Demo](https://vega-practice-management.vercel.app/)**

VEGA is an interactive practice management application concept built for independent physical therapy practices.

**Your practice, in sync.**

VEGA is a practice operations and administrative management platform concept designed for independent physical therapy practices.

The project explores how everyday practice workflows can be brought together in one organized workspace, helping practice managers coordinate patients, appointments, referrals, and administrative tasks.

VEGA is a portfolio project demonstrating product thinking, interface design, frontend development, application architecture, and technical planning.

## Project Overview

Independent physical therapy practices often rely on disconnected tools, spreadsheets, and manual processes to manage daily operations.

VEGA explores a more unified approach through a modern administrative workspace built around the people and processes that keep a practice running.

The application brings essential administrative workflows together through a cohesive interface designed to make practice operations easier to understand and coordinate.

## Application Screenshots

VEGA brings essential practice operations together in a unified administrative workspace.

### Dashboard

![VEGA Dashboard — Expanded Sidebar](public/screenshots/dashboard_1.png)

![VEGA Dashboard — Collapsed Sidebar](public/screenshots/dashboard_2.png)

### Application Modules

| Schedule | Patients |
|---|---|
| ![VEGA Schedule](public/screenshots/schedule.png) | ![VEGA Patients](public/screenshots/patients.png) |

| Referrals | Tasks |
|---|---|
| ![VEGA Referrals](public/screenshots/referrals.png) | ![VEGA Tasks](public/screenshots/tasks.png) |

### Reports & AI Assistant

| Reports | Ask VEGA |
|---|---|
| ![VEGA Reports](public/screenshots/reports.png) | ![Ask VEGA Assistant](public/screenshots/ask-vega.png) |

## Core Modules

### Dashboard
A centralized overview of practice activity, operational metrics, and items requiring attention.

### Patient Management
An administrative patient directory with searchable fictional patient records and individual patient profiles.

### Appointment Coordination
An interactive scheduling workspace for viewing, creating, editing, rescheduling, and managing appointments.

### Referral Management
A referral pipeline for tracking incoming referrals, assignments, and administrative progress.

### Task Management
An interactive task workspace with priorities, categories, filtering, completion tracking, and status summaries.

### Ask VEGA — AI Assistant
An administrative assistant concept that uses fictional practice data to answer operational questions, summarize records, identify items requiring attention, and suggest next steps.

### Reports & Analytics
A reporting workspace for reviewing practice activity, operational metrics, and performance indicators.

### Settings
An application configuration workspace for managing available practice and user-interface preferences.

## Technology Stack

**Current implementation**
- React
- TypeScript
- Vite
- JavaScript
- CSS
- Client-side application state

**Planned production architecture**
- Supabase
- PostgreSQL
- Supabase Authentication
- Row Level Security (RLS)
- Vercel deployment

The planned production technologies represent architectural direction, not currently connected services.

## Application Architecture & Implementation

VEGA currently operates as an interactive frontend demonstration using fictional sample data and client-side application state.

The application includes functional navigation, interactive forms, scheduling workflows, administrative record management, reporting interfaces, and an administrative AI assistant demonstration.

The project is structured with future full-stack development in mind.

Planned backend capabilities include:

- Relational database design and schema
- User authentication and session management
- Practice-level user access and permissions
- Persistent patient, appointment, referral, and task records
- Database access policies and Row Level Security
- Environment configuration and deployment
- External AI service integration

Live database connectivity, authentication, and production integrations are intentionally outside the scope of this project.

## AI Assistant Scope

Ask VEGA demonstrates an administrative assistant experience using predefined application logic and fictional practice data.

It is designed to explore how AI-assisted insights could help practice managers understand operational activity and identify potential next steps.

A live large language model integration and autonomous AI agent functionality are not currently implemented.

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

### Production Build

To generate a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Development & Quality Checks

The current frontend implementation has undergone:

- Functional testing across all application modules
- Navigation and workflow verification
- Appointment scheduling and time-increment validation
- Form and interaction testing
- Tablet responsiveness testing
- Production build verification

## Project Goals

VEGA was developed to demonstrate:

- Translating operational problems into product functionality
- Designing cohesive application workflows
- Building interactive interfaces with React and TypeScript
- Managing shared application state
- Planning relational data models and backend integrations
- Exploring AI-assisted administrative experiences
- Documenting technical decisions and implementation boundaries
- Preparing a frontend application for future deployment and expansion

## Development Status

The interactive frontend implementation is complete.

The project has passed its initial functional audit, tablet responsiveness checks, and production build verification.

Remaining portfolio preparation work includes public deployment, repository documentation refinement, and application screenshots.

Backend infrastructure, authentication, persistent data storage, and production integrations remain intentionally unimplemented.

---

**VEGA — Your practice, in sync.**