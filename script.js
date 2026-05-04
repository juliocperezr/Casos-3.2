const casos = [
{
    titulo:"Caso 1: Nivel Preescolar (Detección de Maltrato en el Ámbito Familiar)",
    historia:'La docente de un grupo de tercer grado de preescolar nota que un alumno, usualmente alegre, llega a clases con una actitud retraída, evita el contacto físico y presenta marcas circulares similares a quemaduras en el brazo. Al preguntarle qué pasó, el niño menciona con miedo que se "cayó", pero la lesión no coincide con esa explicación.',
    pregunta:'Según el protocolo, ¿cuál es la acción inmediata que debe realizar la docente como "primer respondiente"?',
    opciones:["Citar a los padres de familia para cuestionarlos directamente sobre las marcas y pedirles que no vuelva a suceder.","Observar y reconocer el comportamiento, mantener una escucha atenta y empática, salvaguardar la integridad del menor y dar aviso inmediato a la dirección del plantel.","Aplicar una crema en la herida y esperar a ver si el niño vuelve a presentar lesiones antes de reportar.","Reportar únicamente si el niño confiesa explícitamente que sus padres lo maltrataron."],
    correcta:1
},
{
    titulo:"Caso 2: Nivel Primaria (Notificación y Documentación)",
    historia:"El director de una escuela primaria recibe el reporte de una docente sobre un posible caso de maltrato físico cometido por una figura educativa (personal de apoyo) hacia una alumna de quinto grado durante el recreo. Los hechos han sido presenciados por dos estudiantes.",
    pregunta:"¿Qué instrumentos y acciones de notificación son obligatorios en este momento del proceso?",
    opciones:["Elaborar el Acta de Hechos con el relato literal de los testigos y dar vista a la Procuraduría de Protección de Niñas, Niños y Adolescentes (PPNNA).","Solo anotar la incidencia en el diario de clase de la docente para tener un antecedente interno.","Pedirle a la alumna que perdone al personal de apoyo para evitar problemas administrativos en la escuela.","Solicitar a la madre o padre que firme una carta de perdón para no activar las instancias legales externas."],
    correcta:0
},
{
    titulo:"Nivel Secundaria (Intervención y Medidas de No Repetición)",
    historia:'En una secundaria técnica, se confirma un caso donde un docente de taller ha utilizado lenguaje humillante y denigrante de forma reiterada contra un grupo de alumnos (maltrato emocional). Una vez que se ha realizado la intervención inicial y se ha garantizado la seguridad de los estudiantes, la escuela debe establecer medidas de "no repetición".',
    pregunta:'¿Cuál de las siguientes acciones corresponde a una medida de "no repetición" y prevención secundaria según el protocolo?',
    opciones:["Cambiar a los alumnos afectados de grupo para que no vuelvan a ver al docente.","Gestionar e implementar jornadas de capacitación y formación sobre derechos de la infancia, disciplina formativa y desarrollo socioemocional para toda la comunidad escolar.","Ocultar el caso ante la supervisión escolar para no dañar la imagen del plantel y evitar que se repita.","Solicitar a los padres que firmen una Carta compromiso como única medida de solución al conflicto con el docente."],
    correcta:1
}
];

let nivel = 0;
let seleccion = null;

// Cargar caso
function cargarCaso(){
    const caso = casos[nivel];

    document.getElementById("tituloCaso").innerText = caso.titulo;
    document.getElementById("historia").innerText = caso.historia;
    document.getElementById("pregunta").innerText = caso.pregunta;

    let opcionesHTML = "";
    caso.opciones.forEach((op,i)=>{
        opcionesHTML += `<div class="opcion" onclick="seleccionar(${i},this)">${op}</div>`;
    });

    document.getElementById("opciones").innerHTML = opcionesHTML;
    document.getElementById("mensaje").innerHTML = "";

    // 👇 CONTROL DE BOTONES
    document.getElementById("btnNext").style.display="none";
    document.getElementById("btnRetry").style.display="none";

    seleccion = null;

    actualizarProgreso();
}

// Selección
function seleccionar(i,el){
    document.querySelectorAll(".opcion").forEach(o=>o.classList.remove("selected"));
    el.classList.add("selected");
    seleccion = i;
}

// Verificar
function verificar(){
    if(seleccion===null) return;

    const correcto = casos[nivel].correcta;
    const opciones = document.querySelectorAll(".opcion");

    // Reset estilos
    opciones.forEach(o=>o.classList.remove("correcta","incorrecta"));

    if(seleccion===correcto){

        opciones[seleccion].classList.add("correcta");

        document.getElementById("mensaje").innerText="✔ Correcto";
        document.getElementById("mensaje").style.color="green";

        // 👇 SOLO SIGUIENTE
        document.getElementById("btnNext").style.display="inline-block";
        document.getElementById("btnRetry").style.display="none";

        document.getElementById("p"+(nivel+1)).classList.add("completo");

    }else{

        opciones[seleccion].classList.add("incorrecta");

        document.getElementById("mensaje").innerText="❌ Incorrecto, intenta de nuevo";
        document.getElementById("mensaje").style.color="red";

        // 👇 SOLO REINTENTAR
        document.getElementById("btnRetry").style.display="inline-block";
        document.getElementById("btnNext").style.display="none";
    }
}

// Reintentar
function reiniciarIntento(){
    cargarCaso();
}

// Siguiente
function siguienteCaso(){
    nivel++;
    if(nivel<casos.length){
        cargarCaso();
    }else{
        document.querySelector(".card").innerHTML=
        "<h2 style='text-align:center;color:green;'>🎉 Has completado todos los casos</h2>";
    }
}

// Progreso
function actualizarProgreso(){
    document.querySelectorAll(".paso").forEach(p=>p.classList.remove("activo"));
    document.getElementById("p"+(nivel+1)).classList.add("activo");
}

// Inicializar
cargarCaso();