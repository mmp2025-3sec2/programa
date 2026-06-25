const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre"
];

const semanasPorMes={
    0:4, // Enero
    1:4, // Febrero
    2:5, // Marzo
    3:4, // Abril
    4:4, // Mayo
    5:5, // Junio
    6:4, // Julio
    7:5, // Agosto
    8:4, // Septiembre
    9:4, // Octubre
    10:5, // Noviembre
    11:4 // Diciembre
};

function obtenerColumnaReal(mes,semana){
    let columna=3;
    for(let i=0;i<mesesActivos.length;i++){
        const mesActual=
        mesesActivos[i];
        if(mesActual===mes){
            columna+=(
                semana-1
            );
            return columna;
        }
        columna+=
        semanasPorMes[mesActual];
    }
    return null;
}

function obtenerMesSemanaReal(indice){
    let acumulado=0;
    for(let i=0;i<mesesActivos.length;i++){
        const mes=mesesActivos[i];
        const semanas=
        semanasPorMes[mes];
        if(indice<acumulado+semanas){
            return{
                mes:mes,
                semana:
                indice-acumulado+1
            };
        }
        acumulado+=semanas;
    }
    return null;
}


const btnGenerar =
document.getElementById("btn-generar");
const btnExportar=
document.getElementById(
    "btn-exportar-excel"
);
const mesInicio =
document.getElementById("mes-inicio");
const mesFin =
document.getElementById("mes-fin");
const contenedor =
document.getElementById("contenedor-programacion");

let inicioActual=0;
let finActual=0;
let mesesActivos=[];

const mesesGuardados=
JSON.parse(
    localStorage.getItem(
        "mesesActivos"
    )
)||[];

if(
    mesesGuardados.length>0
){
    mesesActivos=
    mesesGuardados;
}

let programacion=[];

const datosGuardados=
JSON.parse(
    localStorage.getItem(
        "programacionFechas"
    )
)||[];
programacion=
datosGuardados;

localStorage.setItem(
    "programacionFechas",
    JSON.stringify(
        programacion
    )
);    

let bloqueandoGuardado=false;
let arrastrando=false;
let modoArrastre="pintar";

const coloresPM={
    "50 HRS":"pm50-activo",
    "100 HRS":"pm100-activo",
    "250 HRS":"pm250-activo",
    "500 HRS":"pm500-activo",
    "1000 HRS":"pm1000-activo",
    "2000 HRS":"pm2000-activo",
    "PM1":"pm1-activo",
    "PM2":"pm2-activo",
    "PM3":"pm3-activo",
    "PM4":"pm4-activo"
};

btnGenerar.addEventListener("click",()=>{
    const inicio =
    meses.indexOf(mesInicio.value);
    const fin =
    meses.indexOf(mesFin.value);
    if(fin < inicio){
        alert(
            "El mes final debe ser posterior al mes inicial"
        );
        return;
    }
    inicioActual=inicio;
    finActual=fin;
    mesesActivos=[];
    for(let i=inicio;i<=fin;i++){
        mesesActivos.push(i);
    }
    localStorage.setItem(
        "mesesActivos",
        JSON.stringify(
            mesesActivos
        )
    );
    generarTablaFechas(inicio,fin);
    btnExportar.style.display=
    "inline-block";
});

const actividadesPrograma=
JSON.parse(
    localStorage.getItem(
        "actividadesPrograma"
    )
)||[];

console.log("ACTIVIDADES");
console.log(actividadesPrograma);
console.log("PROGRAMACION");
console.log(programacion);

programacion=
programacion.filter(reg=>
    actividadesPrograma.some(act=>
        String(act.id)
        ===
        String(reg.id)
    )
);

localStorage.setItem(
    "programacionFechas",
    JSON.stringify(
        programacion
    )
);

console.log(actividadesPrograma);

let sistemasOcultos=
JSON.parse(
    localStorage.getItem(
        "sistemasOcultos"
    )
)||[];

