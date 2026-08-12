# 🎓 Student Dashboard

A responsive Student Dashboard application built with **React, TypeScript, Vite, and Tailwind CSS**.

This project was created as part of a Frontend Assessment. The application consumes student data from the JSONPlaceholder API and provides users with an intuitive interface to search, filter, sort, and view student information.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Installation](#1-installation)
- [Run Development Server](#2-run-development-server)
- [Production Build](#3-production-build)
- [Preview Production Build](#4-preview-production-build)
- [API](#-api)
- [Application Flow](#-application-flow)
- [Architecture Decisions](#-architecture-decisions)
- [Search and Filtering](#-search-and-filtering)
- [Sorting](#-sorting)
- [Loading State](#-loading-state)
- [Error Handling](#-error-handling)
- [Empty State](#-empty-state)
- [Responsive Design](#-responsive-design)
- [Assumptions](#-assumptions)
- [Trade-offs](#-trade-offs)
- [Testing Checklist](#-testing-checklist)
- [Assessment Requirements](#-assessment-requirements)
- [Bonus Features](#-bonus-features)
- [Time Spent](#-time-spent)
- [Screenshots](#-screenshots)
- [Live Demo](#-live-demo)
- [GitHub Repository](#-github-repository)
- [Author](#-author)
- [License](#-license)

---

# 📖 Overview

The Student Dashboard is a responsive frontend application that retrieves student information from an external API and displays it in a clean card-based dashboard.

The project includes a login screen followed by a dashboard where users can:

- View student information
- Search students
- Filter students by company
- Sort students by name
- Open complete student details
- Handle loading and API error states
- Handle empty search/filter results
- Use the application on mobile, tablet, and desktop

The assessment requires a responsive Student Dashboard that consumes data from an API and provides an intuitive user experience. 

---

# ✨ Features

## 🔐 Login Screen

The application provides a simple login screen with:

- Email field
- Password field
- Required-field validation
- Email format validation
- Client-side validation
- Navigation to the Dashboard after successful validation

No backend authentication is required for the assessment.

---

## 👨‍🎓 Student Dashboard

Student data is fetched from the JSONPlaceholder API.

Each student is displayed as a card containing:

- Name
- Email
- Phone
- Website
- Company

---

## 🔎 Search

The dashboard provides instant search functionality.

Users can search by:

- Student name
- Student email

Search is case-insensitive.

Example:

```text
Search: john
