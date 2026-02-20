class Heroi {
    static totalHerois = 0;

    constructor(nom, univers, vidaInicial = 100) {
        this.nom = nom;
        this.univers = univers;

        // Implementa aquí el Closure per a la vida
        // ???
        
        // Actualitza el comptador estàtic
        // ???
    }

    // Afegeix el mètode atacar al prototip
    atacar(enemic) {
        // ???
    }

    // Mètode per recuperar la vida (Closure access)
    getVida() {
        // ???
    }

    // Mètode per rebre dany (Closure access)
    rebreDany(punts) {
        // ???
    }

    // MECANISME D'HIDRATACIÓ
    static hidratar(dadesPlanes) {
        console.log("Reanimant heroi des del subconscient...");
        // ??? (ha de retornar una nova instància amb les dades recuperades)
    }
}

// LÒGICA DE LA INTERFÍCIE (DOM i BOM)
const gestorApp = {
    herois: [],
    
    guardarAlLocal() {
        // ???
    },

    carregarDelLocal() {
        // ??? (Aquí és on passa la hidratació)
    },

    actualitzarInterficie() {
        // ??? (Crear elements al DOM, mirar navigator.onLine, etc.)
    }
};

// Inicialització
window.addEventListener('load', () => {
    gestorApp.carregarDelLocal();
});