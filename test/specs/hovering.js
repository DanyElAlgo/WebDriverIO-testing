describe('hovering', () => {
    it('Debería encontrar la ruta a un usuario mediante hover', async () => {
        await browser.url("https://the-internet.herokuapp.com/hovers");

        const hoverHere = await $('/html/body/div[2]/div/div/div[1]');
        const clickHere = await $('/html/body/div[2]/div/div/div[1]/div/a');

        if(!await hoverHere.isExisting() || !await hoverHere.isDisplayed()){
            throw new Error("HOVER TARGET NOT FOUND?!?!?!?!");
        }
        await hoverHere.moveTo();
        await browser.pause(500);

        if(!await clickHere.isExisting() || !await clickHere.isDisplayed()){
            throw new Error("CLICK TARGET NOT FOUND?!?!?!?!");
        }
        await clickHere.click();
        await browser.pause(3000);
        console.log("YES!");
    })
})