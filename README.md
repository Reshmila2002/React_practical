# React practical

Assignment 03 - React Practical Exercises

Student number: **PS/2022/107**

Completed React + TypeScript + Vite project for all nine supplied lessons. Earlier examples remain accessible separately; the root route contains the final employee CRUD application.

## Run

Install Node.js 22.12 or newer, then open a terminal in this folder:

```powershell
npm install
npm run dev
```

Keep the terminal running. Open **http://localhost:5173** in Chrome or Edge. One command starts the frontend on 5173 and REST API on 8080. Press Ctrl+C to stop both. If a port is occupied, stop the other application first.

Every browser tab title is `PS/2022/107 | React Practical`. Keep it visible in every submission screenshot.

## Lesson outputs

- `/lessons/1`: Lesson8.pdf - HelloWorld, JSX, Vite and TypeScript.
- `/lessons/2`: Part02 - Bootstrap, fragments, map/keys, empty list, click logs, independent state, props and callback.
- `/lessons/3`: Part03 - children through Hi, warning alert, browser dialog, dismiss/restore. React Developer Tools inspection is a manual browser step.
- `/lessons/4`: Part04 - original dummy employee table.
- `/lessons/5`: Part05 - header/footer and Axios GET using useEffect/useState.
- `/lessons/6`, `/`, `/employees`: Part06 - BrowserRouter list and portal routes.
- `/lessons/7`, `/lessons/7/add-employee`: Part07 - controlled inputs, console-only submit and navigation.
- `/lessons/8`, `/add-employee`: Part08 - validation, POST and return to list.
- `/lessons/9`, `/update-employee/:id`, `/`: Part09 - GET by ID, prefilled shared form, PUT, DELETE and state updates.
- `/report`: attach screenshots in order and print one PDF.

## Included backend

The PDFs refer to a backend at `http://localhost:8080/api/employees`, with Spring Boot CORS examples, but no backend project was supplied. This folder includes a **Node.js HTTP REST backend**, not Spring Boot. It uses actual HTTP requests and stores records in `server/data/employees.json`. If your lecturer requires your earlier Spring Boot/database backend, run that instead of the included API and start only the frontend with `npm run dev:frontend`.

Supported methods: GET collection, POST collection, GET `/ID`, PUT `/ID`, DELETE `/ID`. CORS allows local frontend origins. Axios methods are in `src/services/EmployeeService.ts`. To change the API URL, copy `.env.example` to `.env.local`, edit it and restart Vite. There is no mock or localStorage fallback.

Seed records match the PDFs: Sandip Perera, Navod Gunasinghe and Amara Senarath. Changes survive server restarts. To reset, stop the API, delete only `server/data/employees.json`, and restart.

## Screenshots and PDF

Follow [SCREENSHOTS.md](SCREENSHOTS.md) for all 19 captures. Use **Win+Shift+S** to capture the whole browser window including the tab title and address bar. Webpage-only screenshots omit the tab title required by the assignment.

After capturing, open `/report` in a separate tab. Enter your name, attach all 19 images and click **Print / Save as PDF**. Use A4 landscape, background graphics on, browser print headers/footers off. Preview all pages. Attachments are kept only in memory, so keep your image files and avoid reloading or leaving the report tab.

The submission PDF requires your actual execution screenshots; collect them before making the final PDF.

## GitHub

This project is in the `React practical` folder and was cloned from `Reshmila2002/Lab-10`. The requested GitHub repository name is `React-practical`; its online rename requires GitHub sign-in. All completed code is directly in the project root. If using another clone, copy the project files into its root. Exclude `.git`, `node_modules`, `dist`, `tmp` and `server/data`.

Review the files in GitHub Desktop or VS Code Source Control, commit and push to origin. GitHub stores the code; it does not run the backend automatically. Run locally for the screenshots. No commit, push or deployment has been performed by the assistant.

## Verification

```powershell
npm run build
npm run test:api
```

`src/components` holds reusable lesson components. `src/LessonPage.tsx` preserves earlier examples. `src/lessons.ts` defines lessons and screenshot instructions. `src/Report.tsx` builds the printable report. `server` provides the API, and `tests` verifies CRUD, validation, CORS and restart persistence.

Corrections to the snippets include consistent folder casing, navigation inside the router, explicit validation, visible API errors, and a footer below the content. React state handles alert dismissal rather than Bootstrap removing React-managed DOM. Bootstrap CSS is imported in `main.tsx`.

Reference documentation: [Vite guide](https://vite.dev/guide/) and [React Router routing](https://reactrouter.com/start/declarative/routing).
