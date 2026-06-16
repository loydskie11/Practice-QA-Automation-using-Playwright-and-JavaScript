# Practice QA Automation

A personal laboratory repository dedicated to learning and practicing modern Software Quality Assurance (QA) and Automated Testing frameworks. This project specifically contains End-to-End (E2E) tests for the local RAG Governance application.

## Project Overview

This repository serves as a hands-on practice ground for UI validations, test assertions, and workflow automation using Playwright and JavaScript. The tests are configured to validate a full-stack local application (Frontend + FastAPI backend).

## Tech Stack and Tools

* Testing Framework: Playwright (Node.js)
* Scripting Language: JavaScript (ES6+)
* IDE: Visual Studio Code

## Prerequisites

To run these tests locally, ensure you have the following installed and set up:
1. Node.js installed on your machine.
2. Python and Uvicorn installed (for the FastAPI backend).
3. The main `rag-governance` project repository located adjacent to this folder.

## Installation

1. Clone this repository to your local machine.
2. Open a terminal in the root of this project and run:
   npm install
3. Install Playwright browsers:
   npx playwright install

## Project Structure Configuration

This Playwright configuration (`playwright.config.js`) is designed to optionally boot up your local development environment automatically. It expects the main project folder to be located exactly one directory level up and named `rag-governance`.

Expected Folder Structure:
/Projects
  /rag-governance (Main full-stack application)
  /practice-qa-automation (This testing repository)

## How to Run the Tests

### Option 1: Manual Server Start (Recommended for debugging backend issues)
1. Open the `rag-governance` project and start the frontend (`npm run dev`).
2. Open a terminal in `rag-governance/backend` and start the backend (`python -m uvicorn main:app --reload`).
3. Ensure the `webServer` block in `playwright.config.js` is commented out.
4. Run the tests from this repository.

### Option 2: Automated Server Start
Ensure the `webServer` block in `playwright.config.js` is active. Playwright will automatically step into the `rag-governance` folders and start both the frontend and backend before running tests.

## Execution Commands

Run all tests in headless mode (background):
npx playwright test

Run all tests with the Playwright UI (shows the browser visually):
npx playwright test --ui

Run a specific test file:
npx playwright test tests/login.spec.js
