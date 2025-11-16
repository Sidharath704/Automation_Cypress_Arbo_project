

import Landing from "../PageObjects/LandingPage"
import Login from "../PageObjects/LoginPage2"

describe('landing page', () => {

  
  // //using pom with fixture
  it.only('Landing Page', () => {
 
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
       landingNew.clickOnRevenue_button();
       landingNew.clickOnAddRevenue_button();
       landingNew.clickOnSelectType_dropdown();
       landingNew.clickOnMarketing_dropdown_option();
       landingNew.clickOn_SubType_dropdown();
       landingNew.clickOnSample();
      landingNew.clickOnAverageTransaction_edit();
      landingNew.clickOnMetric_Input_Field();
      landingNew.clickOnSave_button_average_transaction();
      landingNew.clickOnEdit_button_total_transaction();
      landingNew.clickOnMetric_Input_field_total_transaction();
      landingNew.clickOnSave_button_total_transaction();
      landingNew.clickOnSave_button_revenue();
      landingNew.clickOnOther_revenue_elements();
   

  })

})