import loginPage from "../../Pages/login"


export default function loginCorrectly() {
    cy.fixture('credentials.json').then((creds) => {
        loginPage.enterUserName(creds.correctCreds.username)
        loginPage.enterPassword(creds.correctCreds.password)
        loginPage.clickSignIn()
    })
}