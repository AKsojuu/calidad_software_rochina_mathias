const{costoTotalCombustible}
        =require('../src/costoTotalCombustible');

test('Subtotal Cantidad por costo',()=>{
    const resultado=
        costoTotalCombustible(10,5,0);
    expect(resultado).toBe(50);
});

test('Total, subtotal por impuesto',()=>{
    const resultado=
        costoTotalCombustible(50,50,0.6);
    expect(resultado).toBe(4000);
});
