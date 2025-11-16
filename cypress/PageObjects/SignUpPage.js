class Signup{


signup_Button="a[href='/sign-up']"
email_txt="#Email"
accept_checkbox="#mat-mdc-checkbox-2-input"
agree_checkbox="#mat-mdc-checkbox-3-input"
registration_signup=".button-inner > :nth-child(2) > .ng-star-inserted"



clickSignup()
{
    cy.get(this.signup_Button).click();
}
 setEmailId()
 {
    cy.get(this.email_txt).type("sidharathkumar976@gmail.com")
 }
 clickOnAcceptCheckBox()
 {
    cy.get(this.accept_checkbox).check();
 }
 clickOnAgreeCheckbox()
 {
    cy.get(this.agree_checkbox).check();
 }
 clickOnRegistrationSignUp()
 {
    cy.get(this.registration_signup).click();
 }







}
export default Signup;