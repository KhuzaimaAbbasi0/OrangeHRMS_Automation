import loginPage from "../../Pages/login";
import loginCorrectly from "../support/helper";

describe('Login Module', () => {

    beforeEach(()=>{
        cy.visit(loginPage.selector.LoginUrl)
    });


    it('Verify arrival', () => {
        loginPage.validatepage();


    }),


    it('Verify Login is successful with correct credentials', () => {
       

        loginCorrectly();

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
    });

});

