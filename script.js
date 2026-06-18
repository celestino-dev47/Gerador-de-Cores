	
		/*========================================
      Declarações de variáveis de escopo global 
    ===========================================*/
		  
		  const color = document.getElementById("RGB");
		  const btn = document.getElementById("btn");
		  const btn2 = document.getElementById("btn2");
		  const btn3 = document.getElementById("btn3");
		  const detalhes = document.getElementById("detalhes");
		  let historico = [];
		  
		  // Função de gerar cor aleatória em RGB
		  
		  function pintar() {
		    
		    const r = Math.floor(Math.random() * 256);
		    const g = Math.floor(Math.random() * 256);
		    const b = Math.floor(Math.random() * 256);
		    
		    color.innerHTML = `rgb(${r},${g},${b})`
		    setTimeout(() => {
		      color.style.backgroundColor = `rgb(${r},${g},${b})`
		      color.style.boxShadow = `0 0 20px rgb(${r},${g},${b})`
		      if (r >= 128 && g >= 128 && b>= 128) {
		        color.style.color = "#000"
		      } else {
		        color.style.color = "#f4f4f4"
		      }
		    }, 300);
		    
		    historico.push(`rgb(${r},${g},${b})`)
		    atualizar()
		  }
		  
		  // Função de gerar cor aleatória em hexadecimal
		  
		  function pintar2() {
		    
		    const tons = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
		    
		    let tom1 = tons[Math.floor(Math.random() * tons.length)];
		    let tom2 = tons[Math.floor(Math.random() * tons.length)];
		    let tom3 = tons[Math.floor(Math.random() * tons.length)];
		    let tom4 = tons[Math.floor(Math.random() * tons.length)];
		    let tom5 = tons[Math.floor(Math.random() * tons.length)];
		    let tom6 = tons[Math.floor(Math.random() * tons.length)];
		    
		    color.innerHTML = `#${tom1}${tom2}${tom3}${tom4}${tom5}${tom6}`
		    setTimeout(() => {
		      color.style.backgroundColor = `#${tom1}${tom2}${tom3}${tom4}${tom5}${tom6}`;
		      color.style.boxShadow = `0 0 20px #${tom1}${tom2}${tom3}${tom4}${tom5}${tom6}`
		      if (tom1 <= 9 && tom3 <= 9 && tom5 <= 9) {
		        color.style.color = "#f4f4f4"
		       } else {
		         color.style.color = "#000"
		       }
		     }, 300);
		    
		    historico.push(`#${tom1}${tom2}${tom3}${tom4}${tom5}${tom6}`)
		    atualizar()
		  }
		  
		  // Salvamento com localStorage
		  
		  function salvar() {
		    localStorage.setItem("historico", JSON.stringify(historico));
		  }
		  
		  //Função de apagar histórico
		  
		  function apagarHistorico() {
		    
		    if (historico == "") {
		      alert("Histórico já foi apagado")
		    } else {
		      let confirmar = confirm("Tem certeza que quer apagar o histórico?")
		      
		      if (confirmar) {
		        historico = [];
    		    localStorage.removeItem("historico");
    		    detalhes.innerHTML = "";
    		    alert("Histórico apagado com sucesso")
		      }
		    }
		  }
		  
		  //Função carregar histórico
		  
		  function carregar() {
		    
		    const coresSalvas = JSON.parse(localStorage.getItem("historico")) || [];

      	if (coresSalvas) {
      		historico = coresSalvas
      		detalhes.innerHTML = ""
      		detalhes.style.color = "#f4f4f4"
      		detalhes.style.fontWeight = "500"
      		
      		for (let i = 0; i < historico.length; i++) {
        		let p = document.createElement("p");
        		p.className = "cor"
          	p.textContent = historico[i];
          	p.style.color = historico[i];
      	   	detalhes.appendChild(p);
      	   	
      	   	p.addEventListener("click", () => {
      	   	  color.innerHTML = historico[i];
      	   	  color.style.backgroundColor = historico[i];
      	   	  color.style.boxShadow = `0 0 20px ${historico[i]}`
      	   	});
      	   	
      		}
      		
      	} else {
      	  alert("Ainda não guardou nada")
      	}
		  };
		  
		  //Função atualizar
		  
		  function atualizar() {
		    salvar()
		    carregar()
		  }
		  
		  //Eventos Onclick 
		  
		  btn.addEventListener("click", pintar);
		  btn2.addEventListener("click", pintar2);
		  btn3.addEventListener("click", apagarHistorico);
		  
		  //Carregar sempre que a página abre
		  
		  carregar()
		  
	/*==========================================
    Lógica Desenvolvida por Celestino-dev47
   ===========================================*/
 