const contenedorTarjetas = document.getElementById('contenedorTarjetas');



const sectionSeleccionarAtaque = document.getElementById('seleccionar-ataque');
const sectionReiniciar = document.getElementById('reiniciar');
const botonMascotaJugador = document.getElementById('boton-mascota');
const botonReiniciar = document.getElementById('boton-reiniciar');


const spanMascotaJugador = document.getElementById('mascota-jugador');
const sectionSeleccionarMascota = document.getElementById('seleccionar-mascota');


const spanMascotaEnemigo = document.getElementById('mascota-enemigo');


const spanVidasJugador = document.getElementById('vidas-jugador');
const spanVidasEnemigo = document.getElementById('vidas-enemigo');


const sectionMensajes = document.getElementById('resultado');
const ataquesJugador = document.getElementById('ataquesJugador');
const ataquesEnemigo = document.getElementById('ataquesEnemigo');


const contenedorAtaques = document.getElementById('contenedorAtaques');


// Variables para el mapa
const sectionVerMapa = document.getElementById('ver-mapa');
const mapa = document.getElementById('mapa');

let mokepones = [];
let inputHipodoge;
let inputCapipepo;
let inputRatigueya;
let mascotaJugador;
let mascotaJugadorObjeto;
let ataquesMokepon;
let ataquesMokeponEnemigo;
let botonEsencia;
let botonFlujo;
let botonTrance;
let botones = [];
let indexAtaqueJugador;
let indexAtaqueEnemigo;
let ataqueJugador = [];

let opcionDeMokepones;

let ataqueEnemigo = [];
let victoriasJugador = 0;
let victoriasEnemigo = 0;
let vidasJugador = 5;
let vidasEnemigo = 5;

let lienzo = mapa.getContext("2d");

let intervalo;

let mapaBackground = new Image();
mapaBackground.src = 'img/mokemap.jfif';

let alturaQueBuscamos;
let anchoDelMapa = window.innerWidth - 20;
const anchoMaximoDelMapa = 350;

if (anchoDelMapa > anchoMaximoDelMapa) {
    anchoDelMapa = anchoMaximoDelMapa - 20;
}

alturaQueBuscamos = anchoDelMapa * 896 / 1195;

mapa.width = anchoDelMapa;
mapa.height = alturaQueBuscamos;


class Mokepon {
    constructor(nombre, foto, vida, fotoMapa) {
        this.nombre = nombre;
        this.foto = foto;
        this.vida = vida;
        this.ataques = [];
        this.ancho = 40;
        this.alto = 40;
        this.x = aleatorio(0, mapa.width - this.ancho);
        this.y = aleatorio(0, mapa.height - this.alto);
        this.mapaFoto = new Image();
        this.mapaFoto.src = fotoMapa;
        this.velocidadX = 0;
        this.velocidadY = 0;
    }

    pintarMokepon() {
        lienzo.drawImage(
            this.mapaFoto,
            this.x,
            this.y,
            this.ancho,
            this.alto
        );
    }
}

let hipodoge = new Mokepon('Hipodoge', 'img/Hipodoge.png', 5, 'img/flame.webp')
let capipepo = new Mokepon('Capipepo', 'img/Capipepo.png', 5, 'img/water.png')
let ratigueya = new Mokepon('Ratigueya', 'img/Ratigueya.png', 5, 'img/ground.png')
let hipodogeEnemigo = new Mokepon('Hipodoge', 'img/Hipodoge.png', 5, 'img/flame.webp')
let capipepoEnemigo = new Mokepon('Capipepo', 'img/Capipepo.png', 5, 'img/water.png')
let ratigueyaEnemigo = new Mokepon('Ratigueya', 'img/Ratigueya.png', 5, 'img/ground.png')

hipodoge.ataques.push(
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Trance ⌛', id: 'boton-trance' }
)

hipodogeEnemigo.ataques.push(
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Trance ⌛', id: 'boton-trance' }
)

capipepo.ataques.push(
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Trance ⌛', id: 'boton-trance' }
)

capipepoEnemigo.ataques.push(
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Trance ⌛', id: 'boton-trance' }
)

