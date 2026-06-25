const buscador = document.getElementById("buscador-actividad");
const filtroSistema = document.getElementById("filtro-sistema");
const filtroPM = document.getElementById("filtro-pm");
const infoPM={
        "50 HRS":{
        orden:1,
        acumula:["50 HRS"]
    },
    "PM1":{
        orden:2,
        acumula:[
            "50 HRS",
            "PM1"
        ]
    },
    "PM2":{
        orden:3,
        acumula:[
            "50 HRS",
            "PM1",
            "PM2"
        ]
    },
    "PM3":{
        orden:4,
        acumula:[
            "50 HRS",
            "PM1",
            "PM2",
            "PM3"
        ]
    },
    "PM4":{
        orden:5,
        acumula:[
            "50 HRS",
            "PM1",
            "PM2",
            "PM3",
            "PM4"
        ]
    }
};

function cargarPMsDinamicos(){
    filtroPM.innerHTML=`
    <option>
    Todos los PM
    </option>
    `;
    const pms=
    [
        ...new Set(
            actividades.map(
                act=>act.pm
            )
        )
    ]
    .sort((a,b)=>{
        const ia=
        infoPM[a]?.orden ?? 999;
        const ib=
        infoPM[b]?.orden ?? 999;
        if(
            ia===-1 &&
            ib===-1
        ){
            return a.localeCompare(b);
        }
        if(ia===-1){
            return 1;
        }
        if(ib===-1){
            return -1;
        }
        return ia-ib;
    });
    pms.forEach(pm=>{
        const opcion=
        document.createElement("option");
        opcion.value=pm;
        opcion.textContent=pm;
        filtroPM.appendChild(
            opcion
        );
    });
}

function cargarSistemasDinamicos(){
    filtroSistema.innerHTML=`
    <option>
    Todos los sistemas
    </option>
    `;
    const sistemas=[
        ...new Set(
            actividades.map(
                act=>act.sistema
            )
        )
    ];
    sistemas.forEach(sistema=>{
        const opcion=
        document.createElement("option");
        opcion.value=sistema;
        opcion.textContent=sistema;
        filtroSistema.appendChild(opcion);
    });
}

const cuerpoTabla = document.getElementById("cuerpo-tabla");
const resultadosBusqueda =
document.getElementById("resultados-busqueda");
let actividadSeleccionada = null;

function filtrarActividades(){
    const texto = buscador.value.toLowerCase();
    const sistema =
    filtroSistema.value.trim();
    const pm =
    filtroPM.value.trim();
    const resultados = actividades.filter(act => {
        const coincideTexto =
        act.actividad.toLowerCase().includes(texto);
        const coincideSistema =
        sistema === "Todos los sistemas"
        || act.sistema === sistema;
        const coincidePM =
        pm === "Todos los PM"
        || act.pm.trim() === pm;
        return coincideTexto
        && coincideSistema
        && coincidePM;
    });
    mostrarResultados(resultados);
    return resultados;
}

function mostrarResultados(resultados){
    resultadosBusqueda.innerHTML = "";
    if(resultados.length === 0){
        resultadosBusqueda.style.display = "none";
        return;
    }
    resultadosBusqueda.style.display = "block";
    resultados.forEach(actividad => {
        const item =
        document.createElement("div");
        item.classList.add("resultado-item");
        item.innerHTML = `
            <strong>
                ${actividad.sistema}
            </strong>
            <span>
                ${actividad.actividad}
                (${actividad.pm})
            </span>
        `;
        item.addEventListener("click", () => {
            agregarActividadTabla(actividad);
            buscador.value = "";
            resultadosBusqueda.innerHTML = "";
            resultadosBusqueda.style.display = "none";
            buscador.blur();
        });
        resultadosBusqueda.appendChild(item);
    });
}

buscador.addEventListener("input", filtrarActividades);
buscador.addEventListener("focus", filtrarActividades);
filtroSistema.addEventListener("change", filtrarActividades);
filtroPM.addEventListener("change", filtrarActividades);

