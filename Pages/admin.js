class Admin{

selectors =
{
    username: "input.oxd-input",
    UserRole: ".oxd-select-text[data-v-67d2aedf]",
    EmployeeName: "input[placeholder]",
    Status: "oxd-select-text-input",
    PageNav: ":nth-child(1) > .oxd-main-menu-item",
    AdmitIcon: "span h6"

};

NavigatePage()
{   cy.get(this.selectors.PageNav).should('be.visible')
    cy.get(this.selectors.PageNav).click()

}

ValidatePage()

{

cy.get(this.selectors.AdmitIcon).should('contain.text', 'Admin')
}




}

const AdminPage=new Admin();

export default AdminPage