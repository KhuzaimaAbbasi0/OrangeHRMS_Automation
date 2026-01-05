import AdminPage from "../../Pages/admin";
import loginCorrectly from "../support/helper";
import loginPage from "../../Pages/login";

describe('Admin Module', () => {

beforeEach(()=>{
    cy.visit(loginPage.selector.LoginUrl);
    loginCorrectly();
    loginPage.loginIsSuccessful();
    
    });
       
    it('Validate Page',()=>{
            AdminPage.NavigatePage()
            AdminPage.ValidatePage()


        })
       
    });
