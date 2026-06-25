function mostrarPM1(){

        let contenido = document.getElementById("contenido-pm");
        contenido.classList.remove("detalle-pm-animado");
        void contenido.offsetWidth;
        contenido.classList.add("detalle-pm-animado");
        contenido.innerHTML = `

            <h2 style="color:#f4c300; text-align:center; margin-bottom:50px;">
                PM1 - 250 Horas
            </h2>

            <div class="actividad">
                <img src="img/aceite_motor.jpg">
                <div class="actividad-texto">
                    <h3>Inspección del aceite del motor</h3>
                    <p>
                        Verificación del nivel y condición del aceite del motor.
                        Se inspecciona posible contaminación, pérdida de viscosidad
                        o presencia de partículas metálicas.
                    </p>
                </div>
            </div>

            <div class="actividad">
                <img src="img/filtro_combustible.jpg">
                <div class="actividad-texto">
                    <h3>Revisión del sistema de combustible</h3>
                    <p>
                        Inspección del separador de agua y revisión del sistema
                        de combustible para evitar contaminación y fallas de inyección.
                    </p>
                </div>
            </div>

            <div class="actividad">
                <img src="img/lubricacion_general.jpg">
                <div class="actividad-texto">
                    <h3>Lubricación general</h3>
                    <p>
                        Lubricación de pasadores, articulaciones y componentes móviles
                        utilizando grasa recomendada Caterpillar para reducir desgaste.
                    </p>
                </div>
            </div>

            <div class="actividad">
                <img src="img/hidraulico.jpg">
                <div class="actividad-texto">
                    <h3>Inspección del sistema hidráulico</h3>
                    <p>
                        Verificación de fugas hidráulicas, estado de mangueras,
                        presión del sistema y nivel de aceite hidráulico.
                    </p>
                </div>
            </div>

            <div class="actividad">
                <img src="img/neumaticos.jpg">
                <div class="actividad-texto">
                    <h3>Inspección de neumáticos</h3>
                    <p>
                        Revisión de presión, desgaste irregular, cortes y daños
                        estructurales en los neumáticos del cargador frontal.
                    </p>
                </div>
            </div>

            <div class="actividad">
                <img src="img/radiador.jpg">
                <div class="actividad-texto">
                    <h3>Inspección del sistema de enfriamiento</h3>
                    <p>
                        Comprobación del nivel de refrigerante, limpieza del radiador
                        e inspección de posibles fugas en el sistema.
                    </p>
                </div>
            </div>

            <div class="actividad">
                <img src="img/frenos.jpg">
                <div class="actividad-texto">
                    <h3>Verificación del sistema de frenos</h3>
                    <p>
                        Inspección del funcionamiento de frenos de servicio y freno
                        de estacionamiento para garantizar seguridad operacional.
                    </p>
                </div>
            </div>

            <div class="actividad">
                <img src="img/estructura.jpg">
                <div class="actividad-texto">
                    <h3>Inspección estructural del equipo</h3>
                    <p>
                        Revisión visual del cucharón, bastidor, articulaciones,
                        soldaduras y componentes estructurales del cargador.
                    </p>
                </div>
            </div>
        `;
    window.scrollTo({
        top: document.getElementById("detalle-pm").offsetTop - 50,
        behavior: "smooth"
    });
}

function marcarActividad(checkbox){
    let actividad = checkbox.closest(".actividad");
    if(checkbox.checked){
        actividad.classList.add("actividad-completada");
    }else{
        actividad.classList.remove("actividad-completada");
    }
    actualizarProgreso();
}

function actualizarProgreso(){
    let checkboxes = document.querySelectorAll(
        '.titulo-actividad input[type="checkbox"]'
    );
    let completadas = 0;
    checkboxes.forEach(function(checkbox){
        if(checkbox.checked){
            completadas++;
        }
    });
    let total = checkboxes.length;
    let porcentaje = (completadas / total) * 100;
    document.getElementById("barra-progreso")
    .style.width = porcentaje + "%";
    document.getElementById("texto-progreso")
    .innerText =
    completadas + " de " + total +
    " actividades completadas";
}

function generarOT(){
    let actividades = [];
    let lista = document.querySelectorAll(".actividad");
    lista.forEach(function(actividad){
        let checkbox = actividad.querySelector("input");
        let nombre = actividad.querySelector(
            ".nombre-actividad"
        ).innerText;
        let estado = checkbox.checked
        ? "REALIZADA"
        : "NO REALIZADA";
        actividades.push({
            nombre:nombre,
            estado:estado
        });
    });
    localStorage.setItem(
        "actividadesOT",
        JSON.stringify(actividades)
    );
    window.location.href = "ot.html";
}

window.onload = function(){
    let lista = document.getElementById(
        "lista-actividades"
    );
    if(lista){
        let actividades = JSON.parse(
            localStorage.getItem("actividadesOT")
        );
        if(actividades){
            actividades.forEach(function(actividad){
                lista.innerHTML += `
                    <div class="actividad-ot ${actividad.estado}">
                        <strong>${actividad.estado}</strong>
                        <br><br>
                            ${actividad.nombre}
                    </div>
                `;
            });
        }
    }
}

let btnMateriales =
document.getElementById("btnMateriales");
if(btnMateriales){
    btnMateriales.addEventListener("click", function(){
        document.getElementById("materiales")
        .scrollIntoView({
            behavior:"smooth"
        });
    });
}

let btnPM = document.getElementById("btnPM");
if(btnPM){
    btnPM.addEventListener("click", function(){
        document.getElementById("seccion-pms")
        .scrollIntoView({
            behavior:"smooth"
        });
    });
}

