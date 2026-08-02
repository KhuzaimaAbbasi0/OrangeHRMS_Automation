// Page Object for the Admin module (User Management > Users): search/filter
// existing users, and add a new user through the "Add User" form.
class Admin{

selectors =
{
    // Search filter fields (System Users list page)
    username: ":nth-child(2) > .oxd-input",
    UserRoleDrop: ':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text',
    UserRole: ".oxd-select-dropdown[role='listbox']",
    EmployeeName: ".oxd-autocomplete-text-input > input",
    EmployeeDrop: ".oxd-autocomplete-dropdown",
    Status: ":nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text",
    StatusDrop: ".oxd-select-dropdown[role]",
    PageNav: ":nth-child(1) > .oxd-main-menu-item",
    AdmitIcon: "span h6",
    Search: ".oxd-form-actions > .oxd-button--secondary",
    Reset: ".oxd-form-actions > .oxd-button--ghost",
    // Generic selectors reused across both the search form and the Add User form
    InputGroup: ".oxd-input-group",
    ErrorMessage: "span.oxd-input-field-error-message",
    Table: ".oxd-table",
    TableRow: ".oxd-table-card",
    NoRecords: ".orangehrm-horizontal-padding.orangehrm-vertical-padding"

};

// Opens the Admin module from the sidebar nav.
NavigatePage()
{   cy.get(this.selectors.PageNav).should('be.visible')
    cy.get(this.selectors.PageNav).click()

}

ValidatePage()

{

cy.get(this.selectors.AdmitIcon).should('contain.text', 'Admin')
}

InputUserName(username)

{
cy.get(this.selectors.username).should('be.visible')
cy.get(this.selectors.username).type(username)

}


// Types into the Employee Name autocomplete and picks the first suggestion.
// We don't match on the typed text itself: the demo's employee directory is a
// shared, constantly-changing public dataset, so pinning to one literal name
// (e.g. a specific person) breaks whenever that record gets edited/removed by
// someone else's test run. The wait gives the widget time to render its
// options before we click, and the final assertion confirms a real employee
// was selected (the field would still equal the raw typed text if the click
// missed and the selection never actually happened).
InputEmployeeName(Employee)

{
cy.get(this.selectors.EmployeeName).should('be.visible')
cy.get(this.selectors.EmployeeName).type(Employee)
cy.get(this.selectors.EmployeeDrop).should('be.visible')
cy.wait(3000)
cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').eq(0).click()
cy.get(this.selectors.EmployeeName).invoke('val').should('not.eq', Employee)


}

InputUserRole(UserRole)
{
    cy.get(this.selectors.UserRoleDrop).should('be.visible').click()

    cy.get(this.selectors.UserRole).should('be.visible')

    cy.get(this.selectors.UserRole).find('.oxd-select-option').contains(UserRole).click()
}


InputStatus(Status)

{
cy.get(this.selectors.Status).should('be.visible').click()
cy.get(this.selectors.StatusDrop).should('be.visible')
cy.wait(2000)
cy.get(this.selectors.UserRole).find('.oxd-select-option').contains(Status).click()


}

SubmitSearch()
{

    cy.get(this.selectors.Search).should('be.visible')
    cy.get(this.selectors.Search).click()
    cy.pause() // no-op outside the interactive Test Runner; harmless in `cypress run`
}

// Clears the search form back to its default state.
ClickResetButton()
{
    cy.get(this.selectors.Reset).should('be.visible')
    cy.get(this.selectors.Reset).click()
}

VerifySearchUsernameCleared()
{
    cy.get(this.selectors.username).should('have.value', '')
}

// Opens the "Add User" form (a full-page view, not a modal).
ClickAddButton()
{
    cy.contains('button', 'Add').should('be.visible').click()
}

ClickSaveButton()
{
    cy.contains('button', 'Save').click()
}

// Confirms Save actually redirected back to the users list. The extended
// timeout accounts for the SPA route change lagging behind the "Successfully
// Saved" toast on this demo server.
VerifyUserSaved()
{
    cy.url({timeout: 10000}).should('include', 'admin/viewSystemUsers')
}

// The Add User form's fields (User Role, Employee Name, Status, Username,
// Password, Confirm Password) are addressed by position via `.oxd-input-group`
// rather than by name/id, since the OXD widgets don't expose stable
// attributes for them. Indices 0-5 map 1:1 to that field order.
SelectAddUserRole(UserRole)
{
    cy.get(this.selectors.InputGroup).eq(0).find('.oxd-select-text').click()
    cy.get(this.selectors.UserRole).should('be.visible')
    cy.get(this.selectors.UserRole).find('.oxd-select-option').contains(UserRole).click()
}

// See InputEmployeeName above for why we select the first match instead of
// requiring an exact name.
EnterAddEmployeeName(Employee)
{
    cy.get(this.selectors.InputGroup).eq(1).find('input').type(Employee)
    cy.get(this.selectors.EmployeeDrop).should('be.visible')
    cy.wait(3000)
    cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').eq(0).click()
    cy.get(this.selectors.InputGroup).eq(1).find('input').invoke('val').should('not.eq', Employee)
}

SelectAddStatus(Status)
{
    cy.get(this.selectors.InputGroup).eq(2).find('.oxd-select-text').click()
    cy.get(this.selectors.StatusDrop).should('be.visible')
    cy.get(this.selectors.StatusDrop).find('.oxd-select-option').contains(Status).click()
}

EnterAddUsername(username)
{
    cy.get(this.selectors.InputGroup).eq(3).find('input').type(username)
}

EnterAddPassword(password)
{
    cy.get(this.selectors.InputGroup).eq(4).find('input').type(password)
}

EnterAddConfirmPassword(password)
{
    cy.get(this.selectors.InputGroup).eq(5).find('input').type(password)
}

// Submitting the Add User form with every field empty; Confirm Password
// uniquely shows "Passwords do not match" instead of "Required" even when blank.
VerifyRequiredErrors()
{
    cy.contains(this.selectors.ErrorMessage, 'Required').should('be.visible')
    cy.contains(this.selectors.ErrorMessage, 'Passwords do not match').should('be.visible')
}

VerifyAlreadyExistsError()
{
    cy.contains(this.selectors.ErrorMessage, 'Already exists').should('be.visible')
}

// Clears any previous search text before typing, since this method is called
// more than once per test (e.g. search, then again inside DeleteUserByUsername)
// and a stale value would otherwise get appended to rather than replaced.
SearchByUsername(username)
{
    cy.get(this.selectors.username).should('be.visible').clear().type(username)
    cy.get(this.selectors.Search).click()
}

VerifyUserInResults(username)
{
    cy.get(this.selectors.Table).should('contain.text', username)
}

VerifyNoRecordsFound()
{
    cy.get(this.selectors.NoRecords).should('contain.text', 'No Records Found')
}

// Test cleanup helper: finds the row for the given username and deletes it,
// so test-created users don't accumulate in the shared public demo.
DeleteUserByUsername(username)
{
    this.SearchByUsername(username)
    cy.contains(this.selectors.TableRow, username).find('.bi-trash').click()
    cy.contains('button', 'Yes, Delete').click()
}

}

const AdminPage=new Admin();

export default AdminPage