let cargandoTemporal=false;
let sistemasAgregados = {};

function agregarActividadTabla(actividad){
    if(!actividad.id){
        actividad.id=
        Date.now()+Math.random();
    }

    const existe=
    [...cuerpoTabla.querySelectorAll("tr")]
    .some(f=>{
        const descripcion=
        f.children[2]
        ?.textContent
        .trim();
        return(
            f.dataset.sistema
            ===actividad.sistema
            &&
            descripcion
            ===actividad.actividad
        );
    });

    
    if(existe){
        alert(
        "Esta actividad ya fue agregada."
        );
        return;
    }          

    if(!sistemasAgregados[actividad.sistema]){
        const numeroSistema =
        Object.keys(sistemasAgregados).length + 1;
        sistemasAgregados[actividad.sistema] = {
            numero:numeroSistema,
            actividades:0
        };
        const filaSistema = document.createElement("tr");
        filaSistema.classList.add("fila-sistema");
        filaSistema.dataset.sistema =
        actividad.sistema;

        filaSistema.innerHTML = `
        <td></td>
        <td>
            ${numeroSistema}
        </td>
        <td class="nombre-sistema">
            ${actividad.sistema}
        </td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        `;
        cuerpoTabla.appendChild(filaSistema);
    }
    sistemasAgregados[actividad.sistema].actividades++;
    const numeroSistema =
    sistemasAgregados[actividad.sistema].numero;
    const numeroActividad =
    sistemasAgregados[actividad.sistema].actividades;
    const filaActividad = 
    document.createElement("tr");
    filaActividad.dataset.sistema =
    actividad.sistema;
    filaActividad.dataset.id=
    actividad.id;
    filaActividad.dataset.pm=
    actividad.pm;
    filaActividad.innerHTML = `
        <td>
            <button class="btn-eliminar">
            ✖
            </button>
            </td>
            <td>
            ${numeroSistema}.${numeroActividad}
            </td>
            <td>
            ${actividad.actividad}
        </td>
        <td>
            <select class="select-accion">
                <option>Obtener</option>
                <option>Inspeccionar</option>
                <option>Limpiar</option>
                <option>Reemplazar</option>
                <option>Comprobar</option>
                <option>Probar</option>
                <option>Drenar</option>
                <option>Lubricar</option>
                <option>Otros...</option>
            </select>
            <div class="contenedor-accion-personal"
                style="display:none;">
                <input
                class="input-accion-personal"
                type="text"
                placeholder="Escriba acción">
                <button
                    class="btn-volver-accion">
                    ▼
                </button>
            </div>
        </td>

        <td>
            <select class="select-tiempo">
                <option>30 min</option>
                <option>1 h</option>
                <option>2 h</option>
                <option>3 h</option>
                <option>4 h</option>
                <option>5 h</option>
                <option>Otro...</option>
            </select>
            <div class="contenedor-tiempo-personal"
                style="display:none;">
                <input
                class="input-tiempo-personal"
                type="text"
                placeholder="Ingrese tiempo">
                <button
                class="btn-volver-tiempo">
                ▼
                </button>
            </div>
        </td>

        <td>
            <input
            class="input-responsable"
            type="text"
            value="${actividad.responsable || ''}"
            placeholder="Responsable">
        </td>

        <td>
            <input
            class="input-codigo"
            type="text"
            value="${actividad.codigo || ''}"
            placeholder="N° Parte / SAE">
        </td>

        <td>
            <input
            class="input-cantidad"
            type="text"
            value="${actividad.cantidad || 'N/A'}"
            placeholder="N/A">
        </td>

        <td>
            <select class="select-unidad">
                <option
                    ${actividad.unidad==="N/A"?"selected":""}>
                    N/A
                </option>
                <option
                    ${actividad.unidad==="L"?"selected":""}>
                    L
                </option>
                <option
                    ${actividad.unidad==="mL"?"selected":""}>
                    mL
                </option>
                    <option
                    ${actividad.unidad==="kg"?"selected":""}>
                    kg
                </option>
                <option
                    ${actividad.unidad==="Und"?"selected":""}>
                    Und
                </option>
                <option
                    ${actividad.unidad==="Juego"?"selected":""}>
                    Juego
                </option>
            </select>
        </td>
    `;

    const filasSistema =
    [...cuerpoTabla.querySelectorAll("tr")]
    .filter(f=>
        f.dataset.sistema
        ===
        actividad.sistema
    );

    const ultimaFila=
    filasSistema[
        filasSistema.length-1
    ];

    if(ultimaFila){
        ultimaFila.after(
            filaActividad
        );
    }

    else{
        cuerpoTabla.appendChild(
            filaActividad
        );
    }

    //if(!cargandoTemporal){
    //guardarProgramaTemporal();
    //}

    const selectAccion =
    filaActividad.querySelector(".select-accion");

    const contenedorAccion=
    filaActividad.querySelector(
        ".contenedor-accion-personal"
    );

    const inputAccionPersonal=
    filaActividad.querySelector(
        ".input-accion-personal"
    );

    inputAccionPersonal
    .addEventListener(
        "input",
        guardarProgramaTemporal
    );

    const accionesDefecto=[
        "Obtener",
        "Inspeccionar",
        "Limpiar",
        "Reemplazar",
        "Comprobar",
        "Probar",
        "Drenar",
        "Lubricar"
    ];

    if(
        actividad.accion
        &&
        !accionesDefecto.includes(
            actividad.accion
        )
    ){
        selectAccion.style.display=
        "none";
        contenedorAccion.style.display=
        "flex";
        inputAccionPersonal.value=
        actividad.accion;
    }

    else if(
        actividad.accion
    ){
        selectAccion.value=
        actividad.accion;
    }

    const btnVolverAccion =
    filaActividad.querySelector(".btn-volver-accion");

    selectAccion.addEventListener("change",()=>{
        if(selectAccion.value==="Otros..."){
            selectAccion.style.display="none";
            contenedorAccion.style.display="flex";
        }

        if(
            selectAccion.value!=="Otros..."
        ){
            inputAccionPersonal.value="";
        }
        guardarProgramaTemporal();
    });

    btnVolverAccion.addEventListener("click",()=>{
        inputAccionPersonal.value="";
        contenedorAccion.style.display="none";
        selectAccion.style.display="block";
        selectAccion.value="Obtener";
        guardarProgramaTemporal();
    });

    const selectTiempo =
    filaActividad.querySelector(".select-tiempo");

    const contenedorTiempo =
    filaActividad.querySelector(
        ".contenedor-tiempo-personal"
    );

    const inputTiempoPersonal=
    filaActividad.querySelector(
        ".input-tiempo-personal"
    );

    inputTiempoPersonal
    .addEventListener(
        "input",
        guardarProgramaTemporal
    );

    const btnVolverTiempo =
    filaActividad.querySelector(
        ".btn-volver-tiempo"
    );

    const tiemposDefecto=[
        "30 min",
        "1 h",
        "2 h",
        "3 h",
        "4 h",
        "5 h"
    ];

    if(
        actividad.tiempo
        &&
        !tiemposDefecto.includes(
            actividad.tiempo
        )
    ){
        selectTiempo.style.display=
        "none";
        contenedorTiempo.style.display=
        "flex";
        inputTiempoPersonal.value=
        actividad.tiempo;
    }

    else if(
        actividad.tiempo
    ){
        selectTiempo.value=
        actividad.tiempo;
    }

    selectTiempo.addEventListener("change",()=>{
        if(selectTiempo.value==="Otro..."){
            selectTiempo.style.display="none";
            contenedorTiempo.style.display="flex";
        }

        if(
            selectTiempo.value!=="Otro..."
        ){
            inputTiempoPersonal.value="";
        }
        guardarProgramaTemporal();
    });

    btnVolverTiempo.addEventListener("click",()=>{
        inputTiempoPersonal.value="";
        contenedorTiempo.style.display="none";
        selectTiempo.style.display="block";
        selectTiempo.value="30 min";
        guardarProgramaTemporal();
    });


    filaActividad
    .querySelector(
        ".input-responsable"
    )
    .addEventListener(
        "input",
        guardarProgramaTemporal
    );
    
    filaActividad
    .querySelector(
        ".input-codigo"
    )
    .addEventListener(
        "input",
        guardarProgramaTemporal
    );
    
    filaActividad
    .querySelector(
        ".input-cantidad"
    )
    .addEventListener(
        "input",
        guardarProgramaTemporal
    );
        
    filaActividad
    .querySelector(
        ".select-unidad"
    )
    .addEventListener(
        "change",
        guardarProgramaTemporal
    );

    if(!cargandoTemporal){
        guardarProgramaTemporal();
    }

    const btnEliminar =
    filaActividad.querySelector(".btn-eliminar");

    btnEliminar.addEventListener("click", () => {
        const sistemaActual =
        filaActividad.dataset.sistema;
        filaActividad.remove();
        const actividadesRestantes =
        document.querySelectorAll(
            `tr[data-sistema="${sistemaActual}"]`
        );

        if(actividadesRestantes.length === 1){
            actividadesRestantes[0].remove();
            delete sistemasAgregados[sistemaActual];
        }
        actualizarNumeracion();
        guardarProgramaTemporal();
    });
}