function generarTablaFechas(inicio,fin){
    contenedor.innerHTML="";
    const tabla=
    document.createElement("table");
    tabla.classList.add("tabla-fechas");
    let colgroup=`
        <colgroup>
        <col style="width:55px">
        <col style="width:450px">
        <col style="width:90px">
    `;

    mesesActivos.forEach(i=>{
        const semanas=
        semanasPorMes[i];
        for(
            let s=1;
            s<=semanas;
            s++
        ){
            colgroup+=`
            <col style="width:48px">
            `;
        }
    });

    colgroup+=`
        </colgroup>
    `;

    let fila1=`
        <tr>
        <th rowspan="2">
            Item
        </th>
        <th rowspan="2">
            Descripción
        </th>
        <th rowspan="2">
            PM
        </th>
    `;

    let fila2="";
    fila2+="<tr>";

    mesesActivos.forEach(i=>{
        const semanas=
        semanasPorMes[i];
        fila1+=`
            <th colspan="${semanas}"
            class="mes-encabezado"
            data-mes="${i}">
                <div class="contenedor-mes">
                    <span>
                        ${meses[i]}
                    </span>
                    <button
                        class="btn-borrar-mes"
                        data-mes="${i}">
                        ✖
                    </button>
                </div>
            </th>
        `;

        for(let s=1;s<=semanas;s++){
            const esUltimaSemana=
            s===semanas;
            const esUltimoMes=
            i===mesesActivos[
                    mesesActivos.length-1
            ];
            const ultima=
                (
                    esUltimaSemana
                    &&
                    !esUltimoMes
                )
                ?
                "borde-fin-mes"
                :
            "";
            fila2+=`
                <th class="${ultima}">
                    S${s}
                </th>
            `;
        }
    });

    fila1+=`</tr>`;
    fila2+=`</tr>`;

    let cuerpo="";
    let numeroSistema=0;
    let sistemaActual="";

    actividadesPrograma.forEach(act=>{
        if(
            act.sistema
            !==
            sistemaActual
        ){
            numeroSistema++;
            sistemaActual=
            act.sistema;
            cuerpo+=`
                <tr
                class="fila-padre"
                data-sistema="${act.sistema}"
                >
                    <td class="item-sistema">
                        ${numeroSistema}
                    </td>
                    <td colspan="${
                            2+
                            mesesActivos.reduce(
                                (total,mes)=>
                                total+
                                semanasPorMes[mes],
                                0
                            )
                        }">
                        <span
                            class="flecha-sistema">
                            ${
                                sistemasOcultos.includes(
                                    act.sistema
                                )
                                ?
                                "►"
                                :
                                "▼"
                            }
                        </span>
                        ${act.sistema}
                    </td>
                </tr>
            `;
        }        

        const oculto=
        sistemasOcultos.includes(
            act.sistema
        );

        cuerpo+=`
            <tr
            style="${
                oculto?
                "display:none":
                ""
            }"
            class="fila-actividad"
            data-sistema="${act.sistema}"
            data-id="${act.id}"
            data-pm="${act.pm}"
            >
                <td>
                    ${act.item}
                </td>
                <td class="descripcion-actividad">
                    ${act.descripcion}
                </td>
                <td>
                    ${act.pm}
                </td>
                `;

                mesesActivos.forEach(i=>{
                    const semanas=
                    semanasPorMes[i];
                    for(let s=1;s<=semanas;s++){
                        const esUltimaSemana=
                        s===semanas;
                        const esUltimoMes=
                        i===mesesActivos[
                                mesesActivos.length-1
                        ];
                        const claseBorde=
                        (
                            esUltimaSemana
                            &&
                            !esUltimoMes
                        )
                        ?
                        "borde-fin-mes"
                        :
                        "";
                        cuerpo+=`
                            <td class="
                            celda-fecha
                            ${claseBorde}
                            ">
                            </td>
                        `;
                    }
                });
                cuerpo+=`
            </tr>
        `;
    });

    tabla.innerHTML=
    `
        ${colgroup}
        <thead>
            ${fila1}
            ${fila2}
        </thead>
        <tbody>
            ${cuerpo}
        </tbody>
    `;

    contenedor.appendChild(tabla);
    bloqueandoGuardado=true;
    programacion.forEach(reg=>{
        const filas=
        [...tabla.querySelectorAll(
            "tbody tr"
        )]
        .filter(f=>
            f.dataset.pm
        );
        const fila=
        filas.find(f=>
            f.dataset.id
            ==
            reg.id
        );
        if(!fila)return;
        const columna=
        obtenerColumnaReal(
            reg.mes,
            reg.semana
        );
        if(columna===null){
            return;
        }
        const celda=
        fila.children[columna];
        if(!celda)return;
        celda.classList.add(
            "activa"
        );
        const clasePM=
        coloresPM[reg.pm];
        if(clasePM){
            celda.classList.add(
                clasePM
            );
        }
    });

    bloqueandoGuardado=false;
    const botonesMes=
    tabla.querySelectorAll(
    ".btn-borrar-mes");

    botonesMes.forEach(btn=>{
        btn.addEventListener("click",()=>{
            const mesEliminar=
            parseInt(
                btn.dataset.mes
            );
            const confirmar=
            confirm(
                `⚠ Se perderán todas las programaciones del mes ${meses[mesEliminar]}.
                • Programaciones
                • Colores
                • Datos almacenados
                Esta acción no se puede deshacer.
                ¿Desea continuar?`
            );
            if(!confirmar){
                return;
            }

            /* Eliminar registros del mes */
            programacion=
            programacion.filter(reg=>
                reg.mes!==mesEliminar
            );
            localStorage.setItem(
                "programacionFechas",
                JSON.stringify(programacion)
            );
            /* Eliminar mes */
            mesesActivos=
            mesesActivos.filter(
                m=>m!==mesEliminar
            );
            localStorage.setItem(
                "mesesActivos",
                JSON.stringify(mesesActivos)
            );
            /* Regenerar */
            generarTablaFechas(
                inicioActual,
                finActual
            );
        });
    });

    const celdas=
    tabla.querySelectorAll(".celda-fecha");
    document.addEventListener(
        "mouseup",
        ()=>{
            arrastrando=false;
        }
    );

    celdas.forEach(celda=>{
        celda.addEventListener("mousedown",()=>{
            arrastrando=true;
            modoArrastre=
            celda.classList.contains(
                "activa"
            )
            ?
            "borrar"
            :
            "pintar";

            const fila=
            celda.parentElement;
            const pm=
            fila.dataset.pm;
            const item=
            fila.children[0]
            .textContent.trim();
            const id=
            fila.dataset.id;

            if(celda.classList.contains("activa")){
                const columna=
                celda.cellIndex;
                const indice=
                columna-3;
                const datos=
                obtenerMesSemanaReal(
                    indice
                );
                const mes=
                datos.mes;
                const semana=
                datos.semana;
                programacion=
                programacion.filter(p=>
                    !(
                        p.id===id
                        &&
                        p.mes===mes
                        &&
                        p.semana===semana
                    )
                );
                localStorage.setItem(
                    "programacionFechas",
                    JSON.stringify(
                        programacion
                    )
                );
                celda.classList.remove(
                    "activa",
                    "pm50-activo",
                    "pm1-activo",
                    "pm2-activo",
                    "pm3-activo",
                    "pm4-activo"
                );
                return;
            }

            celda.classList.add("activa");
            const clasePM=
            coloresPM[pm];

            if(clasePM){
                celda.classList.add(
                    clasePM
                );
            }

            const columna=
            celda.cellIndex;
            const indice=
            columna-3;
            console.log(
                "cellIndex:",
                celda.cellIndex
            );
            console.log(
                "indice:",
                indice
            );

            
            const datos=
                obtenerMesSemanaReal(
                indice
            );
            const mes=
            datos.mes;
            const semana=
            datos.semana;

            console.log(
                "mes:",
                mes
            );

            console.log(
                "semana:",
                semana
            );

            if(!bloqueandoGuardado){
                programacion.push({
                    id:id,
                    mes:mes,
                    semana:semana,
                    pm:pm
                });
                console.log(
                    "GUARDANDO:",
                    {
                        id:id,
                        mes:mes,
                        semana:semana,
                        pm:pm
                    }
                );
                localStorage.setItem(
                    "programacionFechas",
                    JSON.stringify(
                        programacion
                    )
                );
            }
        });

        celda.addEventListener("mouseover",()=>{
            if(!arrastrando){
                return;
            }
            const fila=
            celda.parentElement;
            const pm=
            fila.dataset.pm;
            const id=
            fila.dataset.id;
            const columna=
            celda.cellIndex;
            const indice=
            columna-3;
            const datos=
            obtenerMesSemanaReal(indice);
            const mes=
            datos.mes;
            const semana=
            datos.semana;

            if(modoArrastre==="borrar"){
                if(
                    !celda.classList.contains(
                        "activa"
                    )
                ){
                    return;
                }
                celda.classList.remove(
                    "activa",
                    "pm50-activo",
                    "pm1-activo",
                    "pm2-activo",
                    "pm3-activo",
                    "pm4-activo"
                );
                programacion=
                programacion.filter(p=>
                    !(
                        p.id===id
                        &&
                        p.mes===mes
                        &&
                        p.semana===semana
                    )
                );
                localStorage.setItem(
                    "programacionFechas",
                    JSON.stringify(
                        programacion
                    )
                );
                return;
            }

            if(
                celda.classList.contains(
                "activa"
                )
            ){
                return;
            }
            
            celda.classList.add(
                "activa"
            );

            const clasePM=
            coloresPM[pm];
            if(clasePM){
                celda.classList.add(
                    clasePM
                );
            }

            const existe=
            programacion.some(p=>
                p.id===id
                &&
                p.mes===mes
                &&
                p.semana===semana
            );
            if(!existe){
                programacion.push({
                    id:id,
                    mes:mes,
                    semana:semana,
                    pm:pm
                });
                localStorage.setItem(
                    "programacionFechas",
                    JSON.stringify(
                        programacion
                    )
                );
            }
        });
    });
    
    const flechas=
    tabla.querySelectorAll(
        ".flecha-sistema"
    );
    flechas.forEach(flecha=>{
        flecha.addEventListener(
        "click",
        ()=>{
            const filaPadre=
            flecha.closest(
                ".fila-padre"
            );
            const sistema=
            filaPadre.dataset.sistema;
            const filas=
            tabla.querySelectorAll(
                `.fila-actividad[data-sistema="${sistema}"]`
            );
            filas.forEach(fila=>{
                if(
                    fila.style.display==="none"
                ){
                    fila.style.display=
                    "table-row";
                    flecha.textContent="▼";
                    sistemasOcultos=
                    sistemasOcultos.filter(
                        s=>s!==sistema
                    );
                }
                else{
                    fila.style.display=
                    "none";
                    flecha.textContent="►";
                    if(
                        !sistemasOcultos.includes(
                        sistema
                        )
                    ){
                        sistemasOcultos.push(
                        sistema
                        );
                    }
                }
                localStorage.setItem(
                    "sistemasOcultos",
                    JSON.stringify(
                        sistemasOcultos
                    )
                );
            });
        });
    });
}

