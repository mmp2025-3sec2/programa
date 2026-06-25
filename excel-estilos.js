function aplicarEstilosExcel(ws){
    ws["!cols"]=[
    {wch:10},
    {wch:45},
    {wch:18},
    {wch:18},
    {wch:20},
    {wch:28},
    {wch:10},
    {wch:10}
    ];
    ws["!rows"]=[
    {hpx:28},
    {hpx:20},
    {hpx:10},
    {hpx:26},
    {hpx:26}
    ];
    ws["!merges"]=[
    /* TITULO */
    {
    s:{r:0,c:0},
    e:{r:1,c:7}
    },
    /* ENCABEZADOS */
    {
    s:{r:3,c:0},
    e:{r:4,c:0}
    },
    {
    s:{r:3,c:1},
    e:{r:4,c:1}
    },
    {
    s:{r:3,c:2},
    e:{r:4,c:2}
    },
    {
    s:{r:3,c:3},
    e:{r:4,c:3}
    },
    {
    s:{r:3,c:4},
    e:{r:4,c:4}
    },
    {
    s:{r:3,c:5},
    e:{r:4,c:5}
    },
    {
    s:{r:3,c:6},
    e:{r:3,c:7}
    }
    ];
}

/*ExcelJS*/
function estiloTitulo(celda){
    celda.font={
        bold:true,
        size:15,
        name:"Arial",
        color:{
        argb:"FFFFFF"
        }
        };

    celda.alignment={
        horizontal:"center",
        vertical:"middle"
        };

    celda.fill={
        type:"pattern",
        pattern:"solid",
            fgColor:{
            argb:"1E4E79"
            }
        };
}

function estiloSeparador(celda){
    celda.fill={
        type:"pattern",
        pattern:"solid",

        fgColor:{
            argb:"FFC000"
        }
    };
}

function estiloEncabezado(celda){
    celda.font={
        bold:true,
        size:12,
        name:"Arial",
        color:{
            argb:"FFFFFF"
        }
    };
    celda.fill={
        type:"pattern",
        pattern:"solid",
        fgColor:{
            argb:"1E4E79"
        }
    };
    celda.alignment={
        horizontal:"center",
        vertical:"middle",
        wrapText:true
    };
}

function estiloSistema(celda){
    celda.font={
        bold:true,
        size:13,
        name:"Arial",
        color:{
            argb:"FFFFFF"
        }
    };
    celda.fill={
        type:"pattern",
        pattern:"solid",
        fgColor:{
            argb:"1E4E79"
        }
    };
    celda.alignment={
        horizontal:"left",
        vertical:"middle"
    };
}

function aplicarBorde(celda){
    celda.border={
    top:{
        style:"thin",
        color:{argb:"000000"}
    },
    left:{
        style:"thin",
        color:{argb:"000000"}
    },
    bottom:{
        style:"thin",
        color:{argb:"000000"}
    },
    right:{
        style:"thin",
        color:{argb:"000000"}
    }
    };
}

function aplicarBordeSuave(celda){
    celda.border={
        top:{
            style:"thin",
            color:{argb:"404040"}
        },
        left:{
            style:"thin",
            color:{argb:"404040"}
        },
        bottom:{
            style:"thin",
            color:{argb:"404040"}
        },
        right:{
            style:"thin",
            color:{argb:"404040"}
        }
    };
}

function aplicarBordeFinMes(celda){
    if(!celda.border){
        celda.border={};
    }
    celda.border.right={
        style:"thick",
        color:{
            argb:"000000"
        }
    };
}