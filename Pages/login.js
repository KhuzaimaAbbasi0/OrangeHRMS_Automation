
// Page Object for the Login page and the Forgot Password flow reachable from it.
class Login {
    // properties
    selector = {
        // Shared across the Login form and the Forgot Password form, which
        // both use the same [name='username'] / [type='submit'] fields.
        username : "[name='username']",
        password : "[name='password']",
        signIn : "[type='submit']",
        LoginTitle: ".orangehrm-login-title",
        HomePage: "h6",
        InvalidMessage: ".oxd-alert-content-text",
        MissingMessage: "span.oxd-input-field-error-message",
        ForgetPassword: "p.orangehrm-login-forgot-header",
        PasswordTitle: "h6.orangehrm-forgot-password-title",
        PasswordURL: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode",
        LoginUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
        ConfirmationMessage: ".oxd-alert-content-text",
        CancelButton: ".orangehrm-forgot-password-button--cancel"

    }
    // methods

    // Types a username into whichever form currently has the username field
    // visible (Login form or Forgot Password form).
    enterUserName(username){
        cy.get(this.selector.username).should('be.visible')
        cy.get(this.selector.username).type(username)
    }

    enterPassword(password){
        cy.get(this.selector.password).should('be.visible')

        cy.get(this.selector.password).type(password)
    }

    clickSignIn(){
        cy.get(this.selector.password).should('be.visible')
        cy.get(this.selector.signIn).click()
    }

    loginIsSuccessful(){
       
        cy.get(this.selector.HomePage).should('have.text','Dashboard')
    }

    validatepage()
    {
        cy.get(this.selector.LoginTitle).should('have.text','Login')
    }

    loginfail()
    {

        cy.get(this.selector.InvalidMessage).should('have.text','Invalid credentials')
    }

    // Checks every "Required" field-error message on the page at once
    // (used both for the empty Login submit and the empty Forgot Password submit).
    VerifyError()
    {

        cy.get(this.selector.MissingMessage).each($item=>
            {
                cy.wrap($item).invoke('html').should('include','Required')

            }
            )

     };

    // Navigates from the Login page to the Forgot Password page.
    ResetPasswordClick()
    {


        cy.get(this.selector.ForgetPassword).click()
    }

    ValidatePassword()
    {

            cy.get(this.selector.PasswordTitle).should('have.text','Reset Password')



    }

    // Submits the Forgot Password form (reuses the same [type='submit'] selector
    // as the Login form's Sign In button).
    clickResetPasswordSubmit()
    {
        cy.get(this.selector.signIn).click()
    }

    verifyResetConfirmation()
    {
        cy.get(this.selector.ConfirmationMessage).should('be.visible')
        cy.get(this.selector.ConfirmationMessage).should('contain.text','Reset Password link sent successfully')
    }

    clickCancelButton()
    {
        cy.get(this.selector.CancelButton).should('be.visible')
        cy.get(this.selector.CancelButton).click()
    }

    // Confirms the password input is masked (type="password"), not that any value is set.
    verifyPasswordMasked()
    {
        cy.get(this.selector.password).should('have.attr','type','password')
    }

// Logs in using the known-good credentials from fixtures/credentials.json.
LoginCorrectly()
{
    cy.fixture('credentials.json').then((creds) => {
        loginPage.enterUserName(creds.correctCreds.username)
        loginPage.enterPassword(creds.correctCreds.password)
        loginPage.clickSignIn()

})}

}
const loginPage = new Login()

export default loginPage

