$(document).ready(function() {
	$( "#dialog1" ).dialog({
		autoOpen: false,
		show: "blind",
		hide: "explode",
		modal: true,
		resizable: false,
		position: { my: "center", at: "center", of: "#cuerpo" }
	});
	$( "#dialog2" ).dialog({
		autoOpen: false,
		show: "blind",
		hide: "explode",
		modal: true,
		resizable: false,
		position: { my: "center", at: "center", of: "#cuerpo" }
	});
	$(".divform").addClass("ancho");
	$(".divform label").addClass("ancho1");
	$(".divres").addClass("anchores");
	$(".divres label").addClass("anchores1");
	$("#mandos").draggable({
		snap: ".pegar",
		cursor: "move",
		snapTolerance: 10,
		handle: "#egd",
		stack: ".pestana"
	});
	if ($("#contenedor1").length > 0) {
		$("#contenedor1").hide();
		$("#contenedor").addClass("bordebajo");
		$("#aviso").addClass("active");
		$("div.aviso").css("display", "block");
		$("div.notas").css("display", "none");
		$("div.formulas").css("display", "none");
		$("div.enlaces").css("display", "none");
		$("div.acerca").css("display", "none");
		$("div.creditos").css("display", "none");
		$(".menu > li").click(function(e){  
			switch(e.target.id){  
				case "aviso":  
					//change status &amp;amp;amp; style menu  
					$("#aviso").addClass("active");
					$("#notas").removeClass("active");
					$("#formulas").removeClass("active");
					$("#enlaces").removeClass("active");
					$("#acerca").removeClass("active");
					$("#creditos").removeClass("active");  
					//display selected division, hide others  
					//$("div.news").fadeIn();
					$("div.aviso").css("display", "block");
					$("div.notas").css("display", "none");
					$("div.formulas").css("display", "none");
					$("div.enlaces").css("display", "none");
					$("div.acerca").css("display", "none");
					$("div.creditos").css("display", "none");  
				break;
				case "notas":  
					//change status &amp;amp;amp; style menu  
					$("#notas").addClass("active");
					$("#aviso").removeClass("active");
					$("#formulas").removeClass("active");
					$("#enlaces").removeClass("active");
					$("#acerca").removeClass("active");
					$("#creditos").removeClass("active");  
					//display selected division, hide others  
					//$("div.news").fadeIn();
					$("div.notas").css("display", "block");
					$("div.aviso").css("display", "none");
					$("div.formulas").css("display", "none");
					$("div.enlaces").css("display", "none");
					$("div.acerca").css("display", "none");
					$("div.creditos").css("display", "none");  
				break;
				case "formulas":  
					//change status &amp;amp;amp; style menu  
					$("#formulas").addClass("active");
					$("#aviso").removeClass("active");
					$("#notas").removeClass("active");
					$("#enlaces").removeClass("active");
					$("#acerca").removeClass("active");
					$("#creditos").removeClass("active");  
					//display selected division, hide others  
					//$("div.news").fadeIn();
					$("div.formulas").css("display", "block");
					$("div.aviso").css("display", "none");
					$("div.notas").css("display", "none");
					$("div.enlaces").css("display", "none");
					$("div.acerca").css("display", "none");
					$("div.creditos").css("display", "none");  
				break;
				case "enlaces":  
					//change status &amp;amp;amp; style menu
					$("#aviso").removeClass("active");
					$("#notas").removeClass("active");
					$("#formulas").removeClass("active");
					$("#enlaces").addClass("active");
					$("#acerca").removeClass("active");
					$("#creditos").removeClass("active");  
					//display selected division, hide others  
					//$("div.tutorials").fadeIn();
					$("div.enlaces").css("display", "block");
					$("div.aviso").css("display", "none");
					$("div.notas").css("display", "none");
					$("div.formulas").css("display", "none");
					$("div.acerca").css("display", "none");
					$("div.creditos").css("display", "none");  
				break;
				case "acerca":  
					//change status &amp;amp;amp; style menu
					$("#aviso").removeClass("active");
					$("#notas").removeClass("active");
					$("#formulas").removeClass("active");
					$("#enlaces").removeClass("active");
					$("#acerca").addClass("active");
					$("#creditos").removeClass("active");  
					//display selected division, hide others  
					//$("div.tutorials").fadeIn();
					$("div.acerca").css("display", "block");
					$("div.aviso").css("display", "none");
					$("div.notas").css("display", "none");
					$("div.formulas").css("display", "none");
					$("div.enlaces").css("display", "none");
					$("div.creditos").css("display", "none");  
				break;
				case "creditos":  
					//change status &amp;amp;amp; style menu
					$("#aviso").removeClass("active");
					$("#notas").removeClass("active");
					$("#formulas").removeClass("active");
					$("#enlaces").removeClass("active");
					$("#acerca").removeClass("active");
					$("#creditos").addClass("active");  
					//display selected division, hide others  
					//$("div.links").fadeIn();
					$("div.creditos").css("display", "block");
					$("div.aviso").css("display", "none");
					$("div.notas").css("display", "none");
					$("div.formulas").css("display", "none");
					$("div.acerca").css("display", "none");
					$("div.enlaces").css("display", "none");  
				break;  
			}  
			//alert(e.target.id);  
			return false;  
		});
	}
	else {
		$("#contenedor").addClass("bordebajo");
	}
});

