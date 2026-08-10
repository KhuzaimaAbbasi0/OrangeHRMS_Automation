# OrangeHRM Demo — Priority Test Cases

Site explored: https://opensource-demo.orangehrmlive.com (OrangeHRM OS 5.9, public shared demo)

Priority key:
- **P1 (Critical)** — core happy path or a check that would block real usage if broken. Automate first.
- **P2 (High)** — important validation/edge case, automate next.
- **P3 (Medium)** — good coverage, lower risk if delayed.

Note: this is a shared public demo database — many test cases below intentionally avoid pinning to specific literal records (employee names, etc.) for the same reason documented in `Pages/admin.js`: other people's automated runs constantly add/edit/delete data here.

---

## 1. Login (`/auth/login`)
*Status: automated — see `cypress/e2e/login.cy.js`*

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Valid credentials log in and land on Dashboard | Positive |
| 2 | P1 | Invalid credentials show "Invalid credentials" | Negative |
| 3 | P1 | Empty submit shows "Required" on both fields | Negative |
| 4 | P2 | Password field is masked (`type=password`) | Positive |
| 5 | P2 | Forgot Password → valid username shows confirmation | Positive |
| 6 | P2 | Forgot Password → empty username shows "Required" | Negative |
| 7 | P3 | Forgot Password → Cancel returns to Login | Positive |

---

## 2. Dashboard (`/dashboard/index`)
Widgets: Time at Work, My Actions, Quick Launch, Buzz Latest Posts, Employees on Leave Today, Employee Distribution (Sub Unit / Location).

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Dashboard loads after login with all widget containers present | Positive |
| 2 | P1 | Each Quick Launch tile (Assign Leave, Leave List, Timesheets, Apply Leave, My Leave, My Timesheet) navigates to the correct module | Positive |
| 3 | P2 | Time at Work widget reflects punch in/out state | Positive |
| 4 | P2 | Employee Distribution charts render without JS errors for both Sub Unit and Location views | Positive |
| 5 | P3 | Buzz Latest Posts widget shows the same content as the Buzz module's feed | Positive |

---

## 3. Admin — User Management → Users (`/admin/viewSystemUsers`)
*Status: automated — see `cypress/e2e/admin.cy.js`*

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Add User with valid data succeeds and appears in search results | Positive |
| 2 | P1 | Add User with empty required fields shows validation errors | Negative |
| 3 | P1 | Add User with an already-existing username shows "Already exists" | Negative |
| 4 | P2 | Search by existing username returns a matching record | Positive |
| 5 | P2 | Search by non-existent username shows "No Records Found" | Negative |
| 6 | P3 | Reset button clears the search filters | Positive |

## 3b. Admin — other tabs (Job, Organization, Qualifications, Nationalities, Corporate Branding, Configuration)
*Not yet explored in depth; flagging as follow-up scope.*

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P2 | Job Titles: add a new job title and confirm it's selectable elsewhere (e.g. Add Employee) | Positive |
| 2 | P2 | Organization → General Information displays and saves company details | Positive |
| 3 | P3 | Qualifications → Skills/Education/Languages CRUD | Positive/Negative |

---

## 4. PIM (`/pim/viewPimModule`)

### 4a. Employee List
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Search by Employee Name returns matching employee(s) | Positive |
| 2 | P1 | Search with no matches shows "No Records Found" | Negative |
| 3 | P2 | "Include" filter (Current / Past / All Employees) changes result set | Positive |
| 4 | P2 | Employment Status and Sub Unit filters narrow results correctly | Positive |
| 5 | P3 | Reset clears all filters back to default | Positive |

### 4b. Add Employee
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Add Employee with First/Last Name only succeeds (Middle Name and photo optional) | Positive |
| 2 | P1 | Submitting with First/Last Name empty shows "Required" | Negative |
| 3 | P2 | "Create Login Details" toggle reveals username/password fields, and a valid combination creates a login-enabled employee | Positive |
| 4 | P2 | Employee Id auto-populates and is editable; duplicate Employee Id is rejected | Negative |
| 5 | P3 | Uploading a photo over 1MB or in an unsupported format is rejected | Negative |

### 4c. Employee profile tabs (Personal Details, Job, Salary, Contact, Emergency Contacts, Dependents, Immigration, Report-to, Qualifications, Memberships)
*Same tab set as My Info — see section 6.*

---

## 5. Leave (`/leave/viewLeaveModule`)

### 5a. Apply Leave
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Applying for a valid leave type/date range succeeds | Positive |
| 2 | P1 | Applying with an end date before the start date is rejected | Negative |
| 3 | P2 | Applying for a date range exceeding available entitlement is rejected/flagged | Negative |
| 4 | P3 | Comment field accepts and persists free text | Positive |

### 5b. My Leave / Leave List
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | My Leave shows the current user's own submitted leave requests | Positive |
| 2 | P1 | Leave List (admin) search by date range and status returns correct results | Positive |
| 3 | P2 | Leave List search with a future date range and no matching data shows empty state | Negative |

### 5c. Assign Leave
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Assigning leave to a valid employee for a valid date succeeds | Positive |
| 2 | P2 | Assigning leave without selecting an employee shows "Required" | Negative |

---

