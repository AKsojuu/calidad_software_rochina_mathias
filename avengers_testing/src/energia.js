function calcularEnergiaRestante(
    energiaInicial,
    cantidadDisparos,
    consumoDisparo){
    const energiaConsumida = cantidadDisparos * consumoDisparo;
    const energiaRestante = energiaInicial - energiaConsumida;
    return energiaRestante;
  }
  
  module.exports = {calcularEnergiaRestante};

