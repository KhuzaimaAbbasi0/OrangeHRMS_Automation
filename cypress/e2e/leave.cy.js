// Critical (P1) test cases for Leave: assigning leave to an employee and
// searching the admin Leave List. See docs/TEST_CASES.md section 5.
//
// Note on scope: "Apply Leave" as the Admin account has no leave balance on
// this shared demo ("No Leave Types with Leave Balance"), so a positive
// Apply Leave case isn't reliably testable without complex entitlement setup
// that would itself depend on volatile shared data. Assign Leave exercises
// the same underlying leave-creation flow and doesn't have that problem, so
// it's used here instead, and its result is reused to drive the Leave List
// positive search case.
//
// Test order matters here: the "no results" search relies on this demo
// currently having zero leave records and searches with the default
// (unmodified) full-year date range rather than typing into the masked date
// fields, so it must run before the Assign Leave test creates a record
// within that same range.
//
// Known flakiness (documented rather than papered over, same as the
// password-reset test in login.cy.js): "assigning leave to a valid employee"
// depends on which employee the shared demo's autocomplete happens to return
// first for a broad search. Two independent issues can surface here that are
// data conditions on the shared demo, not bugs in this test: (1) the
// employee-autocomplete click occasionally doesn't register on the first
// try, the same intermittent race seen in Admin/PIM; (2) some employees'
// leave configuration hard-blocks any assignment at zero balance with no
// confirm dialog at all, while others allow the admin override this test
// relies on — which employee gets selected isn't controllable.
import LeavePage from "../../Pages/leave";
import loginPage from "../../Pages/login";

describe('Leave Module', () => {

// Captured from the Assign Leave test and reused by the Leave List search
// test. Declared outside beforeEach/it so it survives across tests in this
// file even though each test gets a fresh browser session.
let assignedEmployeeName;

beforeEach(() => {

    cy.visit(loginPage.selector.LoginUrl);
    loginPage.LoginCorrectly();
    loginPage.loginIsSuccessful();
});

    it('Verify that searching the Leave List with the default date range shows No Records Found', () => {

        LeavePage.NavigateToLeaveList()
        LeavePage.SearchLeaveListWithNoResults()
        LeavePage.VerifyNoRecordsFound()
    })

    it('Verify that assigning leave with empty required fields shows validation errors', () => {

        LeavePage.NavigateToAssignLeave()
        LeavePage.ClickAssignButton()
        LeavePage.VerifyAssignRequiredErrors()
    })

    it('Verify that assigning leave to a valid employee succeeds', () => {

        LeavePage.NavigateToAssignLeave()
        LeavePage.SelectEmployee('th')
        cy.get(LeavePage.selectors.InputGroup).eq(0).find('input').invoke('val').then((val) => {
            assignedEmployeeName = val
        })
        LeavePage.SelectLeaveType('Vacation')
        LeavePage.EnterFromDate('2026-20-08')
        LeavePage.EnterToDate('2026-20-08')
        LeavePage.ClickAssignButton()
        LeavePage.ConfirmInsufficientBalanceIfPrompted()

        cy.contains('Success', { timeout: 10000 }).should('be.visible')
    })

    it('Verify that the Leave List shows the leave assigned in the previous test', () => {

        LeavePage.NavigateToLeaveList()
        LeavePage.SearchLeaveListByEmployee(assignedEmployeeName)
        LeavePage.VerifySearchResultsFound()
    })

});