## 6. My Info / Employee Profile (`/pim/viewMyDetails`, and per-employee in PIM)

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Personal Details loads pre-filled with the logged-in user's data | Positive |
| 2 | P1 | Editing and saving Personal Details persists the change on reload | Positive |
| 3 | P2 | Required fields (First Name, Last Name) cannot be cleared and saved | Negative |
| 4 | P2 | Adding an Emergency Contact / Dependent with valid data succeeds | Positive |
| 5 | P3 | Job tab reflects the employee's current job title/sub unit set via Admin or PIM | Positive |
| 6 | P3 | Switching between profile tabs (Contact, Emergency, Dependents, Immigration, Qualifications, Memberships) preserves the selected employee context | Positive |

---

## 7. Time (`/time/viewTimeModule`)

### 7a. Timesheets
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Selecting an employee and viewing their timesheet loads the correct period | Positive |
| 2 | P1 | Submitting hours for a valid entry saves correctly | Positive |
| 3 | P2 | Submitting a timesheet with no employee selected shows "Required" | Negative |
| 4 | P2 | "Timesheets Pending Action" list reflects unsubmitted/unapproved timesheets | Positive |

### 7b. Attendance / Reports / Project Info
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P2 | Punch In then Punch Out records an attendance entry with correct timestamps | Positive |
| 2 | P3 | Reports tab generates a report for a valid date range | Positive |
| 3 | P3 | Project Info lists existing projects and allows adding a new one | Positive |

---

## 8. Recruitment (`/recruitment/viewRecruitmentModule`)

### 8a. Candidates
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Adding a candidate with valid required fields (name, vacancy, resume optional) succeeds | Positive |
| 2 | P1 | Adding a candidate with a duplicate email is rejected | Negative |
| 3 | P2 | Search Candidates by name/vacancy/status returns correct results | Positive |
| 4 | P2 | Changing a candidate's status (e.g. Shortlisted → Interview Scheduled) updates and persists | Positive |

### 8b. Vacancies
| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Adding a vacancy with valid data succeeds and appears in the list | Positive |
| 2 | P2 | Adding a vacancy with missing required fields shows validation errors | Negative |
| 3 | P3 | Deactivating a vacancy removes it from the active vacancy dropdown when adding candidates | Positive |

---

## 9. Performance (`/performance/viewPerformanceModule`)

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Manage Reviews list loads and displays existing reviews | Positive |
| 2 | P2 | Searching reviews by employee/status/date range returns correct results | Positive |
| 3 | P2 | Creating a new review with a valid employee and review period succeeds | Positive |
| 4 | P3 | Configure → Tracker/KPI settings can be viewed (and edited, if in scope) | Positive |

---

## 10. Directory (`/directory/viewDirectory`)
Read-only employee lookup — no add/edit.

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Searching by Employee Name returns matching employee card(s) with job title/location | Positive |
| 2 | P2 | Searching by Job Title or Location filters results correctly | Positive |
| 3 | P2 | Search with no matches shows an empty state, not an error | Negative |
| 4 | P3 | Directory contains no Add/Edit/Delete controls (read-only by design) | Negative (absence check) |

---

## 11. Maintenance (`/maintenance/viewMaintenanceModule`)
**Destructive module** — gated behind a password re-confirmation prompt. Automated tests here need care: never actually execute a purge against shared data.

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Accessing Maintenance prompts for password re-confirmation before entry | Positive |
| 2 | P1 | An incorrect password on the re-confirmation prompt is rejected | Negative |
| 3 | P2 | Purge Employee Records search only returns Past (terminated) employees, never current ones | Negative (safety check) |
| 4 | P3 | Access Records tab lists login/access history for audit purposes | Positive |

*Recommendation: cover #1–#3 via UI checks only (never confirm an actual purge) to avoid destroying shared demo data.*

---

## 12. Claim (`/claim/viewClaimModule`)

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Submitting a claim with a valid event, currency, and amount succeeds | Positive |
| 2 | P1 | Submitting a claim with no expense lines added is rejected | Negative |
| 3 | P2 | My Claims shows the current user's submitted claims with correct status | Positive |
| 4 | P2 | Employee Claims (admin) search by employee/status/date range returns correct results | Positive |
| 5 | P3 | Assign Claim to a valid employee succeeds | Positive |

---

## 13. Buzz (`/buzz/viewBuzz`)

| # | Priority | Test Case | Type |
|---|----------|-----------|------|
| 1 | P1 | Posting valid text creates a new post visible at the top of the feed | Positive |
| 2 | P2 | Posting empty content is rejected (Post button disabled or no-op) | Negative |
| 3 | P2 | Liking a post increments the like count; unliking decrements it | Positive |
| 4 | P2 | Commenting on a post adds the comment and displays it under the post | Positive |
| 5 | P3 | Filtering by Most Recent / Most Liked / Most Commented changes feed order correctly | Positive |

---

## Suggested automation order

1. ~~Login~~ and ~~Admin → Users~~ — done.
2. PIM (Employee List + Add Employee) — highest-traffic module after Admin.
3. Leave (Apply / Assign / List) — common daily-use flow.
4. My Info / Employee Profile — shared tab structure with PIM.
5. Time, Claim, Recruitment — similar CRUD-plus-search pattern, can reuse the same Page Object conventions already established.
6. Directory, Dashboard, Buzz, Performance — lower risk, mostly read-only or social features.
7. Maintenance last, and only the non-destructive checks (#1–#3 above).
