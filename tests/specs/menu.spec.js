const { test, expect } = require('@playwright/test');
const { Menu } = require('../pages/Menu.js');






test.beforeEach(async (page)=>{
 const Menu = new Menu(page);
 await Menu.goto();
 await Menu.login('standard_user', 'secret_sauce')
 await Menu.openMenu.click()
})
test.describe('Open up Menu', ()=>{
    //assert 
})