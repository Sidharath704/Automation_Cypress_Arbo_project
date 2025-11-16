
import Landing from "../PageObjects/LandingPage"
import Login from "../PageObjects/LoginPage2"
import financialPage from "../PageObjects/financialPage"

describe('financial page', () => {

  
  // //using pom with fixture
  it.only('financial Page', () => {
 
 cy.visit("https://accounts.qa2.arbohq.com/sign-in")

    
//  cy.visit("https://pirchweb.appdeft.in")

  

     cy.fixture('orangehrm').then((data) => {
      const ln = new Login();

       ln.Enter_email_textbox(data.email);
       ln.enter_password_textbox(data.password);
       ln.clickOnRememberMe();
       ln.clickOnSignIn_Button();
  
    })

   const landingNew= new Landing();
   landingNew.clickOnTexZen_Button();

   const financialnew= new financialPage();
   financialnew.clickOnFinancial_button();
       

  })

})