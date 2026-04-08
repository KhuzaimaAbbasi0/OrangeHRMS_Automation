import AdminPage from "../../Pages/admin";
import loginPage from "../../Pages/login";

describe('Admin Module', () => {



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
       
    });
