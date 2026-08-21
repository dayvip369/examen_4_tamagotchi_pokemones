class Tamagotchi {
  #felicidad;
  #salud;
  #limpieza;
  #energia;
  #enVida;

  constructor({ nombre, descripcion, imagenes }) {
    this.nombre = nombre;
    this.descripcion = descripcion;

    this.imagenes = imagenes;
    this.imagen = imagenes.inicio;

    this.#felicidad = this.random();
    this.#salud = this.random();
    this.#limpieza = this.random();
    this.#energia = this.random();

    this.#enVida = true;
  }

  random = () => Math.floor(Math.random() * 10) + 1;

  // GETTERS
  get felicidad() { return this.#felicidad; }
  get salud() { return this.#salud; }
  get limpieza() { return this.#limpieza; }
  get energia() { return this.#energia; }
  get enVida() { return this.#enVida; }

  // LIMITADOR
  limitar = (v) => Math.max(0, Math.min(10, v));

  actualizar = () => {
    this.#felicidad = this.limitar(this.#felicidad);
    this.#salud = this.limitar(this.#salud);
    this.#limpieza = this.limitar(this.#limpieza);
    this.#energia = this.limitar(this.#energia);

    this.comprobarVida();
  };

  // 🔥 IMPORTANTE: devuelve estado de vida
  restarVida = () => {
    this.#felicidad--;
    this.#salud--;
    this.#limpieza--;
    this.#energia--;

    this.actualizar();

    return this.#enVida;
  };

  comprobarVida = () => {
    if (this.#salud <= 0 && this.#energia <= 0) {
      this.morir();
    }
  };

  morir = () => {
    this.#enVida = false;
    this.imagen = this.imagenes.muerto;
  };

  // ----------------------
  // ACCIONES
  // ----------------------

  alimentar = () => {
    this.#energia += 3;
    this.#felicidad += 2;
    this.#limpieza -= 1;

    this.imagen = this.imagenes.alimentar;
    this.actualizar();
  };

  jugar = () => {
    this.#felicidad += 2;
    this.#energia -= 2;
    this.#limpieza -= 2;

    this.imagen = this.imagenes.jugar;
    this.actualizar();
  };

  dormir = () => {
    this.#energia += 5;
    this.#salud += 2;

    this.imagen = this.imagenes.dormir;
    this.actualizar();
  };

  duchar = () => {
    this.#salud += 3;
    this.#limpieza = 10;

    this.imagen = this.imagenes.duchar;
    this.actualizar();
  };

  reprender = () => {
    this.#felicidad -= 3;
    this.#salud -= 2;

    this.imagen = this.imagenes.reprender;
    this.actualizar();
  };

  acariciar = () => {
    this.#felicidad += 4;

    this.imagen = this.imagenes.acariciar;
    this.actualizar();
  };
}