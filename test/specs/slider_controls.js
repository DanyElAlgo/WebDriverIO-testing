describe('Manejo de slider', () => {
    it('debería mover el slider con puntero y flechas direccionales', async () => {
        await browser.url('https://the-internet.herokuapp.com/horizontal_slider');

        const target = await $('/html/body/div[2]/div/div/div/input');
        if(!await target.isExisting() || !await target.isDisplayed()){
            throw new Error("TARGET NOT FOUND?!?!?!?!");
        }
        await target.click({x:-60}); //-60 offset at X so it clicks at the left side of the slider
        await browser.pause(500);

        // await browser.performActions([{
        //     type: 'key',
        //     id: 'keyboard',
        //     actions: [
        //         {type: 'keyDown', value: '\uE014'},
        //         {type: 'pause', duration: 3000},
        //         {type: 'keyUp', value: '\uE014'}
        //     ]
        // }])
        // Here lies a failed attempt of "holding"
        // a key instead of mashing it

        for(i=0; i<10; i++){
            await browser.keys('right');
        }

        await browser.pause(3000);
    })
})