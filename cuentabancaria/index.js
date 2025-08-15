import { input, select, password } from "@inquirer/prompts";
import CuentaBancaria from "./CuentaBancaria.js";

const cuentaBancaria = new CuentaBancaria("Dario", "C", "AB123");

while (true) {
  const option = await select({
    message: "🏦 Banco SENA",
    choices: [
      { name: "💰 Consultar Saldo", value: "consultar" },
      { name: "💸 Realizar Retiro", value: "retirar" },
      { name: "➕ Realizar Consignación", value: "agregar" },
      { name: "🚪 Salir", value: "salir" },
    ],
  });

  if (option === "salir") {
    console.log("Gracias por utilizar nuestros servicios.");
    break;
  }

  if (option === "consultar") {
    console.log(`Saldo: ${cuentaBancaria.mostrarSaldo()}`);
  }

  if (option === "agregar") {
    const valorIngreso = await input({ message: "Ingrese el valor:" });
    const pass = await password({ message: "Ingrese la contraseña: " });
    if (cuentaBancaria.validarPass(parseInt(pass))) {
      cuentaBancaria.agregar(parseInt(valorIngreso));
      console.log("Transacción exitosa ✅");
    }
  }

  if (option === "retirar") {
    const valorRetiro = await input({ message: "Ingrese el valor:" });
    if (valorRetiro <= cuentaBancaria.getSaldo()) {
      const pass = await password({ message: "Ingrese la contraseña: " });
      if (cuentaBancaria.validarPass(parseInt(pass))) {
        cuentaBancaria.retirar(valorRetiro);
        console.log("Retire su dinero: 💵💵💵💵💵💵💵💵💵💵💵💵");
        const mostrarSaldo = await input({
          message: "¿Desea consultar su saldo? s/n: ",
        });
        if (mostrarSaldo === "s") {
          console.log(`Saldo: ${cuentaBancaria.mostrarSaldo()}`);
        }
      }
    }
    else if (valorRetiro <= 0 || isNaN(valorRetiro)) {
      console.log(" El valor debe ser mayor que 0.");
      continue;
    }
    else {
      console.log(" Fondos insuficientes para realizar esta operación.");
    }

  }
}