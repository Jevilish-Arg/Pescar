const NOMBRE_NEGOCIO = "ScaryMonsters";
/*

Regla 1 (Autorización de Reserva): "SI los cupos disponibles en el día son mayores a cero Y la agenda del negocio no está bloqueada,
 ENTONCES la reserva se autoriza y se descuenta un cupo. SINO, la reserva se rechaza por falta de disponibilidad."

Regla 2 (Cálculo de Tarifas y Descuentos Comprobados): "SI el cliente es VIP O el código de cupón ingresado es igual a 'PROMO20',
 ENTONCES se aplica un 20% de descuento sobre el precio base. SINO, el precio se mantiene sin descuento."

Regla 3 (Cálculo de Tarifas y Descuentos por Cantidad de Personas): "La reserva aplica un descuento del 5% sobre el precio base por cada persona adicional,
hasta un máximo de 10 personas.

Regla 4 (precio final dependiendo de la cantidad de salas): "SI el servicio seleccionado es "Casual", entonces el precio final aumenta dependiendo la cantidad de salas que se quieran reservar, siendo $30.000 por sala. SINO, el precio final se fija en $100.000 para el servicio de "Festejo de cumpleaños".
 */
let nombreCliente, servicioSeleccionado, fechaTurno, horaTurno, codigoCupon;
let precioBase, descuento, precioFinal, cupoDisponible, cantidadSalas, cantidadPersonas, duracionMinutos;
let esClienteVIP, turnoConfirmado;
const salas = ["Jaque Mate", "El grial", "La morgue"];
let salasElegidas = [];

cupoDisponible = 1; // Disponibilidad de ejemplo para la agenda
esClienteVIP = false;
turnoConfirmado = false;

console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);

console.log(`=== PLATAFORMA DE RESERVA DE TURNOS ===`);

console.log(`Ingrese su nombre y apellido:`);
nombreCliente = "Juan Pérez";
console.log(`Nombre y apellido ingresados: ${nombreCliente}`);

console.log(`Ingrese el servicio deseado:`);
servicioSeleccionado = "reserva casual";
console.log(`Servicio ingresado: ${servicioSeleccionado}`);

console.log(`Ingrese la fecha deseada (YYYY-MM-DD):`);
fechaTurno = "2027-2-14";
console.log(`Fecha ingresada: ${fechaTurno}`);

console.log(`Ingrese la hora deseada (HH:MM):`);
horaTurno = "14:00";
console.log(`Hora ingresada: ${horaTurno}`);

console.log(`Ingrese código de cupón (o presione Enter para omitir):`);
codigoCupon = "CODESCAP67";
console.log(`Código de cupón ingresado: ${codigoCupon}`);

console.log(`Ingrese la cantidad de personas que participarán (entre 1 y 10):`);
cantidadPersonas = 5;
console.log(`Cantidad de personas ingresadas: ${cantidadPersonas}`);

if (cupoDisponible > 0) {
    console.log(`Verificando disponibilidad... ¡Cupo disponible!`);

    if (servicioSeleccionado === "Festejo de cumpleaños") {
        precioBase = 100000 - 100000 * 0.05 * cantidadPersonas;
        duracionMinutos = 150;
    } else {
        console.log(`Ingrese la cantidad de salas que quiere reservar (1 a 3)`);
        cantidadSalas = 2;
        console.log(`Cantidad de salas ingresadas: ${cantidadSalas}`);
        salasElegidas = ["Jaque Mate", "El grial"]; // Ejemplo de salas elegidas
        console.log(`Salas seleccionadas:`);
        for (let i = 0; i < salasElegidas.length; i++) {
        console.log(`Sala ${i + 1}: ${salasElegidas[i]}`);
        }
        precioBase = 30000 * cantidadSalas;
        precioBase = precioBase - precioBase * 0.05 * cantidadPersonas;
    }

    if (codigoCupon === "CODESCAP67" || esClienteVIP) {
        precioFinal = precioBase * 0.80;
        console.log(`¡Se ha aplicado un 20% de descuento a tu reserva!`);
    } else {
        precioFinal = precioBase;
        console.log(`Finalizando sin descuento`);
    }
    turnoConfirmado = true;

    // Confirmación y Registro de Salida
    console.log(`==========================================`);
    console.log(`¡RESERVA CONFIRMADA CON ÉXITO!`);
    console.log(`Cliente: ${nombreCliente}`);
    console.log(`Servicio: ${servicioSeleccionado}`);
    console.log(`Salas Reservadas: `);
    for (let i = 0; i < salasElegidas.length; i++) {
        console.log(`* ${salasElegidas[i]}`);
    }
    console.log(`Fecha y Hora: ${fechaTurno} a las ${horaTurno} hs.`);
    console.log(`Monto Final a Pagar: $${precioFinal}`);
    console.log(`==========================================`);
} else {
    // Rechazo por falta de cupo
    console.log(`==========================================`);
    console.log(`LO SENTIMOS: No hay disponibilidad para la fecha ${fechaTurno} a las ${horaTurno} hs.`);
    console.log(`Por favor, intente seleccionar otro horario.`);
    console.log(`==========================================`);
}