// Critical (P1) test cases for PIM: searching the Employee List and adding
// a new employee. See docs/TEST_CASES.md section 4 for the full prioritized
// list this file covers a subset of.
import PimPage from "../../Pages/pim";
import loginPage from "../../Pages/login";

describe('PIM Module', () => {

// Every test starts logged in and on the PIM module, since each `it()` gets
// a fresh browser/session (testIsolation: true in cypress.config.js).
beforeEach(() => {

    cy.visit(loginPage.selector.LoginUrl);
    loginPage.LoginCorrectly();
    loginPage.loginIsSuccessful();
    PimPage.NavigatePage();
});

    it('Verify that searching the Employee List by employee name returns results', () => {

        PimPage.SearchByEmployeeName('a')
        PimPage.VerifySearchResultsFound()
    })

    it('Verify that searching the Employee List by a non-existent Employee Id shows No Records Found', () => {

        PimPage.SearchByEmployeeId('9999999')
        PimPage.VerifyNoRecordsFound()
    })

    // Positive case: add an employee with only the required fields, confirm
    // it saved, then delete it again so test employees don't pile up in the
    // shared public demo. Last name includes a timestamp to stay unique.
    it('Verify that adding an employee with First and Last Name succeeds', () => {

        const firstName = 'ClaudeQA'
        const lastName = `TestUser${Date.now()}`

        PimPage.ClickAddEmployeeTab()
        PimPage.EnterFirstName(firstName)
        PimPage.EnterLastName(lastName)
        PimPage.ClickSaveButton()
        PimPage.VerifyEmployeeSaved()
        PimPage.VerifyEmployeeFullName(`${firstName} ${lastName}`)

        PimPage.DeleteEmployeeByName(lastName)
    })

    it('Verify that adding an employee with empty required fields shows validation errors', () => {

        PimPage.ClickAddEmployeeTab()
        PimPage.ClickSaveButton()
        PimPage.VerifyRequiredErrors()
    })

});
