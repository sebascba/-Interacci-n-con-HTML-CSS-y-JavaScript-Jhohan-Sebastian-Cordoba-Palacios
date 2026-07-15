const btnCalcular = document.getElementById("btnCalcular");
const btnCalcular2 = document.getElementById("btnCalcular2");
let contador = 0;
btnCalcular.addEventListener("click", function() {

        contador++
              document.getElementById("contador").textContent = contador;

        if(contador === 10){
                  document.getElementById("contador").style.color = "red";

        }else{
                  document.getElementById("contador").style.color = "black";

        }
        console.log(contador)
        
  });
  btnCalcular2.addEventListener("click", function() {

        contador--
              document.getElementById("contador").textContent = contador;

        if(contador === 10){
                  document.getElementById("contador").style.color = "red";

        }else{
                  document.getElementById("contador").style.color = "black";

        }
        console.log(contador)
  });

      document.getElementById("contador").textContent = contador;


 