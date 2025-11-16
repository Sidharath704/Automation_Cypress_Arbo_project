
import ForgotPassword from '../PageObjects/ForgotpasswordPage'
describe('forgot password page', () => {

  
  // //using pom with fixture
  it.only('Forgot Password', () => {
   // cy.visit("https://opensource-demo.orangehrmlive.com/")
  cy.visit("https://accounts.qa2.arbohq.com/sign-in")

  
 // cy.visit("https://pirchweb.appdeft.in")
    
   const forgot= new ForgotPassword();
   forgot.clickOnForgotPassword();
   forgot.clickOnEmailTextbox();
   forgot.clickOnResetPassword();


   




  })

})