class CuentaBancaria {
  idCuenta;
  #saldo = 0;
  titular;
  #pass = 7890;
  tipo;

  constructor(titular, tipo, idCuenta) {
    this.titular = titular;
    this.tipo = tipo;
    this.idCuenta = idCuenta;
  }

  mostrarSaldo() {
    return `$${Number(this.#saldo).toLocaleString()}`;
  }

  agregar(valor) {
    this.#saldo += valor;
  }

  retirar(valor) {
    this.#saldo -= valor;
  }

  validarPass(pass) {
    return this.#pass === pass;
  }

  getSaldo(){
    return this.#saldo;
  }
}

export default CuentaBancaria;