const{calcularEdad}=require('../src/edad');

test('calcularEdad',()=>{
    const resultado=
        calcularEdad(1995,2026);
    expect(resultado).toBe(31);
});

