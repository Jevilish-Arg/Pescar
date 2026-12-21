// =======================================
// Scary Monsters / Escape Room - app.js
// =======================================

// ---------- DATOS DEL NEGOCIO ----------
const nombreEmpresa = "Scary Monsters Escape Room";
const totalSalas = 4;

// Precios fijos (en pesos)
const precioCumpleanos = 120000;     // todas las salas, incluye hasta 10 personas
const personasIncluidasCumple = 10;
const precioPersonaExtra = 8000;     // cada persona por encima de las incluidas
const precioPorSala = 30000;         // reserva estándar

// Descuentos (0.10 = 10%)
const descuentoGrupoMediano = 0.05;  // estándar: de 4 a 6 personas
const descuentoGrupoGrande = 0.10;   // estándar: 7 personas o más
const descuentoEspecial = 0.15;      // cliente VIP o cupón
const cuponValido = "MONSTRUO15";

// ---------- DATOS DE LA RESERVA (simulación de caja) ----------
let cliente = "Lucía Gómez";
let servicioElegido = "estandar";    // "cumpleanos" o "estandar"
let cantidadPersonas = 5;
let dineroIngresado = 60000;
let esClienteVip = false;
let cuponIngresado = "MONSTRUO15";   // dejar "" si no tiene

// Salas (solo para reserva estándar)
let cantidadSalas = 2;               // si son todas, no hace falta marcar cuáles
let eligeSalaJaqueMate = true;
let eligeSalaGrial = true;
let eligeSalaMorgue = false;
let eligeSalaDoomsday = false;

// Cupo: true = la sala está libre en el turno pedido
let salaJaqueMateLibre = true;
let salaGrialLibre = true;
let salaMorgueLibre = true;
let salaDoomsdayLibre = false;

// ---------- VARIABLES DE CÁLCULO ----------
let reservaValida = false;
let costoServicio = 0;
let detalleSalas = "";

console.log(`=== ${nombreEmpresa} ===`);

// ---------- EVALUACIÓN DEL SERVICIO ----------
if (cantidadPersonas <= 0 || cantidadPersonas % 1 !== 0) {
    console.error(`Error: la cantidad de personas debe ser un número entero mayor a 0.`);

} else if (dineroIngresado < 0) {
    console.error(`Error: el dinero ingresado no puede ser negativo.`);

} else if (servicioElegido === "cumpleanos") {

    // El cumpleaños necesita TODAS las salas libres
    if (salaJaqueMateLibre && salaGrialLibre && salaMorgueLibre && salaDoomsdayLibre) {
        reservaValida = true;
        detalleSalas = "Todas las salas";
        costoServicio = precioCumpleanos;

        // El precio cambia solo por la cantidad de personas
        if (cantidadPersonas > personasIncluidasCumple) {
            let personasExtra = cantidadPersonas - personasIncluidasCumple;
            costoServicio = costoServicio + personasExtra * precioPersonaExtra;
        }
    } else {
        console.error(`Sin cupo: para un cumpleaños deben estar libres todas las salas.`);
    }

} else if (servicioElegido === "estandar") {

    // Si reserva todas las salas, se marcan automáticamente
    if (cantidadSalas === totalSalas) {
        eligeSalaJaqueMate = true;
        eligeSalaGrial = true;
        eligeSalaMorgue = true;
        eligeSalaDoomsday = true;
    }

    // Contar las salas marcadas y armar el detalle
    let salasMarcadas = 0;
    let hayCupo = true;

    if (eligeSalaJaqueMate) {
        salasMarcadas++;
        detalleSalas += `[Jaque Mate] `;
        if (!salaJaqueMateLibre) {
            hayCupo = false;
        }
    }
    if (eligeSalaGrial) {
        salasMarcadas++;
        detalleSalas += `[El grial] `;
        if (!salaGrialLibre) {
            hayCupo = false;
        }
    }
    if (eligeSalaMorgue) {
        salasMarcadas++;
        detalleSalas += `[La morgue] `;
        if (!salaMorgueLibre) {
            hayCupo = false;
        }
    }
    if (eligeSalaDoomsday) {
        salasMarcadas++;
        detalleSalas += `[Doomsday] `;
        if (!salaDoomsdayLibre) {
            hayCupo = false;
        }
    }

    // Validar la selección y el cupo
    if (cantidadSalas < 1 || cantidadSalas > totalSalas) {
        console.error(`Error: podés reservar entre 1 y ${totalSalas} salas.`);
    } else if (salasMarcadas !== cantidadSalas) {
        console.error(`Error: indicaste ${cantidadSalas} sala(s), pero marcaste ${salasMarcadas}.`);
    } else if (!hayCupo) {
        console.error(`Sin cupo: al menos una de las salas elegidas está ocupada.`);
    } else {
        reservaValida = true;
        costoServicio = cantidadSalas * precioPorSala;

        // Descuento según el tamaño del grupo
        if (cantidadPersonas >= 7) {
            costoServicio = costoServicio - costoServicio * descuentoGrupoGrande;
        } else if (cantidadPersonas >= 4) {
            costoServicio = costoServicio - costoServicio * descuentoGrupoMediano;
        }
    }

} else {
    console.error(`Error: el servicio "${servicioElegido}" no existe.`);
}

// ---------- DESCUENTO VIP / CUPÓN Y COBRO ----------
if (reservaValida) {

    // Se aplica una sola vez, aunque sea VIP y además tenga cupón
    if (esClienteVip || cuponIngresado === cuponValido) {
        costoServicio = costoServicio - costoServicio * descuentoEspecial;
        console.log(`Descuento VIP/cupón aplicado.`);
    }

    costoServicio = Math.round(costoServicio);

    console.log(`Cliente: ${cliente}`);
    console.log(`Salas: ${detalleSalas}`);
    console.log(`Personas: ${cantidadPersonas}`);
    console.log(`Total a pagar: $${costoServicio}`);
    console.log(`Dinero ingresado: $${dineroIngresado}`);

    // Comparación financiera
    if (dineroIngresado >= costoServicio) {
        let vuelto = dineroIngresado - costoServicio;
        console.log(`Reserva CONFIRMADA. Vuelto: $${vuelto}`);
    } else {
        let faltante = costoServicio - dineroIngresado;
        console.warn(`Pago insuficiente. Faltan $${faltante}`);
        //alert(`Pago insuficiente. Faltan $${faltante}`);
    }
}