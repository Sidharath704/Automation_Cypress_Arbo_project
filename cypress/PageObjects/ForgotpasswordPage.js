class ForgotPassword{
    forgot_password_link=".forgot-password"
    email_textbox="#Email"
    reset_password_button=".button-inner > :nth-child(2) > .ng-star-inserted"

    clickOnForgotPassword()
    {
        cy.get(this.forgot_password_link).click();
    }

    clickOnEmailTextbox()
    {
        cy.get(this.email_textbox).type("sidharathkumar976@gmail.com");
    }

    clickOnResetPassword()
    {
        cy.get(this.reset_password_button).click();
    }
}
export default ForgotPassword;