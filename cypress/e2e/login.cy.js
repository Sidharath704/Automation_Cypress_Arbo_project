import Login from "../PageObjects/LoginPage2"

describe('pom', () => {

  
  // //using pom with fixture
  it.only('LoginTest', () => {
   // cy.visit("https://opensource-demo.orangehrmlive.com/")
   cy.visit("https://accounts.qa2.arbohq.com/sign-in")
  //production url
  // cy.visit("https://accounts.arbohq.com/logout")

 // cy.visit("https://pirchweb.appdeft.in")
    // cy.screenshot("HomePage")

    cy.fixture('orangehrm').then((data) => {
      const ln = new Login();
       ln.Enter_email_textbox(data.email);
       ln.enter_password_textbox(data.password);
       ln.clickOnRememberMe();
       ln.clickOnSignIn_Button();


       

   
    })




  })

})