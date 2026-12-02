const { autorizarMisionHulk } = require('../../../src/matchers/toBeTruethy/autorizarMisionHulk');


describe('Subtotal Cantidad por costo',()=>{

    test(`Autoriza la mision si Hulk tiene suficiente energia y control emocional`, () => {
        const energia = 60;
        const controlEmocional = 80;
        const lesionado = false;
        const resultado = autorizarMisionHulk(
            energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});