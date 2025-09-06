describe('Typo page', () => {
    it('fixes the typo', async() => {
        await browser.url("https://the-internet.herokuapp.com/typos")
        let count = 0;
        while(await (await $('/html/body/div[2]/div/div/p[2]').getText()).includes('won,t')){
            // Encontrar "/html/body/div[2]/div/div/p[2]" y revisar que no tenga 'won,t'
            count++;
            await browser.pause(500);
            browser.refresh();
        }
        console.log("#####################################")
        console.log(`Finished, refreshes needed: ${count}`)
        console.log("#####################################")
    })
})