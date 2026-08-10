// Page Object for PIM: the Employee List (search existing employees) and
// the Add Employee form.
class Pim {

selectors =
{
    PageNav: "a[href*='pim/viewPimModule']",

    // Employee List search form fields and Add Employee form fields are both
    // addressed by position via `.oxd-input-group`, the same convention used
    // in Pages/admin.js, since the OXD widgets don't expose stable name/id
    // attributes for the autocomplete/select fields. Index 0 = Employee Name,
    // index 1 = Employee Id on the Employee List search form.
    InputGroup: ".oxd-input-group",
    EmployeeDrop: ".oxd-autocomplete-dropdown",
    Table: ".oxd-table",
    TableRow: ".oxd-table-card",
    NoRecords: ".orangehrm-horizontal-padding.orangehrm-vertical-padding",
    ErrorMessage: "span.oxd-input-field-error-message",

    // Add Employee form fields do expose name attributes.
    FirstName: "input[name='firstName']",
    LastName: "input[name='lastName']",
    EmployeeFullName: ".oxd-text--h6.--strong"
};

NavigatePage()
{
    cy.get(this.selectors.PageNav).should('be.visible')
    cy.get(this.selectors.PageNav).click()
}

ClickEmployeeListTab()
{
    cy.contains('a', 'Employee List').should('be.visible').click()
}

ClickAddEmployeeTab()
{
    cy.contains('a', 'Add Employee').should('be.visible').click()
}

// Types into the Employee Name autocomplete (Employee List search form) and
// selects the first suggestion, then submits the search. We don't require an
// exact match: this demo's shared employee directory changes constantly, so
// pinning to one literal name breaks whenever someone else's test run
// edits/removes that record (see the identical rationale in Pages/admin.js).
SearchByEmployeeName(name)
{
    cy.get(this.selectors.InputGroup).eq(0).find('input').type(name)
    cy.get(this.selectors.EmployeeDrop).should('be.visible')
    cy.wait(3000)
    cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').eq(0).click()
    cy.get(this.selectors.InputGroup).eq(0).find('input').invoke('val').should('not.eq', name)
    cy.contains('button', 'Search').click()
}

// Employee Id is a plain text field (no autocomplete), so it's the more
// reliable way to drive a guaranteed-empty search result.
SearchByEmployeeId(employeeId)
{
    cy.get(this.selectors.InputGroup).eq(1).find('input').type(employeeId)
    cy.contains('button', 'Search').click()
}

VerifySearchResultsFound()
{
    cy.get(this.selectors.TableRow).should('have.length.at.least', 1)
}

VerifyNoRecordsFound()
{
    cy.get(this.selectors.NoRecords).should('contain.text', 'No Records Found')
}

EnterFirstName(firstName)
{
    cy.get(this.selectors.FirstName).should('be.visible').type(firstName)
}

EnterLastName(lastName)
{
    cy.get(this.selectors.LastName).type(lastName)
}

ClickSaveButton()
{
    cy.contains('button', 'Save').click()
}

// Confirms Save actually redirected to the new employee's Personal Details
// page (the extended timeout mirrors AdminPage.VerifyUserSaved, for the same
// reason: the SPA route change can lag behind the save completing).
VerifyEmployeeSaved()
{
    cy.url({timeout: 10000}).should('include', 'pim/viewPersonalDetails')
}

VerifyEmployeeFullName(fullName)
{
    cy.get(this.selectors.EmployeeFullName).should('contain.text', fullName)
}

VerifyRequiredErrors()
{
    cy.contains(this.selectors.ErrorMessage, 'Required').should('be.visible')
}

// Test cleanup helper: finds the employee by name on the Employee List and
// deletes them, so employees created by tests don't accumulate in the shared
// public demo.
DeleteEmployeeByName(name)
{
    this.ClickEmployeeListTab()
    this.SearchByEmployeeName(name)
    cy.contains(this.selectors.TableRow, name).find('.bi-trash').click()
    cy.contains('button', 'Yes, Delete').click()
}

}

const PimPage = new Pim();

export default PimPage