const btnAgregarFinal=
document.getElementById("agregar-final");
const btnEliminarUltimo=
document.getElementById("eliminar-ultimo");

btnEliminarUltimo.addEventListener("click",()=>{
    if(mesesActivos.length===0){
        return;
    }
    const ultimoMes=
    mesesActivos[
        mesesActivos.length-1
    ];
    const confirmar=
    confirm(
        `⚠ Se eliminará completamente el mes ${meses[ultimoMes]}.
        • Programaciones
        • Colores
        • Datos almacenados
        Esta acción no se puede deshacer.
        ¿Desea continuar?`
    );
    if(!confirmar){
        return;
    }
    /* Eliminar programación */
    programacion=
    programacion.filter(reg=>
            reg.mes!==ultimoMes
    );
    localStorage.setItem(
        "programacionFechas",
        JSON.stringify(programacion)
    );
    /* Eliminar mes */
    mesesActivos.pop();
    localStorage.setItem(
        "mesesActivos",
        JSON.stringify(mesesActivos)
    );
    /* Actualizar tabla */
    generarTablaFechas(
        inicioActual,
        finActual
    );
});

btnAgregarFinal.addEventListener("click",()=>{
    const ultimo=
    mesesActivos[
        mesesActivos.length-1
    ];
    if(ultimo<11){
        mesesActivos.push(
            ultimo+1
        );
        localStorage.setItem(
            "mesesActivos",
            JSON.stringify(
                mesesActivos
            )
        );
        generarTablaFechas(
            inicioActual,
            finActual
        );
    }
});