ratigueya.ataques.push(
    { nombre: 'Trance ⌛', id: 'boton-trance' },
    { nombre: 'Trance ⌛', id: 'boton-trance' },
    { nombre: 'Trance ⌛', id: 'boton-trance' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' }
)

ratigueyaEnemigo.ataques.push(
    { nombre: 'Trance ⌛', id: 'boton-trance' },
    { nombre: 'Trance ⌛', id: 'boton-trance' },
    { nombre: 'Trance ⌛', id: 'boton-trance' },
    { nombre: 'Esencia ✨', id: 'boton-esencia' },
    { nombre: 'Flujo ➰', id: 'boton-flujo' }
)

mokepones.push(hipodoge, capipepo, ratigueya);


function iniciarJuego() {
    sectionSeleccionarAtaque.style.display = 'none';
    sectionReiniciar.style.display = 'none';
    sectionVerMapa.style.display = 'none';

    mokepones.forEach((mokepon) => {
        opcionDeMokepones = `
            <input type="radio" name="mascota" id=${mokepon.nombre} />
            <label class="tarjeta-de-mokepon" for=${mokepon.nombre}>
                <img src=${mokepon.foto} alt=${mokepon.nombre}>
                <p>
                    ${mokepon.nombre}
                </p>
            </label>
        `;
        contenedorTarjetas.innerHTML += opcionDeMokepones;

        inputHipodoge = document.getElementById('Hipodoge');
        inputCapipepo = document.getElementById('Capipepo');
        inputRatigueya = document.getElementById('Ratigueya');
    })

    botonMascotaJugador.addEventListener('click', seleccionarMascotaJugador)
    botonReiniciar.addEventListener('click', reiniciarJuego)
}


function seleccionarMascotaJugador() {
    if (inputHipodoge.checked) {
        spanMascotaJugador.innerHTML = inputHipodoge.id
        mascotaJugador = inputHipodoge.id;
    } else if (inputCapipepo.checked) {
        spanMascotaJugador.innerHTML = inputCapipepo.id
        mascotaJugador = inputCapipepo.id;
    } else if (inputRatigueya.checked) {
        spanMascotaJugador.innerHTML = inputRatigueya.id
        mascotaJugador = inputRatigueya.id;
    } else {
        alert('Selecciona una mascota')
        return;
    }

    extraerAtaques(mascotaJugador);

    sectionSeleccionarMascota.style.display = 'none';

    sectionVerMapa.style.display = 'flex';
    //lienzo.drawImage(imagenDeCapipepo, capipepo.x, capipepo.y, capipepo.ancho, capipepo.alto);

    iniciarMapa();
}

function extraerAtaques(mascotaJugador) {
    let ataques
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador === mokepones[i].nombre) {
            ataques = mokepones[i].ataques;
        }
    }
    mostrarAtaques(ataques);
}

function mostrarAtaques(ataques) {
    ataques.forEach((ataque) => {
        ataquesMokepon = `
            <button class="btnAtaque BAtaque" id=${ataque.id}>${ataque.nombre}</button>
        `;
        contenedorAtaques.innerHTML += ataquesMokepon;
    })

    botonEsencia = document.getElementById("boton-esencia");
    botonFlujo = document.getElementById("boton-flujo");
    botonTrance = document.getElementById("boton-trance");

    botones = document.querySelectorAll('.BAtaque');

    console.log(botones);
}

function seleccionarMascotaEnemigo(enemigo) {
    spanMascotaEnemigo.innerHTML = enemigo.nombre;
    ataquesMokeponEnemigo = enemigo.ataques;
    secuenciaAtaque();
}

function secuenciaAtaque() {
    botones.forEach((boton) => {
        boton.addEventListener('click', (e) => {
            if (e.target.textContent === 'Esencia ✨') {
                ataqueJugador.push("Esencia ✨");
                console.log(ataqueJugador);
            } else if (e.target.textContent === 'Flujo ➰') {
                ataqueJugador.push("Flujo ➰");
                console.log(ataqueJugador);
            } else {
                ataqueJugador.push("Trance ⌛");
                console.log(ataqueJugador);
            }
            boton.style.background = '#585572';
            boton.disabled = true;
            ataqueAleatorioEnemigo();
        })
    });
}

function ataqueAleatorioEnemigo() {
    let ataqueAleatorio = aleatorio(0, ataquesMokeponEnemigo.length - 1);
    console.log("Ataques Enemigo ", ataquesMokeponEnemigo);
    ataqueEnemigo.push(ataquesMokeponEnemigo[ataqueAleatorio].nombre);
    console.log(ataqueEnemigo);
    iniciarPelea();
}

function iniciarPelea() {
    if (ataqueJugador.length === 5) {
        combate()
    }
}


function indexAmbosOponentes(jugador, enemigo) {
    indexAtaqueJugador = ataqueJugador[jugador];
    indexAtaqueEnemigo = ataqueEnemigo[enemigo];
}

function combate() {


    for (let i = 0; i < ataqueJugador.length; i++) {
        if (ataqueJugador[i] === ataqueEnemigo[i]) {
            indexAmbosOponentes(i, i);
            crearMensaje("EMPATE");
        }
        else if (ataqueJugador[i] === 'Esencia ✨' && ataqueEnemigo[i] === 'Trance ⌛') {
            indexAmbosOponentes(i, i);
            crearMensaje("GANASTE");
            victoriasJugador++;
            spanVidasJugador.innerHTML = victoriasJugador;
        }
        else if (ataqueJugador[i] === 'Flujo ➰' && ataqueEnemigo[i] === 'Esencia ✨') {
            indexAmbosOponentes(i, i);
            crearMensaje("GANASTE");
            victoriasJugador++;
            spanVidasJugador.innerHTML = victoriasJugador;
        }
        else if (ataqueJugador[i] === 'Trance ⌛' && ataqueEnemigo[i] === 'Flujo ➰') {
            indexAmbosOponentes(i, i);
            crearMensaje("GANASTE");
            victoriasJugador++;
            spanVidasJugador.innerHTML = victoriasJugador;
        }
        else {
            indexAmbosOponentes(i, i);
            crearMensaje("PERDISTE");
            victoriasEnemigo++;
            spanVidasEnemigo.innerHTML = victoriasEnemigo;
        }
    }

    revisarVidas()
}


