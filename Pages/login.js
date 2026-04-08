
class Login {
    // properties
    selector = {
        // 4 - username, password , sign in , error message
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
        LoginUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
        
    }
    // methods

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

    VerifyError()
    {

        cy.get(this.selector.MissingMessage).each($item=>
            {
                cy.wrap($item).invoke('html').should('include','Required')

            }
            )
                
     };
    ResetPasswordClick()
    {


        cy.get(this.selector.ForgetPassword).click()
    }

    ValidatePassword()
    {
        
            cy.get(this.selector.PasswordTitle).should('have.text','Reset Password')

    
        
    }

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

