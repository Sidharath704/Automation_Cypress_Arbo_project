import LogoutPage from "../PageObjects/LogoutPage"
import Login from "../PageObjects/LoginPage2"
describe('logout', () => {

  
  // //using pom with fixture
  it.only('LogoutTest', () => {
 

cy.visit("https://accounts.qa2.arbohq.com/sign-in")
    // cy.screenshot("HomePage")

    cy.fixture('orangehrm').then((data) => {
      const ln = new Login();
       ln.Enter_email_textbox(data.email);
       ln.enter_password_textbox(data.password);
       ln.clickOnRememberMe();
       ln.clickOnSignIn_Button();
   
  

    })

       const lg = new LogoutPage();
       lg.clickOnTexZen_Button();
       lg.clickOnLogout();
       lg.clickOnLogoutButton();




  })

})