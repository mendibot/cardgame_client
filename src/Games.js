class Games {
    constructor() {
        this.players = [];
        this.turnsCount = 0;
        this.eventsCount = 0;
        this.winner;
        this.date = new Date(); // Genera la fecha automáticamente al crear la instancia
        this.phases = [
            { name: 'Skip', count: 0 },
            { name: 'Play Event', count: 0 },
            { name: 'Prepare Event', count: 0 },
            { name: 'Move', count: 0 },
            { name: 'Attack', count: 0 }
        ];
        this.ataques = [
            { nombre: "Melee", quantity: 0},
            { nombre: "Distance", quantity: 0 }
        ];
    }
}

export default Games;
