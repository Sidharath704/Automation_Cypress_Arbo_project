class financialPage{
    financial_button='[data-cy="financial-button"]'

    clickOnFinancial_button()
    {
      cy.get(this.financial_button, { timeout: 10000 }).should('be.visible').click();




    }

}
export default financialPage;