
import { BasePage } from "./basepage";

export class HomePage extends BasePage {
    static get url() {
    return "/#/";
}

static get gridButton(){
    return cy.get("#demo-tab-grid");
}

static get numberbtn(){
    return cy.get("[class='list-group-item list-group-item-action']");
}


}