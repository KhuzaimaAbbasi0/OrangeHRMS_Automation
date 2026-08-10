// Page Object for Leave: Assign Leave (admin assigns leave to an employee)
// and Leave List (admin searches existing leave requests).
class Leave {

selectors =
{
    // Visited directly rather than reached by clicking topbar tabs: which
    // tabs show at top level vs. collapse into "More" depends on the current
    // sub-page and viewport width, so tab labels aren't a stable way to
    // navigate here (unlike Admin/PIM's topbar tabs).
    AssignLeaveUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave",
    LeaveListUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList",

    // Assign Leave form fields, addressed by position via `.oxd-input-group`
    // (same convention as Pages/admin.js and Pages/pim.js): 0 = Employee Name,
    // 1 = Leave Type, 2 = Leave Balance (read-only), 3 = From Date,
    // 4 = To Date, 5 = Comments.
    InputGroup: ".oxd-input-group",
    EmployeeDrop: ".oxd-autocomplete-dropdown",
    SelectDropdown: ".oxd-select-dropdown[role='listbox']",
    ErrorMessage: "span.oxd-input-field-error-message",
    Table: ".oxd-table",
    TableRow: ".oxd-table-card"
};

NavigateToAssignLeave()
{
    cy.visit(this.selectors.AssignLeaveUrl)
}

NavigateToLeaveList()
{
    cy.visit(this.selectors.LeaveListUrl)
}

// Types into the Employee Name autocomplete and selects the first suggestion.
// As with Admin/PIM, we don't require an exact match: this demo's shared
// employee directory changes constantly, so pinning to one literal name
// breaks whenever someone else's test run edits/removes that record.
SelectEmployee(name)
{
    cy.get(this.selectors.InputGroup).eq(0).find('input').type(name)
    cy.get(this.selectors.EmployeeDrop).should('be.visible')
    cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').should('have.length.at.least', 1)
    cy.wait(3000)
    cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').eq(0).click()
    cy.get(this.selectors.InputGroup).eq(0).find('input').invoke('val').should('not.eq', name)
}

// Picks a specific Leave Type by name rather than "whichever is first":
// some types (e.g. Bereavement) hard-block at zero balance with no admin
// override, while more standard entitlement types like Vacation prompt a
// confirm dialog instead — see ConfirmInsufficientBalanceIfPrompted. The
// list of eligible leave types is re-fetched once an employee is selected,
// so this can't run immediately after SelectEmployee() without giving that
// fetch time to land.
SelectLeaveType(typeName)
{
    cy.wait(1500)
    cy.get(this.selectors.InputGroup).eq(1).find('.oxd-select-text').click()
    cy.get(this.selectors.SelectDropdown).should('be.visible')
    cy.get(this.selectors.SelectDropdown).find('.oxd-select-option').should('have.length.at.least', 2)
    cy.get(this.selectors.SelectDropdown).find('.oxd-select-option').contains(typeName).click()
    cy.get(this.selectors.InputGroup).eq(1).find('.oxd-select-text').should('not.contain.text', '-- Select --')
}

// The From/To Date fields require the literal 'yyyy-dd-mm' string, hyphens
// included — typing digits only and relying on a mask to insert them does
// not work, it just leaves the raw digits and fails validation.
EnterFromDate(date)
{
    cy.get(this.selectors.InputGroup).eq(3).find('input').clear().type(date)
}

EnterToDate(date)
{
    cy.get(this.selectors.InputGroup).eq(4).find('input').clear().type(date)
}

ClickAssignButton()
{
    cy.contains('button', 'Assign').click()
}

// If the selected employee has insufficient leave balance for the request,
// OrangeHRM shows a "Confirm Leave Assignment" dialog asking whether to
// proceed anyway. This demo's employees generally have no configured leave
// balance, so this confirmation is the normal path for a successful
// assignment here, not an edge case — but it's kept as a separate step
// (rather than folded into ClickAssignButton) since an invalid submission
// never reaches this dialog at all.
//
// Different leave types handle a zero balance differently: some pop this
// confirm dialog immediately, others first render an inline "Balance not
// sufficient" message and only show the dialog on a second Assign click.
// Retry once to cover both.
ConfirmInsufficientBalanceIfPrompted()
{
    cy.wait(1500)
    cy.get('body').then(($body) => {
        if ($body.find('button:contains("Ok")').length > 0) {
            cy.contains('button', 'Ok').click()
            return
        }
        if ($body.find('button:contains("Assign")').length > 0) {
            cy.contains('button', 'Assign').click()
            cy.wait(1500)
            cy.get('body').then(($body2) => {
                if ($body2.find('button:contains("Ok")').length > 0) {
                    cy.contains('button', 'Ok').click()
                }
            })
        }
    })
}

VerifyAssignRequiredErrors()
{
    cy.contains(this.selectors.ErrorMessage, 'Required').should('be.visible')
}

// "Show Leave with Status" defaults to "Pending Approval" and is required
// (clicking Reset leaves it empty and invalid, it doesn't clear to "all"),
// so leave admin-assigns bypass approval entirely and land in a different
// status. Add "Scheduled" as a second status alongside the default rather
// than replacing it, so both are matched.
SearchLeaveListByEmployee(name)
{
    cy.get(this.selectors.InputGroup).eq(2).find('.oxd-select-text').click()
    cy.get(this.selectors.SelectDropdown).should('be.visible')
    cy.get(this.selectors.SelectDropdown).find('.oxd-select-option').contains('Scheduled').click()
    cy.get(this.selectors.InputGroup).eq(2).find('.oxd-select-text').click()

    cy.get(this.selectors.InputGroup).eq(4).find('input').type(name)
    cy.get(this.selectors.EmployeeDrop).should('be.visible')
    cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').should('have.length.at.least', 1)
    cy.wait(3000)
    cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').eq(0).click()
    cy.contains('button', 'Search').click()
}

// Leaves the default (pre-filled, full current year) date range untouched
// and searches immediately. This demo currently has zero leave records, so
// this reliably returns nothing — but only if it runs before any test in
// this file successfully assigns leave within the current year (see the
// ordering note in leave.cy.js).
SearchLeaveListWithNoResults()
{
    cy.contains('button', 'Search').click()
}

VerifySearchResultsFound()
{
    cy.get(this.selectors.TableRow).should('have.length.at.least', 1)
}

VerifyNoRecordsFound()
{
    cy.contains('No Records Found').should('be.visible')
}

}

const LeavePage = new Leave();

export default LeavePage
