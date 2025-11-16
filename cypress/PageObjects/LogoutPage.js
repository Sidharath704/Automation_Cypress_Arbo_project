class LogoutPage{
tax_Zen_buttton=".fields-mb > :nth-child(4)"
logout_account="button[class='mat-mdc-menu-trigger profile-dropdown'] fa-icon[class='ng-fa-icon'] svg"
logout_button=":nth-child(8) > .list-items > span"

clickOnLogout()
{
    cy.get(this.logout_account).click();
}
 clickOnTexZen_Button()
 {
        cy.get(this.tax_Zen_buttton, { timeout: 10000 }).should('be.visible').click({ force: true });

 }
 clickOnLogoutButton()
 {
    cy.get(this.logout_button, { timeout: 10000 })
  .should('be.visible')
  .click();

 }



}

export default LogoutPage