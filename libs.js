/* ==================================================================

*/

"use strict";  // es una directiva (no una instrucción) garantiza que las funciones se ejecuten en modo estricto, lo que ayuda a evitar errores comunes y mejora la seguridad del código.
               // Previene errores silenciosos, Mejora la seguridad.

function ordenarPorNombreAlfabeticamente(array){
    if (!array || !Array.isArray(array)){
        return [];
    }

    const arrayCopia = [];
    let indice = 0;
    const cantidadRegistros = array.length;

    for (indice =0; indice < cantidadRegistros; indice++){
        arrayCopia[indice] = array[indice]
    }
    arrayCopia.sort(function(elementoA, elementoB){
        if (elementoA.nombre < elementoB.nombre) return  -1;
        if (elementoA.nombre > elementoB.nombre) return  1;
        return 0
    });
    return arrayCopia;
};

function obtenerMunicipiosPorDepartamento(idDepartamento){
    if (typeof idDepartamento !== 'number' || isNaN(idDepartamento)){
        return [];
    }

    const municipiosFiltrados = [];
    let indice = 0;
    const cantidadRegistros = MUNICIPIOS.length;

    for(indice = 0; indice < cantidadRegistros; indice++){
        if(MUNICIPIOS[indice].idDepartamento === idDepartamento){
            municipiosFiltrados.push(MUNICIPIOS[indice])
        }
    }
    //Al terminar de cargar los municipios filtrados, los ordeno
    return ordenarPorNombreAlfabeticamente(municipiosFiltrados);
}