function revisarVidas() {
    if (victoriasJugador === victoriasEnemigo) {
        crearMensajeFinal("EMPATE!")
    } else if (victoriasJugador > victoriasEnemigo) {
        crearMensajeFinal("FELICITACIONES! Ganaste :)")
    } else {
        crearMensajeFinal('PERDISTE :(')
    }
}


function crearMensaje(resultado) {
    let notification = document.createElement('p');
    let nuevoAtaquesJugador = document.createElement('p');
    let nuevoAtaquesEnemigo = document.createElement('p');

    notification.innerHTML = resultado;
    nuevoAtaquesJugador.innerHTML = indexAtaqueJugador;
    nuevoAtaquesEnemigo.innerHTML = indexAtaqueEnemigo;

    sectionMensajes.innerHTML = resultado;
    ataquesJugador.appendChild(nuevoAtaquesJugador);
    ataquesEnemigo.appendChild(nuevoAtaquesEnemigo);
}

function crearMensajeFinal(resultadoFinal) {
    let parrafo = document.createElement('p')
    // parrafo.innerHTML = resultadoFinal
    sectionMensajes.innerHTML = resultadoFinal

    // sectionMensajes.appendChild(parrafo)
    sectionReiniciar.style.display = 'block'
}


function reiniciarJuego() {
    location.reload()
}


function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

function pintarCanvas() {
    mascotaJugadorObjeto.x = mascotaJugadorObjeto.x + mascotaJugadorObjeto.velocidadX;
    mascotaJugadorObjeto.y = mascotaJugadorObjeto.y + mascotaJugadorObjeto.velocidadY;
    lienzo.clearRect(0, 0, mapa.width, mapa.height);
    lienzo.drawImage(mapaBackground, 0, 0, mapa.width, mapa.height);
    mascotaJugadorObjeto.pintarMokepon();
    hipodogeEnemigo.pintarMokepon();
    capipepoEnemigo.pintarMokepon();
    ratigueyaEnemigo.pintarMokepon();
    if (mascotaJugadorObjeto.velocidadX !== 0 || mascotaJugadorObjeto.velocidadY !== 0) {
        revisarColition(hipodogeEnemigo);
        revisarColition(capipepoEnemigo);
        revisarColition(ratigueyaEnemigo);

    }
}

function detenerMovimiento() {
    mascotaJugadorObjeto.velocidadX = 0;
    mascotaJugadorObjeto.velocidadY = 0;
}

function moverArriba() {
    mascotaJugadorObjeto.velocidadY = -5;
}

function moverIzquierda() {
    mascotaJugadorObjeto.velocidadX = -5;
}

function moverAbajo() {
    mascotaJugadorObjeto.velocidadY = 5;
}

function moverDerecha() {
    mascotaJugadorObjeto.velocidadX = 5;
}

function sePresionoUnaTecla(event) {
    console.log(event)
    switch (event.key) {
        case "ArrowUp":
            moverArriba();
            break;
        case "ArrowDown":
            moverAbajo();
            break;
        case "ArrowLeft":
            moverIzquierda();
            break;
        case "ArrowRight":
            moverDerecha();
            break;
        default:
            break;
    }
}


function iniciarMapa() {
    mascotaJugadorObjeto = obtenerObjMascota();
    intervalo = setInterval(pintarCanvas, 50)

    window.addEventListener('keydown', sePresionoUnaTecla);
    window.addEventListener('keyup', detenerMovimiento);
}

function obtenerObjMascota() {
    for (let i = 0; i < mokepones.length; i++) {
        if (mascotaJugador === mokepones[i].nombre) {
            return mokepones[i];
        }
    }
}


function revisarColition(enemigo) {
    const arribaEnemigo = enemigo.y;
    const abajoEnemigo = enemigo.y + enemigo.alto;
    const izquierdaEnemigo = enemigo.x;
    const derechaEnemigo = enemigo.x + enemigo.ancho;
    const arribaMascota = mascotaJugadorObjeto.y;
    const abajoMascota = mascotaJugadorObjeto.y + mascotaJugadorObjeto.alto;
    const izquierdaMascota = mascotaJugadorObjeto.x;
    const derechaMascota = mascotaJugadorObjeto.x + mascotaJugadorObjeto.ancho;

    if (
        abajoMascota < arribaEnemigo ||
        arribaMascota > abajoEnemigo ||
        derechaMascota < izquierdaEnemigo ||
        izquierdaMascota > derechaEnemigo
    ) {
        return;
    }

    detenerMovimiento();
    clearInterval(intervalo);
    console.log("Se detecto una colision con " + enemigo.nombre);
    sectionSeleccionarAtaque.style.display = 'flex';
    sectionVerMapa.style.display = 'none';

    seleccionarMascotaEnemigo(enemigo);
    // alert("!Hay colisión! " + enemigo.nombre);
}

window.addEventListener('load', iniciarJuego)