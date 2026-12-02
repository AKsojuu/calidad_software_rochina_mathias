const { calcularAutonomiaVuelo } = require('../../../src/matchers/toBe/calcularAutonomiavuelo');

describe('Subtotal Cantidad por costo',()=>{
    test(`Calculo los minutos de vuelo`,()=>{
        const energia=100;
        const consumo =10;
        const resultado=
            calcularAutonomiaVuelo(energia,consumo);
        expect(resultado).toBe(8);
    });

    test('Calculo los minutos de vuelo con reserva',()=>{
        const resultado=
            calcularAutonomiaVuelo(20,5);
        expect(resultado).toBe(1);
    });

    test(`Calculo los minutos de vuelo con reserva insuficiente`,()=>{
        const resultado=
            calcularAutonomiaVuelo(10,5);
        expect(resultado).toBe(0);
    });
});