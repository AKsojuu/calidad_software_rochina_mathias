function autorizarMisionHulk(energia,controlEmocional,lesionado){
    return energia>50 && controlEmocional>70 && !lesionado;
}
module.exports={ autorizarMisionHulk };