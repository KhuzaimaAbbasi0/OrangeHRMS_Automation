class Admin{

selectors =
{
    username: ":nth-child(2) > .oxd-input",
    UserRoleDrop: ':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text',
    UserRole: ".oxd-select-dropdown[role='listbox']",
    EmployeeName: ".oxd-autocomplete-text-input > input",
    EmployeeDrop: ".oxd-autocomplete-dropdown",
    Status: ":nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text",
    StatusDrop: ".oxd-select-dropdown[role]",
    PageNav: ":nth-child(1) > .oxd-main-menu-item",
    AdmitIcon: "span h6",
    Search: ".oxd-form-actions > .oxd-button--secondary"



};

NavigatePage()
{   cy.get(this.selectors.PageNav).should('be.visible')
    cy.get(this.selectors.PageNav).click()

}

ValidatePage()

{

cy.get(this.selectors.AdmitIcon).should('contain.text', 'Admin')
}

InputUserName(username)

{
cy.get(this.selectors.username).should('be.visible')
cy.get(this.selectors.username).type(username)

}


InputEmployeeName(Employee)

{
cy.get(this.selectors.EmployeeName).should('be.visible')
cy.get(this.selectors.EmployeeName).type(Employee)
cy.wait(1000)
cy.get(this.selectors.EmployeeDrop).should('be.visible')
cy.get(this.selectors.EmployeeDrop).find('.oxd-autocomplete-option').contains(Employee).click()


}

InputUserRole(UserRole)
{
    cy.get(this.selectors.UserRoleDrop).should('be.visible').click()

    cy.get(this.selectors.UserRole).should('be.visible')

    cy.get(this.selectors.UserRole).find('.oxd-select-option').contains(UserRole).click()
}


InputStatus(Status)

{
cy.get(this.selectors.Status).should('be.visible').click()
cy.get(this.selectors.StatusDrop).should('be.visible')
cy.wait(2000)
cy.get(this.selectors.UserRole).find('.oxd-select-option').contains(Status).click()


}

SubmitSearch()
{

    cy.get(this.selectors.Search).should('be.visible')
    cy.get(this.selectors.Search).click()
    cy.pause()
}

}

const AdminPage=new Admin();

export default AdminPage