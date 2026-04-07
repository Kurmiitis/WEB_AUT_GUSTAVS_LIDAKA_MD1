import { HomePage } from "../pageObjects/homepage"

describe('Testing automation MD1 -Gustavs Līdaka', () => {
  it("Grid_Test", ()=>{
    cy.visit('https://demoqa.com/selectable');

    // Click grid button
    HomePage.gridButton.click();
    // Click "Two" button
    HomePage.numberbtn.contains("Two").click();
    //Verify that "Two" buton is pressed
    HomePage.numberbtn.should('not.contain.text',"Two");
    // Click "Four" button
    HomePage.numberbtn.contains("Four").click();
    //Verify that "Four" buton is pressed
    HomePage.numberbtn.should('not.contain.text',"Four");
    // Click "Six" button
    HomePage.numberbtn.contains("Six").click();
    //Verify that "Six" buton is pressed
    HomePage.numberbtn.should('not.contain.text',"Six");
    // Click "Eight" button
    HomePage.numberbtn.contains("Eight").click();
    //Verify that "Eight" buton is pressed
    HomePage.numberbtn.should('not.contain.text',"Eight");

    //Verify that "One" buton is not pressed
    HomePage.numberbtn.should('contain.text',"One");
    //Verify that "Three" buton is not pressed
    HomePage.numberbtn.should('contain.text',"Three");
    //Verify that "Five" buton is not pressed
    HomePage.numberbtn.should('contain.text',"Five");
    //Verify that "Seven" buton is not pressed
    HomePage.numberbtn.should('contain.text',"Seven");
    //Verify that "Nine" buton is not pressed
    HomePage.numberbtn.should('contain.text',"Nine");
  });
})