function masInfo() {
	if ($("#contenedor1").length > 0) {
		$("#contenedor1").toggle(100, function() {
			if ($("#contenedor1").is(":hidden")) {
				$("#contenedor").addClass("bordebajo");
			}
			else {
				$("#contenedor").removeClass("bordebajo");
			}
		});
	}
}

function calcular() {
	if (document.forms[0].cms.value=="" || document.forms[0].kilos.value=="" || document.forms[0].sex.value == "nada") {
		$( "#dialog1" ).dialog( "open" );
		document.forms[0].cms.focus();
	}
	else {
		varcms = cambiocoma(document.forms[0].cms.value);
		varkilos = cambiocoma(document.forms[0].kilos.value);
		varuni1 = document.forms[0].uni1.value;
		varuni2 = document.forms[0].uni2.value;
		varsex = document.forms[0].sex.value;
		if (comprobar(varcms) || comprobar(varkilos) || varcms=="." || varkilos==".") {
			$( "#dialog2" ).dialog( "open" );
			borrar();
			document.forms[0].cms.focus();
		}
		else {
			varcms = parseFloat(varcms);
			varkilos = parseFloat(varkilos);
			if (varuni1 == "cms"){
				varmetros = varcms/100;
			}
			else {
				if (varuni1 == "pul") {
					varmetros = varcms*2.54/100;
				}
				else {
					varmetros = varcms;
				}  
			}
			if (varuni2 == "kil") {
				varkilos = varkilos;
			}
			else {
				varkilos = varkilos/2.2046;
			}
			varcuadrado = Math.pow(varmetros,2);
			varbmi = Math.round((varkilos/varcuadrado)*100)/100;
			if (varsex == "hombre") {
				varpesoideal = Math.round(varcuadrado*23*100)/100;
				varpercent = Math.round(((varkilos*100)/(varcuadrado*23))*100)/100;
			}
			else {
				varpesoideal = Math.round(varcuadrado*21.5*100)/100;
				varpercent = Math.round(((varkilos*100)/(varcuadrado*21.5))*100)/100;
			}
			if (varbmi>40) {
				varvalor = "Obesidad mórbida";
			}
			else {
				if (varbmi>30) {
					varvalor = "Obesidad";
				}
				else {
					if (varbmi>25) {
						varvalor = "Sobrepeso";
					}
					else {
						if (varbmi<16) {
							varvalor = "Desnutrición";
						}
						else {
							if (varbmi<18.5) {
								varvalor = "Peso insuficiente";
							}
							else {
								varvalor = "Normal";
							}
						}
					}
				}
			}
			document.forms[0].resultado1.value = varpesoideal;
			document.forms[0].resultado2.value = varpercent;
			document.forms[0].resultado.value = varbmi;
			document.forms[0].valor.value = varvalor;
		}
	}
}

function comprobar(cifras) {
	var k = 0;
	var todo = cifras;
	var numeros = "0123456789.";
	for (i = 0;  i < cifras.length;  i++) {
		if (cifras.charAt(i) == ".") {
			k++;
		}
	}
	if (k > 1) {
		return true;
	}
	for (i = 0;  i < todo.length;  i++) {
		for (j = 0;  j < numeros.length;  j++) {
			if (todo.charAt(i) == numeros.charAt(j)) {
				break;
			}
		}
		if (j == numeros.length) {
		return true;
		}
	}
	return false;
}

function cambiocoma(num) {
	num2 = "";
	for (i = 0;  i < num.length;  i++) {
		if (num.charAt(i) == ",") {
			num2 = num2+".";
		}
		else {
			if (num.charAt(i) == " ") {
				num2 = num2;
			}
			else {
				num2 = num2+num.charAt(i);
			}
		}
	}
	return num2;
}

function borrar() {
	document.forms[0].cms.value = "";
	document.forms[0].kilos.value = "";
	document.forms[0].uni1.value="cms";
	document.forms[0].uni2.value="kil";
	document.forms[0].sex.value="nada";
	document.forms[0].resultado.value = "";
	document.forms[0].resultado1.value = "";
	document.forms[0].resultado2.value = "";
	document.forms[0].valor.value = "";
}