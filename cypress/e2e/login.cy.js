// Tests for the Login page and the Forgot Password flow reachable from it.
import loginPage from "../../Pages/login";


describe('Login Module', () => {

    beforeEach(()=>{
        cy.visit(loginPage.selector.LoginUrl)
    });


    it('Verify arrival', () => {
        loginPage.validatepage();


    }),


    it('Verify Login is successful with correct credentials', () => {
       

        loginPage.LoginCorrectly();

        }),
    



    it('Verify that Login is unsuccessful with invalid crendetials', ()=>{
        cy.fixture('credentials.json').then((creds)=>{
            loginPage.enterUserName(creds.invalidCreds.username);
            loginPage.enterPassword(creds.invalidCreds.password);
            loginPage.clickSignIn();
            loginPage.loginfail();
        })
    }),


    it('Verify that Login is unsuccessful when no value is added', ()=>{
       
            
            loginPage.clickSignIn();
            loginPage.VerifyError()
        
    }),

    it("Verify that user arrives at the Forget Password Page",()=>
    {


        loginPage.ResetPasswordClick()
        loginPage.ValidatePassword()
    }),

    it('Verify that password field masks input', () => {

        loginPage.verifyPasswordMasked()
    }),

    it('Verify that Forget Password shows a required error when username is empty', () => {

        loginPage.ResetPasswordClick()
        loginPage.ValidatePassword()
        loginPage.clickResetPasswordSubmit()
        loginPage.VerifyError()
    }),

    // Depends on the demo server's password-reset email flow, which has been
    // observed to time out (504) independent of this test's own logic.
    it('Verify that Forget Password shows a confirmation message with a valid username', () => {

        cy.fixture('credentials.json').then((creds)=>{
            loginPage.ResetPasswordClick()
            loginPage.ValidatePassword()
            loginPage.enterUserName(creds.correctCreds.username)
            loginPage.clickResetPasswordSubmit()
            loginPage.verifyResetConfirmation()
        })
    }),

    it('Verify that Cancel button on Forget Password returns to the Login page', () => {

        loginPage.ResetPasswordClick()
        loginPage.ValidatePassword()
        loginPage.clickCancelButton()
        loginPage.validatepage()
    });

});

