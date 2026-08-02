// Tests for Admin > User Management > Users: searching/filtering existing
// users, and adding new users (both valid and invalid submissions).
import AdminPage from "../../Pages/admin";
import loginPage from "../../Pages/login";

describe('Admin Module', () => {



// Every test starts logged in and on the Admin module, since each `it()`
// gets a fresh browser/session (testIsolation: true in cypress.config.js).
beforeEach(() => {


    cy.visit(loginPage.selector.LoginUrl);
      loginPage.LoginCorrectly();
      loginPage.loginIsSuccessful();
  AdminPage.NavigatePage();
});
  
  
  
    
       
    it('Validate Page',()=>{
        AdminPage.ValidatePage()


        })

    it('Search Records',()=>{

        cy.fixture('admins.json').then((Object)=>{
        AdminPage.InputUserName(Object.UserName)
        AdminPage.InputUserRole(Object.UserRole)
        AdminPage.InputEmployeeName(Object.EmployeeName)
        AdminPage.InputStatus(Object.Status)
        AdminPage.SubmitSearch()



        })


    })

    it('Verify that searching by an existing username returns a matching record', () => {

        AdminPage.SearchByUsername('Admin')
        AdminPage.VerifyUserInResults('Admin')
    })

    it('Verify that the Reset button clears the search filters', () => {

        cy.get(AdminPage.selectors.username).type('Admin')
        AdminPage.ClickResetButton()
        AdminPage.VerifySearchUsernameCleared()
    })

    // Positive case: full create flow (add, confirm it appears in search
    // results), then delete it again so test users don't pile up in the
    // shared public demo. Username includes a timestamp to stay unique.
    it('Verify that adding a user with valid data succeeds', () => {

        const newUsername = `claudeqa.${Date.now()}`

        AdminPage.ClickAddButton()
        AdminPage.SelectAddUserRole('Admin')
        AdminPage.EnterAddEmployeeName('a')
        AdminPage.SelectAddStatus('Enabled')
        AdminPage.EnterAddUsername(newUsername)
        AdminPage.EnterAddPassword('Valid@1234')
        AdminPage.EnterAddConfirmPassword('Valid@1234')
        AdminPage.ClickSaveButton()
        AdminPage.VerifyUserSaved()

        AdminPage.SearchByUsername(newUsername)
        AdminPage.VerifyUserInResults(newUsername)

        AdminPage.DeleteUserByUsername(newUsername)
    })

    // Negative case: submitting the Add User form with nothing filled in.
    it('Verify that adding a user with empty required fields shows validation errors', () => {

        AdminPage.ClickAddButton()
        AdminPage.ClickSaveButton()
        AdminPage.VerifyRequiredErrors()
    })

    // Negative case: 'Admin' is the seed account that always exists, so this
    // reliably exercises the duplicate-username check.
    it('Verify that adding a user with an already existing username shows an error', () => {

        AdminPage.ClickAddButton()
        AdminPage.SelectAddUserRole('Admin')
        AdminPage.EnterAddEmployeeName('a')
        AdminPage.SelectAddStatus('Enabled')
        AdminPage.EnterAddUsername('Admin')
        AdminPage.VerifyAlreadyExistsError()
    })

    // Negative case: a username that's guaranteed not to exist.
    it('Verify that searching by a non-existent username shows No Records Found', () => {

        AdminPage.SearchByUsername('NoSuchUserXYZ123')
        AdminPage.VerifyNoRecordsFound()
    })

    });
