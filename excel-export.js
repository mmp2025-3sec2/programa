async function cargarImagenExcel(ruta){
    const response=
    await fetch(ruta);
    const blob=
    await response.blob();
    return await new Promise(resolve=>{
        const reader=
        new FileReader();
        reader.onload=()=>{
            resolve(reader.result);
        };
        reader.readAsDataURL(blob);
    });
}

console.log(ExcelJS);
const btnExcel=
document.getElementById(
    "btn-exportar-excel"
);
btnExcel.addEventListener(
    "click",
async()=>{
    const workbook =
    new ExcelJS.Workbook();
    const hoja =
    workbook.addWorksheet(
    "Programa"
    );

    const logoIzquierdo=
    await cargarImagenExcel(
        "img/logo_izquierdo.png"
    );

    const idLogoIzquierdo=
    workbook.addImage({

        base64:logoIzquierdo,

        extension:"png"

    });


    const logoCetemin=
    await cargarImagenExcel(
        "img/logo_cetemin_horizontal.png"
    );

    const idLogoCetemin=
    workbook.addImage({

        base64:logoCetemin,

        extension:"png"

    });

    const logoDerecho=
    await cargarImagenExcel(
        "img/logo_derecho.png"
    );

    const idLogoDerecho=
    workbook.addImage({

        base64:logoDerecho,

        extension:"png"

    });
    

    hoja.views=[
    {
    showGridLines:false
    }
    ];
    const actividades=
    JSON.parse(
    localStorage.getItem(
    "programaTemporal"
    )
    )||[];
    const mesesActivos=
    JSON.parse(
    localStorage.getItem(
    "mesesActivos"
    )
    )||[];
    const programacion=
    JSON.parse(
    localStorage.getItem(
    "programacionFechas"
    )
    )||[];
    const descripcionMasLarga=
    Math.max(
    ...actividades.map(
    a=>a.descripcion.length
    )
    );
    const anchoDescripcion=
    Math.max(
        55,
        Math.min(
            descripcionMasLarga*1.15,
            110
        )
    );


    console.log(
    "ANCHO DESCRIPCION:",
    anchoDescripcion
    );



    hoja.columns=[
        {width:10}, // ITEM
        {width:anchoDescripcion}, // DESCRIPCIÓN
        {width:20}, // ACCIÓN
        {width:20}, // TIEMPO
        {width:22}, // RESPONSABLE
        {width:30}, // CÓDIGO
        {width:12}, // CANT
        {width:12}, // UND
        ...mesesActivos.flatMap(mes=>{
            const semanas=
            semanasPorMes[mes];
            return Array(semanas)
            .fill({
                width:10
            });
        })
    ];
   
    hoja.mergeCells("A1:H2");

    const titulo=
    hoja.getCell("A1");
    titulo.value=
    "PROGRAMA DE MANTENIMIENTO - CARGADOR FRONTAL CATERPILLAR 966H";
    estiloTitulo(titulo);
    hoja.getRow(1).height=14;
    hoja.getRow(2).height=14;
    hoja.getRow(3).height=35;

    hoja.addImage(
        idLogoIzquierdo,
        {
            tl:{
                col:0,
                row:0
            },

            ext:{
                width:190,
                height:85
            }
        }
    );

    hoja.addImage(
        idLogoDerecho,
        {
            tl:{
                col:6.99,
                row:0
            },

            ext:{
                width:130,
                height:85
            }
        }
    );  

    hoja.mergeCells("A3:H3");
    const separador=
    hoja.getCell("A3");
    estiloSeparador(separador);

    hoja.addImage(
        idLogoCetemin,
        {
            tl:{
                col:2,
                row:2.05,
            },

            ext:{
                width:260,
                height:45
            }
        }
    );

    const imagen=
    hoja.getImages();

    console.log(imagen);

    hoja.mergeCells("A4:A5");
    hoja.mergeCells("B4:B5");
    hoja.mergeCells("C4:C5");
    hoja.mergeCells("D4:D5");
    hoja.mergeCells("E4:E5");
    hoja.mergeCells("F4:F5");
    hoja.mergeCells("G4:H4");
    hoja.getCell("A4").value="ITEM";
    hoja.getCell("B4").value=
    "DESCRIPCIÓN";
    hoja.getCell("C4").value=
    "ACCIÓN";
    hoja.getCell("D4").value=
    "TIEMPO EST.";
    hoja.getCell("E4").value=
    "RESPONSABLE";
    hoja.getCell("F4").value=
    "CÓDIGO/VISC.";
    hoja.getCell("G4").value=
    "SERVICIO / HORAS";
    hoja.getCell("G5").value=
    "CANT";
    hoja.getCell("H5").value=
    "UND";

    let columnaMes=9;

    mesesActivos.forEach(mes=>{
        const semanas=
        semanasPorMes[mes];
        const inicio=
        columnaMes;
        const fin=
        columnaMes+
        (semanas-1);

        hoja.mergeCells(
            4,
            inicio,
            4,
            fin
        );
        const celdaMes=
        hoja.getCell(4,inicio);

        celdaMes.value=
        meses[mes];

        celdaMes.font={
            bold:true,
            size:14,
            color:{
                argb:"000000"
            }
        };
        celdaMes.fill={
            type:"pattern",
            pattern:"solid",
            fgColor:{
                argb:"FFC000"
            }
        };
        celdaMes.alignment={
            horizontal:"center",
            vertical:"middle"
        };
        aplicarBorde(celdaMes);
            for(
                let s=1;
                s<=semanas;
                s++
                ){
                hoja.getCell(
                5,
                inicio+s-1
                ).value=
                `Sem ${s}`;
            }
            for(let c=inicio;c<=fin;c++){
                const celdaSemana=
                hoja.getCell(5,c);
                estiloEncabezado(celdaSemana);
                aplicarBorde(celdaSemana);
            }
        columnaMes+=semanas;
    });


    const columnaLeyenda=
    columnaMes+1;


    const fila3=
    hoja.getRow(4);
    const fila4=
    hoja.getRow(5);
    fila3.eachCell(celda=>{
        if(celda.col>=9){
            celda.font={
                name:"Arial",
                size:12,
                bold:true,
                color:{
                    argb:"000000"
                }
            };
            celda.fill={
                type:"pattern",
                pattern:"solid",
                fgColor:{
                    argb:"FFC000"
                }
            };
            celda.alignment={
                horizontal:"center",
                vertical:"middle"
            };
        }
        else{
            estiloEncabezado(celda);
        }
        aplicarBorde(celda);
    });

    fila4.eachCell(celda=>{
        estiloEncabezado(celda);
        aplicarBorde(celda);
        const col=
        celda.col;
        if(col>=9){
            let acumulado=9;
            for(
            let i=0;
            i<mesesActivos.length-1;
            i++
            ){
                acumulado+=
                semanasPorMes[
                mesesActivos[i]
                ];
                if(col===acumulado-1){
                    aplicarBordeFinMes(
                    celda
                    );
                }
            }
        }
    });

    fila3.height=28;
    fila4.height=28;
    let filaActual=7;
    let numeroSistema=0;
    let sistemaActual="";
    actividades.forEach(act=>{
        if(act.sistema!==sistemaActual){
            if(sistemaActual!==""){
                filaActual++;
            }
            numeroSistema++;
            sistemaActual=act.sistema;
            
            hoja.getCell(
            `A${filaActual}`
            ).value=
            numeroSistema;
            hoja.mergeCells(
            `B${filaActual}:H${filaActual}`
            );

            const celdaSistema=
            hoja.getCell(
            `B${filaActual}`
            );

            celdaSistema.value=
            act.sistema;
            estiloSistema(celdaSistema);
            const celdaNumero=
            hoja.getCell(
            `A${filaActual}`
            );

            estiloSistema(celdaNumero);
            aplicarBorde(celdaSistema);
            aplicarBorde(celdaNumero);
            celdaNumero.alignment={
            horizontal:"center",
            vertical:"middle"
            };
            filaActual++;
        }

        hoja.getCell(`A${filaActual}`).value=
        act.item;
            const celdaItem=
            hoja.getCell(`A${filaActual}`);
            celdaItem.fill={
                type:"pattern",
                pattern:"solid",
                fgColor:{
                    argb:"FFC000"
                }
            };
            celdaItem.font={
                bold:true,
                color:{
                    argb:"000000"
                }
            };
            celdaItem.alignment={
                horizontal:"center",
                vertical:"middle"
            };
        aplicarBorde(celdaItem);

        hoja.getCell(`B${filaActual}`).value=
        act.descripcion;
        hoja.getCell(`C${filaActual}`).value=
        act.accion;
        hoja.getCell(`D${filaActual}`).value=
        act.tiempo;
        hoja.getCell(`D${filaActual}`).alignment={
            horizontal:"center",
            vertical:"middle"
        };
        hoja.getCell(`E${filaActual}`).value=
        act.responsable;
        hoja.getCell(`F${filaActual}`).value=
        act.codigo;
        hoja.getCell(`G${filaActual}`).value=
        act.cantidad;
        hoja.getCell(`G${filaActual}`).alignment={
            horizontal:"center",
            vertical:"middle"
        };
        hoja.getCell(`H${filaActual}`).value=
        act.unidad;
        hoja.getCell(`H${filaActual}`).alignment={
            horizontal:"center",
            vertical:"middle"
        };

        for(let c=2;c<=8;c++){
            const celda=
            hoja.getRow(filaActual)
            .getCell(c);
            celda.fill={
                type:"pattern",
                pattern:"solid",
                fgColor:{
                    argb:"FFFFFF"
                }
            };
            celda.font={
                name:"Arial",
                size:11,
                color:{
                    argb:"000000"
                }
            };
            if(c===4||c===7||c===8){
                celda.alignment={
                horizontal:"center",
                    vertical:"middle"
                };
            }else{
                celda.alignment={
                    horizontal:"left",
                    vertical:"middle"
                };
            }
            aplicarBorde(celda);
        }

        for(
            let c=9;
            c<hoja.columns.length+1;
            c++
        ){
            const celda=
            hoja.getCell(
                filaActual,
                c
            );
            aplicarBordeSuave(celda);
            let acumulado=9;
            for(
                let i=0;
                i<mesesActivos.length-1;
                i++
            ){
                acumulado+=
                semanasPorMes[
                    mesesActivos[i]
                ];
                if(c===acumulado-1){
                    aplicarBordeFinMes(
                        celda
                    );
                }
            }
        }

        const registrosActividad=
        programacion.filter(p=>
            String(p.id)
            ===
            String(act.id)
        );

        const coloresExcel={
            "50 HRS":"B6D7A8",
            "PM1":"A4C2F4",
            "PM2":"FFE599",
            "PM3":"EFEFEF",
            "PM4":"D5A6BD"
        };

        registrosActividad.forEach(reg=>{
            const indiceMes=
            mesesActivos.indexOf(
                reg.mes
            );
            if(indiceMes===-1){
                return;
            }
            let columna=9;
            for(
                let i=0;
                i<indiceMes;
                i++
            ){
                const mesAnterior=
                mesesActivos[i];
                columna+=
                semanasPorMes[
                    mesAnterior
                ];
            }
            columna+=
            (reg.semana-1);
            const celdaCronograma=
            hoja.getCell(
                filaActual,
                columna
            );
            celdaCronograma.fill={
                type:"pattern",
                pattern:"solid",
                fgColor:{
                    argb:coloresExcel[reg.pm]
                }
            };
            aplicarBorde(celdaCronograma);
            let acumulado=9;
            for(
                let i=0;
                i<mesesActivos.length-1;
                i++
            ){
                acumulado+=
                semanasPorMes[
                    mesesActivos[i]
                ];
                if(
                    columna===acumulado-1
                ){
                    aplicarBordeFinMes(
                        celdaCronograma
                    );
                }
            }
        });
        filaActual++;
    });


    crearLeyendaExcel(
        hoja,
        columnaLeyenda
    );


    const buffer=
    await workbook.xlsx.writeBuffer();
    const blob=
    new Blob(
        [buffer],
        {
            type:
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        }
    );

    const url=
    URL.createObjectURL(blob);
    const a=
    document.createElement("a");
    a.href=url;
    a.download=
    "Programa_CAT_966H.xlsx";
    a.click();
    URL.revokeObjectURL(url);

    ////*Final JS*////

    function crearLeyendaExcel(hoja,columna){
        const fila=8;
        // TITULO
        hoja.mergeCells(
            fila,
            columna,
            fila,
            columna+2
        );
        const titulo=
        hoja.getCell(fila,columna);
        titulo.value="LEYENDA";
        titulo.font={
            bold:true,
            name:"Arial",
            size:11,
            color:{argb:"FFFFFF"}
        };
        titulo.fill={
            type:"pattern",
            pattern:"solid",
            fgColor:{argb:"1E4E79"}
        };
        titulo.alignment={
            horizontal:"center",
            vertical:"middle"
        };
        const datos=[
            ["","50 hr","B6D7A8"],
            ["PM1","250 hr","A4C2F4"],
            ["PM2","500 hr","FFE599"],
            ["PM3","1000 hr","D9D9D9"],
            ["PM4","2000 hr","D5A6BD"]
        ];
        datos.forEach((d,i)=>{
            const f=fila+i+1;
            hoja.getCell(f,columna).value=d[0];
            hoja.getCell(f,columna+1).value=d[1];
            hoja.getCell(f,columna+2).fill={
                type:"pattern",
                pattern:"solid",
                fgColor:{
                    argb:d[2]
                }
            };
            for(let c=columna;c<=columna+2;c++){
                const celda=
                hoja.getCell(f,c);
                celda.font={
                    name:"Arial",
                    size:11,
                    color:{argb:"000000"}
                };
                celda.alignment={
                    horizontal:"center",
                    vertical:"middle"
                };
                aplicarBorde(celda);
            }
        });
    }


});