document.addEventListener("click", (e) => {
    if(
        !e.target.closest(".contenedor-busqueda")
    ){
        resultadosBusqueda.style.display = "none";
    }
});

const btnContinuar=
document.getElementById(
    "btn-continuar"
);

console.log(btnContinuar);

btnContinuar.addEventListener("click",()=>{
    const actividadesSeleccionadas=[];
    const filas=
    cuerpoTabla.querySelectorAll("tr");
    let sistemaActual="";
    filas.forEach(fila=>{
        if(
            fila.classList.contains(
                "fila-sistema"
            )
        ){
            sistemaActual=
            fila.querySelector(
            ".nombre-sistema"
            ).textContent.trim();
            return;
        }

        if(
            fila.querySelector(
                ".btn-eliminar"
            )
        ){
            const celdas=
            fila.querySelectorAll("td");
            actividadesSeleccionadas.push({
                id:
                fila.dataset.id,
                item:
                celdas[1]
                .textContent.trim(),
                descripcion:
                celdas[2]
                .textContent.trim(),
                pm:
                fila.dataset.pm,
                sistema:
                sistemaActual
            });
        }
    });

    console.log(actividadesSeleccionadas);

    localStorage.setItem(
        "actividadesPrograma",
        JSON.stringify(
            actividadesSeleccionadas
        )
    );
    window.location.href=
    "programa-fechas.html";
});




