  function direcionar(botao) {
    const idDoBotao = botao.id; 

    if (idDoBotao === "fluxo1") {
      window.location.href = "fluxo1.html"
    } else if (idDoBotao === "fluxo2") {
      window.location.href = "fluxo2.html"
    } else if (idDoBotao === "fluxo3") {
      window.location.href = "fluxo3.html"
    } else if (idDoBotao === "fluxo4") {
      window.location.href = "fluxo4.html"
    } else if (idDoBotao === "fluxo5") {
    	window.location.href = "fluxo5.html"
    } else {
    	window.location.href = "fluxo6.html"
    }
  }

function calcular() {
	const n1 = Number(document.getElementById("N1").value)
    const n2 = Number(document.getElementById("N2").value)
    const n3 = Number(document.getElementById("N3").value)
    const n4 = Number(document.getElementById("N4").value)

    let m = n1 * n2 * n3 * n4;
    let s = n1 + n2 + n3 + n4;
    let su = n1 - n3 - n2 - n3 - n4;
    let e = n1 ** n2 + n3 ** n4;

    alert("Multiplicação = " + m +
          "\nAdição = " + s +
          "\nSubtração = " + su +
          "\nExponenciação = " + e);
}
   
function comparar() {
    const nu1 = Number(document.getElementById("Nu1").value);
    const nu2 = Number(document.getElementById("Nu2").value);
    const nu3 = Number(document.getElementById("Nu3").value);

    if (nu1 === nu2 && nu2 === nu3) {
        alert("Os três números são iguais: " + nu1);
    }
    else if (nu1 < nu2 && nu1 < nu3) {
        alert(nu1 + " é o menor entre " + nu1 + ", " + nu2 + " e " + nu3);
    }
    else if (nu2 < nu1 && nu2 < nu3) {
        alert(nu2 + " é o menor entre " + nu1 + ", " + nu2 + " e " + nu3);
    }
    else {
        alert(nu3 + " é o menor entre " + nu1 + ", " + nu2 + " e " + nu3);
    }
}

function Permissaocnh(){
    const i = Number(document.getElementById("idade").valeu);
    const nome = document.getElementById("nome").value;

    if (i >= 18) {
    	alert(nome + ", pode tirar a CNH");
    }
    else {
    	alert(nome + ", não pode tirar a CNH");
    }
}

