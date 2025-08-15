class Contacto {
    constructor(nombre, correo , telefono) {
        this.nombre=nombre;
        this.correo=correo;
        this.telefono=telefono;
    }
    actualizar(nombre, correo , telefono){
        this.nombre=nombre
        this.correo=correo;
        this.telefono=telefono;
    }
    mostrar(){return `\nnombre:${this.nombre} \ntelefono:${this.telefon}\ncorreo :${this.correo}`}
}

export default Contacto