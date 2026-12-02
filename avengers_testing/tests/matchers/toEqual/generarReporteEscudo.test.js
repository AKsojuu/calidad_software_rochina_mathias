const { generarReporteEscudo } = require('../../../src/matchers/toEqual/generarReporteEscudo');


describe('Subtotal Cantidad por costo',()=>{
    const danioInicial=100;
    const porcentajeAbsorcion=50;
    const resultado=
        generarReporteEscudo(
            danioInicial,porcentajeAbsorcion);
    expect(resultado).toEqual({
        danioInicial: danioInicial,
        porcentajeAbsorcion: porcentajeAbsorcion,
        danioAbsorbido: 50,
        danioRestante: 50
    });
});