/*import Contacto from "./Contacto.js"
import { input, select } from "@inquirer/prompts";

let contactos = []


while (true) {
    const opciones = await select({
        message: "agenda - menu ",
        choices: [
            { name: "Agregar", value: "add" },
            { name: "actualixzar", value: "ubdate" },
            { name: "eliminar", value: "delet" },
            { name: "Mostrartabla", value: "mostrar" },
            { name: "Salir", value: "exit" }
            
        ]
    })

    if (opciones == "exit") {
        break
    }

    if (opciones === "add") {
        console.log("\ningreese contacto: ");
        const nombre = await input({ message: "ingrese el nombre " });
        const correo = await input({ message: "ingrese el correo " });
        const telefono = await input({ message: "ingrese el telefono " });
        const contacto = new Contacto(nombre, correo, telefono)
        contactos.push(contacto)
        console.log(contacto.mostrar());

    }
    if (opciones === "ubdate") {
        const id= await input({message:"ingrese el id"})
        const contacto = contactos[id]
        const nombre = await input({ message: "ingrese el nombre " });
        const correo = await input({ message: "ingrese el correo " });
        const telefono = await input({ message: "ingrese el telefono " });
        contacto.actualizar(nombre, correo, telefono);
        contactos[id] = contacto;

    }
    if (opciones === "delet") {
        const id = await input({ message: "ingrese el id" });
        contactos.splice(id, 1);
    }
    if (opciones === "mostrar") {
        console.table(
            contactos.map((contacto) => {
                return {
                    name: contacto.nombre,
                    correo: contacto.correo,
                    telefono: contacto.telefono
                }
            })
        )
    }
}
*/