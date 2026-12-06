# Screenshot checklist - PS/2022/107

Run `npm run dev` and open http://localhost:5173. Every screenshot must include the browser tab title **PS/2022/107 | React Practical** and address bar. Expand the tab if the student number is truncated. Use Win+Shift+S to capture the browser window and save the image.

Lesson8.pdf is the first React lesson; the remaining eight attachments are Parts02-09.

## Lesson 1 - Hello World

1. `01-hello-world.png`: Open `/lessons/1`; capture Hello World!.

## Lesson 2 - Lists, events, state and props

2. `02-city-state.png`: Open `/lessons/2`. Select Kandy in the first list and Galle in the second. Capture both selections, parent callback message and empty-list output.
3. `03-city-console.png`: Open F12 > Console; click Colombo. Capture City index and Selected city logs with the lists visible.

## Lesson 3 - Children and alerts

4. `04-children-alert.png`: Open `/lessons/3`; capture the warning alert with heading, paragraph and close button.
5. `05-browser-dialog.png`: Click the close button; capture the browser dialog before pressing OK.
6. `06-dismissed-alert.png`: Press OK; capture the dismissed message.
7. `07-react-devtools.png`: Click Show alert again. Install React Developer Tools if needed. Open F12 > Components, select Hi, and capture its children/props with the app visible.

## Lesson 4 - Dummy data

8. `08-dummy-employees.png`: Open `/lessons/4`; capture the original three employees.

## Lesson 5 - Header, footer and GET API

9. `09-get-employees.png`: Open `/lessons/5`. Open F12 > Network > Fetch/XHR and reload. Capture the successful GET employees request with the employee table, header and footer. Adjust zoom slightly if needed while keeping text readable.

## Lesson 6 - Routing

10. `10-root-route.png`: Open `/`; capture the list with the root address visible.
11. `11-portal-route.png`: Open `/employees`; capture Welcome to the Employees Portal and the address.

## Lesson 7 - Controlled form

12. `12-controlled-form.png`: Open `/lessons/7/add-employee`. Enter Nimal, Silva, nimal@example.com and capture the filled form.
13. `13-console-submit.png`: Enable Preserve log in Console; submit. Capture the logged object and returned lesson page. This lesson does not save an API record.

## Lesson 8 - Validation and POST

14. `14-validation.png`: Open `/add-employee`; submit empty fields. Capture All fields are required!.
15. `15-post-request.png`: Enable Preserve log in Network. Fill Nimal, Silva, nimal@example.com and submit. Select POST employees > Headers; capture method POST, status 201 and the returned list.
16. `16-added-employee.png`: Capture the Nimal Silva row and success message. Reload afterwards to verify persistence.

## Lesson 9 - Update and delete

17. `17-prefilled-update.png`: Click Update on Nimal; capture the prefilled form and `/update-employee/ID` address.
18. `18-updated-employee.png`: Change Nimal to Nimal Updated. Keep Network Preserve log on; submit and select PUT request > Headers. Capture status 200 and the updated list row.
19. `19-deleted-employee.png`: Delete only the Nimal Updated test row. Select DELETE request > Headers; capture status 200, success message and remaining rows.

## Make one PDF

Open `/report` in a new tab. Enter your name and attach images 01-19 in their matching slots. Click Print / Save as PDF. Use A4 landscape, background graphics on and print headers/footers off. Preview all 20 pages (cover + 19 screenshots). Check readability, clipping and the student number inside every browser screenshot.

Save as `PS_2022_107_Assignment03_React.pdf`. Keep the original images. Submit through the Assignment 03 submission box. The supplied assignment screenshot lists the deadline as 16 December 2026 at 12:00 AM.
