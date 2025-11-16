
import  Signup from '../PageObjects/SignUpPage'
describe('sign_Up Process', () => {

  
  // //using pom with fixture
  it.only('SignupTest', () => {
   // cy.visit("https://opensource-demo.orangehrmlive.com/")
  cy.visit("https://accounts.qa2.arbohq.com/sign-in")

   //cy.visit("https://pirchweb.appdeft.in")
  
    const sign=new Signup()
    sign.clickSignup();
    sign.setEmailId();
    sign.clickOnAcceptCheckBox();
    sign.clickOnAgreeCheckbox();
    sign.clickOnRegistrationSignUp();


    // sign.clickOnSignUp();
    // sign.clickOnRegisterButton();
    // sign.enterFullName("sidharath Singh")
    // sign.enterEmail("sidharathkumar976@gmail.com")
    // sign.enterPassword("Pitu@1234")
    // sign.enterConfirmPassword("Pitu@1234")
    // sign.clickOnContinueButton();
   




  })

})