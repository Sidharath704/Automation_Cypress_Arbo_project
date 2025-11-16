class Login
{
    email_textbox="#Email"
    enter_password="#Password"
    remember_Me_Checkbox="#mat-mdc-checkbox-1-input"
    signIn_Button=".button-inner > :nth-child(2) > .ng-star-inserted"

    
    Enter_email_textbox(email)
    {
        cy.get(this.email_textbox).type(email);
    }

    enter_password_textbox(password)
    {
        cy.get(this.enter_password).type(password); 
     }
     clickOnRememberMe()
     {
        cy.get(this.remember_Me_Checkbox).click();
     }
     clickOnSignIn_Button()
     {
        cy.get(this.signIn_Button).click();
     }




    

    

}
export default Login;