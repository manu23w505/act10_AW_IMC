class calcularIMC{
    calcular(peso, altura){
        const imc = peso / (altura * altura);
        let categoria="", imagen="";
        if(imc < 18.5){
            categoria = "Bajo peso"; 
            imagen = "images/bajoPeso.jpg";
        } else if(imc >= 18.5 && imc < 24.9){
            categoria = "Normal";
            imagen = "images/normalPeso.jpg";
        } else if(imc >= 25 && imc < 29.9){
            categoria = "Sobrepeso";
            imagen = "images/sobrePeso.jpg";
        } else {
            categoria = "Obesidad";
            imagen = "images/obesidad.jpg";
        }
        return {imc: imc.toFixed(1), categoria, imagen};
    }
}

const IMC= new calcularIMC();
document.getElementById("forma").addEventListener("submit", function (e) {
  e.preventDefault();
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const { imc, categoria, imagen } = IMC.calcular(peso, altura);
  const resultado= document.getElementById("resultado");
  resultado.innerHTML = `<p>Tu IMC es ${imc} 
  y estás en la categoría: ${categoria}</p> <img src="${imagen}" alt="${categoria}">`;
});