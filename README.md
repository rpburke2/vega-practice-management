# VEGA — Practice Management Platform

**[View Live Demo](https://vega-practice-management.vercel.app/)**

**Your practice, in sync.**

VEGA is an interactive practice management application concept designed for independent physical therapy practices.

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
A centralized overview of practice activity, operational metrics, and items requiring attention. Dashboard information reflects shared application state.

### Patient Management
An administrative patient directory with searchable fictional patient records, individual patient profiles, and a functional new patient workflow.

### Appointment Coordination
An interactive scheduling workspace featuring a weekly calendar, 15-minute scheduling increments, physician filtering, and appointment creation, editing, and cancellation.

### Referral Management
A referral pipeline for tracking incoming referrals, updating referral statuses, and managing new referral submissions. Referral information is shared across relevant application workspaces.

### Task Management
An interactive task workspace with task tracking, priorities, categories, filtering, completion tracking, and status summaries.

### Ask VEGA — AI Assistant
An administrative assistant demonstration that uses predefined application logic and fictional practice data to answer operational questions, summarize records, and identify items requiring attention.

### Reports & Settings
Placeholder workspaces reserved for future development. Both currently display a coming-soon message and do not contain implemented reporting or configuration functionality.

## Technology Stack

**Current implementation**

- React 19
- TypeScript
- Vite
- CSS
- Client-side application state
- ESLint

**Planned production architecture**

- Supabase
- PostgreSQL
- Supabase Authentication
- Row Level Security (RLS)
- Vercel deployment

The planned production technologies represent architectural direction, not currently connected services.

## Application Architecture

VEGA uses a modular frontend architecture that separates application composition, shared components, feature-specific functionality, and sample data.

```text
src/
├── app/
│   └── AppShell.tsx
├── components/
│   ├── layout/
│   │   ├── NotificationPanel.tsx
│   │   ├── PageFooter.tsx
│   │   ├── Sidebar.tsx
│   │   └── Topbar.tsx
│   └── ui/
│       ├── ComingSoonPage.tsx
│       └── PageHeader.tsx
├── data/
│   ├── appointments.ts
│   ├── patients.ts
│   ├── physicians.ts
│   ├── referrals.ts
│   └── tasks.ts
├── features/
│   ├── assistant/
│   │   └── AssistantPage.tsx
│   ├── dashboard/
│   │   └── DashboardPage.tsx
│   ├── patients/
│   │   ├── NewPatientForm.tsx
│   │   └── PatientsPage.tsx
│   ├── referrals/
│   │   ├── NewReferralForm.tsx
│   │   └── ReferralsPage.tsx
│   ├── schedule/
│   │   └── SchedulePage.tsx
│   └── tasks/
│       └── TasksPage.tsx
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

### Architecture & Implementation

The current application is an interactive frontend demonstration using fictional sample data and client-side application state.

`App.tsx` coordinates application-level state and navigation, while `AppShell.tsx` composes the shared application layout.

Feature-specific pages are organized into dedicated directories, shared layout and UI components are maintained separately, and sample records are centralized in the data directory.

This structure improves maintainability and provides a foundation for future development without introducing unnecessary backend complexity into the current portfolio project.

### Backend Planning

Potential future backend capabilities include:

- Relational database design and schema
- User authentication and session management
- Practice-level user access and permissions
- Persistent patient, appointment, referral, and task records
- Database access policies and Row Level Security
- Environment configuration and deployment
- External AI service integration

Live database connectivity, authentication, persistent storage, and production integrations are intentionally outside the scope of the current implementation.

## AI Assistant Scope

Ask VEGA demonstrates an administrative assistant experience using predefined application logic and fictional practice data.

It explores how AI-assisted insights could help practice managers understand operational activity and identify potential next steps.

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

Generate a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Code Quality

Run ESLint:

```bash
npm run lint
```

## Development & Quality Checks

The current frontend implementation has undergone:

- Functional testing across implemented application modules
- Navigation and workflow verification
- Appointment scheduling and time-increment validation
- Patient and referral form testing
- Shared application state verification
- Task interaction and completion testing
- Sidebar collapse and expansion testing
- Notification panel interaction testing
- Tablet responsiveness testing
- TypeScript compilation and production build verification
- ESLint validation

## Project Goals

VEGA was developed to demonstrate:

- Translating operational problems into product functionality
- Designing cohesive application workflows
- Building interactive interfaces with React and TypeScript
- Organizing a frontend application using modular architecture
- Managing shared application state
- Planning relational data models and backend integrations
- Exploring AI-assisted administrative experiences
- Documenting technical decisions and implementation boundaries
- Preparing a frontend application for future deployment and expansion

## Development Status

The interactive frontend implementation and modular file-structure migration are complete, pending final documentation and regression verification.

Implemented workflows include patient management, appointment scheduling, referral management, task management, dashboard activity, and the Ask VEGA assistant demonstration.

Reports and Settings remain intentional coming-soon placeholders.

The application has passed functional testing, tablet responsiveness checks, TypeScript compilation, ESLint validation, and production build verification during the current review.

Backend infrastructure, authentication, persistent data storage, and production integrations remain intentionally unimplemented.

---

**VEGA — Your practice, in sync.**