function guardarProgramaTemporal(){
    const filas=
    [...cuerpoTabla.querySelectorAll("tr")]
    .filter(f=>
        f.querySelector(".btn-eliminar")
    );
    const datos=
    filas.map(fila=>{
        const celdas=
        fila.querySelectorAll("td");

        return{
            id:
            fila.dataset.id,
            item:
            celdas[1].textContent.trim(),
            descripcion:
            celdas[2].textContent.trim(),
            sistema:
            fila.dataset.sistema,
            pm:
            fila.dataset.pm,
            accion:
            fila.querySelector(
                ".input-accion-personal"
            )?.value
            ||
            fila.querySelector(
                ".select-accion"
            )?.value,
            tiempo:
            fila.querySelector(
                ".input-tiempo-personal"
            )?.value
            ||
            fila.querySelector(
                ".select-tiempo"
            )?.value,
            responsable:
            fila.querySelector(
                ".input-responsable"
            )?.value,
            codigo:
            fila.querySelector(
                ".input-codigo"
            )?.value,
            cantidad:
            fila.querySelector(
                ".input-cantidad"
            )?.value,
            unidad:
            fila.querySelector(
                ".select-unidad"
            )?.value
        };
    });
    localStorage.setItem(
        "programaTemporal",
        JSON.stringify(datos)
    );
    console.log(
        "GUARDADO",
        datos
    );
}