const btnAgregarInicio=
document.getElementById("agregar-inicio");

btnAgregarInicio.addEventListener("click",()=>{
    const primero=
    mesesActivos[0];
    if(primero>0){
        mesesActivos.unshift(
            primero-1
        );
        localStorage.setItem(
            "mesesActivos",
            JSON.stringify(
                mesesActivos
            )
        );
        generarTablaFechas(
            inicioActual,
            finActual
        );
    }
});

const btnReiniciar=
document.getElementById("reiniciar");
btnReiniciar.addEventListener("click",()=>{
    if(
        !confirm(
            "¿Desea reiniciar completamente la programación?"
        )
    ){
        return;
    }
    programacion=[];
    localStorage.removeItem(
        "programacionFechas"
    );
    localStorage.removeItem(
        "mesesActivos"
    );
    localStorage.removeItem(
        "sistemasOcultos"
    );
    sistemasOcultos=[];
    mesesActivos=[];
    mesInicio.selectedIndex=0;
    mesFin.selectedIndex=0;
    contenedor.innerHTML="";
    btnExportar.style.display=
    "none";
    inicioActual=0;
    finActual=0;
});

window.addEventListener("load",()=>{
    if(
        mesesActivos.length>0
    ){
        generarTablaFechas(
            0,
            0
        );
        btnExportar.style.display=
        "inline-block";
    }
});