
class Landing{

     tax_Zen_buttton=".fields-mb > :nth-child(4)"
    revenue_button=":nth-child(9) > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-text"
    add_Revenue_button="ao-lib-core-sticky-content-block span[class='mdc-button__label'] span:nth-child(1)"
    select_type_dropdown="#mat-select-value-5 > .mat-mdc-select-placeholder"
    marketing_dropdown_option="#mat-option-7 > .mdc-list-item__primary-text > .mat-mdc-tooltip-trigger"
    select_sub_type_dropdown="#mat-select-value-7 > .mat-mdc-select-placeholder"
    sample="#mat-option-14 > .mdc-list-item__primary-text > .mat-mdc-tooltip-trigger"
    product_category_dropdown=".mat-select-input"
    save_button="#Save > .mdc-button__label > .button-inner > :nth-child(2) > .ng-star-inserted"
    average_transaction_value_textbox="#mat-input-34"
    average_transaction_edit=":nth-child(3) > .aussmptions > .metric-row-child > :nth-child(2) > .d-flex > .metric-input-field > .cost-div > .input-container > .input-wrapper > .ml-10 > #Edit > .mdc-button__label > .button-inner > :nth-child(2) > .ng-star-inserted > .label"
    metric_input_field="#Metric-Value"
    save_button_average_transaction="ar-plan-modal-footer > .input-footer-box > .footer-right > :nth-child(2) > #Save > .mdc-button__label > .button-inner > :nth-child(2) > .ng-star-inserted"
    edit_button_total_transaction=":nth-child(4) > .aussmptions > .metric-row-child > :nth-child(2) > .d-flex > .metric-input-field > .cost-div > .input-container > .input-wrapper > .ml-10 > #Edit > .mdc-button__label > .button-inner > :nth-child(2) > .ng-star-inserted"
    metric_input_field_total_transaction="#Metric-Value"
    save_button_total_transaction="ar-plan-modal-footer > .input-footer-box > .footer-right > :nth-child(2) > #Save > .mdc-button__label > .button-inner > :nth-child(2) > .ng-star-inserted"
    save_button_revenue="button[id='Save'] span[class='mdc-button__label'] div[class='button-inner ng-star-inserted'] div span[class='ng-star-inserted']"
    other_revenue_elements="span[class='ag-group-contracted'] span[role='presentation']"
   

     clickOnTexZen_Button()
     {
        cy.get(this.tax_Zen_buttton, { timeout: 10000 }).should('be.visible').click({ force: true });

     }

    clickOnRevenue_button() {
      cy.get(this.revenue_button, { timeout: 10000 })
     .should('be.visible')
     .click({ force: true });
   }

   clickOnAddRevenue_button() {
    cy.get(this.add_Revenue_button, { timeout: 10000, includeShadowDom: true })
      .should('be.visible')
      .click({ force: true });
  }
   clickOnSelectType_dropdown()
   {
     cy.get(this.select_type_dropdown).click();
   }

   clickOnMarketing_dropdown_option()
   {
     cy.get(this.marketing_dropdown_option).click();
   }

   clickOn_SubType_dropdown(){
    cy.get(this.select_sub_type_dropdown).click({force:true});

}

clickOnSample()
{
    cy.get(this.sample).click({force:true});

}



clickOnAverageTransaction_edit()
{
    cy.get(this.average_transaction_edit).click();
}

clickOnMetric_Input_Field()
{
    cy.get(this.metric_input_field).clear().type("20");
}

clickOnSave_button_average_transaction()
{
    cy.get(this.save_button_average_transaction).click();
}

clickOnEdit_button_total_transaction()
{
    cy.get(this.edit_button_total_transaction).click();
  

}

clickOnMetric_Input_field_total_transaction()
{
    cy.get(this.metric_input_field_total_transaction).clear().type("30");
}

clickOnSave_button_total_transaction()
{
    cy.get(this.save_button_total_transaction).click();
}

clickOnSave_button_revenue()
{
    cy.get(this.save_button_revenue).click({ multiple: true });

}

clickOnOther_revenue_elements()
{
    cy.get(this.other_revenue_elements).click();
}









   
}

export default Landing;