window.addEventListener("load",()=>{
    cargarSistemasDinamicos();
    cargarPMsDinamicos();
    cargandoTemporal=true;
        const datos=
        JSON.parse(
            localStorage.getItem(
                "programaTemporal"
            )
        )||[];
        datos.forEach(act=>{
            agregarActividadTabla({
                id:act.id,
                sistema:act.sistema,
                actividad:act.descripcion,
                pm:act.pm,
                accion:act.accion,
                tiempo:act.tiempo,
                responsable:act.responsable,
                codigo:act.codigo,
                cantidad:act.cantidad,
                unidad:act.unidad
            });
        });
    cargandoTemporal=false;
});


const btnReiniciarPrograma=
document.getElementById(
    "btn-reiniciar-programa"
);

btnReiniciarPrograma
.addEventListener("click",()=>{
    if(
        confirm(
            "¿Desea borrar todas las actividades?"
        )
    ){
        cuerpoTabla.innerHTML="";
        sistemasAgregados={};
        localStorage.setItem(
            "sistemasOcultos",
            JSON.stringify([])
        );
        localStorage.removeItem(
            "programaTemporal"
        );
        localStorage.removeItem(
            "actividadesPrograma"
        );
        localStorage.removeItem(
            "programacionFechas"
        );
        localStorage.removeItem(
            "mesesActivos"
        );
        localStorage.removeItem(
            "sistemasOcultos"
        );
    }
});

function actualizarNumeracion(){
    const filasSistema=
    cuerpoTabla.querySelectorAll(".fila-sistema");
    let numeroSistema=1;
    filasSistema.forEach(filaSistema=>{
        const sistema=
        filaSistema.dataset.sistema;
        filaSistema.children[1].textContent=
        numeroSistema;
        const actividades=
        [...cuerpoTabla.querySelectorAll(
            `tr[data-sistema="${sistema}"]`
        )]
        .filter(f=>
            f.querySelector(".btn-eliminar")
        );
        actividades.forEach((fila,index)=>{
            fila.children[1].textContent=
            numeroSistema+"."+(index+1);
        });
        numeroSistema++;
    });
}

function tablaTieneDatos(){
    return cuerpoTabla.querySelector(
        ".btn-eliminar"
    )!==null;
}

function limpiarPrograma(){
    cuerpoTabla.innerHTML="";
    sistemasAgregados={};
    localStorage.removeItem(
        "programaTemporal"
    );
}

const botonesPM=
document.querySelectorAll(
    ".boton-pm"
);

console.log(botonesPM);

botonesPM.forEach(btn=>{
    btn.addEventListener("click",()=>{
        const pmSeleccionado=
        btn.dataset.pm;
        console.log(pmSeleccionado);
        if(tablaTieneDatos()){
            const confirmar=
            confirm(
                "Ya existen actividades agregadas.\n\n"+
                "¿Desea reemplazarlas por la configuración "+
                pmSeleccionado+"?"
            );
            if(!confirmar){
                return;
            }
        }
        
        console.log(
            "Continuar con:",
            pmSeleccionado
        );

        const pmsAcumulados=
        infoPM[pmSeleccionado].acumula;
        console.log(
            "PMs acumulados:"
        );
        console.log(
            pmsAcumulados
        );

        const actividadesFiltradas=
        actividades.filter(act=>
            pmsAcumulados.includes(
                act.pm
            )
        );

        console.log(
            actividadesFiltradas
        );

        limpiarPrograma();
        
        actividadesFiltradas.forEach(act=>{
            agregarActividadTabla(act);
        }); 
    });
});