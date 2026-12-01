const{recargarEnergia}
        =require('../src/recargarEnergia');

test('Total energia recargada',()=>{
    const resultado=
        recargarEnergia(80,10);
    expect(resultado).toBe(90);
});

test('Recarga la poca energia',()=>{
    const resultado=
        recargarEnergia(31,15);
    expect(resultado).toBe(46);
});
