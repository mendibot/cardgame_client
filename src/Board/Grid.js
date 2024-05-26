import Cell from "./Cell.js";
import { Grids, Players, CellStates } from "../Constants.js";

export default class Grid {
    constructor(grid) {
        this.grid = grid;
    }

    isAnyCellSelected() {
        let isCellSelected = false;

        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                if (this.grid[i][index].state === CellStates.SELECTED) {
                    isCellSelected = true;
                }
            }
        }

        return isCellSelected;
    }

    isAnyCellocupated(decks) {
        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                this.grid[i][index].isOccupied(decks);
            }
        }
    }

    isAnyCellOccupied()
    {
        let isOccupied = false;
        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                if (this.grid[i][index].state === CellStates.OCCUPIED) {
                    isOccupied = true;
                }
            }
        }
        return isOccupied;
    }

    getCellSelected() {
        let cellSelected;

        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                if (this.grid[i][index].state === CellStates.SELECTED) {
                    cellSelected = this.grid[i][index];
                }
            }
        }

        return cellSelected;
    }

    getCellHover() {
        let cell;

        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                if (this.grid[i][index].state === CellStates.HOVER) {
                    cell = this.grid[i][index];
                }
            }
        }

        return cell;
    }

    getEmptyCell() {
        let cellSelected;

        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                if (this.grid[i][index].state === CellStates.NOT_SELECTED) {
                    cellSelected = this.grid[i][index];
                }
            }
        }

        return cellSelected;
    }

    areAllCellEmpty() {
        let allCellEmpty = false;

        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                if (this.grid[i][index].state === CellStates.NOT_SELECTED) {
                    allCellEmpty = true;
                }
            }
        }

        return allCellEmpty;
    }

    getRandomEmptyCell() {
        let emptyCells = [];

        for (let i = 0; i < this.grid.length; i++) {
            for (let j = 0; j < this.grid[i].length; j++) {
                if (this.grid[i][j].state === CellStates.NOT_SELECTED) {
                    emptyCells.push(this.grid[i][j]);
                }
            }
        }

        const randomIndex = Math.floor(Math.random() * emptyCells.length);

        return emptyCells[randomIndex];
    }

    setAllCellNormal() {
        for (let i = 0; i < this.grid.length; i++) {
            for (let index = 0; index < this.grid[i].length; index++) {
                this.grid[i][index].setCellNormal();
            }
        }
    }

    static createAllGrids() {
        let arraycells = [];
        let id = 0;

        for (let i = 0; i < 3; i++) {
            arraycells[i] = [];

            for (let j = 0; j < 7; j++) {
                arraycells[i][j] = Cell.create(
                    id,
                    null,
                    (j + 6.75) * 97,
                    (i + 4.9) * 120,
                    63,
                    100,
                    Players.PLAYER1,
                    Grids.BATTLE_GRID1
                );

                id++;
            }
        }

        let arraycells2 = [];

        for (let i = 0; i < 3; i++) {
            arraycells2[i] = [];

            for (let j = 0; j < 7; j++) {
                arraycells2[i][j] = Cell.create(
                    id,
                    null,
                    (j + 6.75) * 97,
                    (i + 1.1) * 120,
                    63,
                    100,
                    Players.PLAYER2,
                    Grids.BATTLE_GRID2
                );

                id++;
            }
        }

        let array3cells = [];
        for (let i = 0; i < 1; i++) {
            array3cells[i] = [];

            for (let j = 0; j < 3; j++) {
                array3cells[i][j] = Cell.create(
                    id,
                    null,
                    (j + 8.7) * 97.5,
                    960,
                    63,
                    100,
                    Players.PLAYER1,
                    Grids.BATTLE_GRID1
                );
                id++;
            }
        }

        let array3cells2 = [];
        for (let i = 0; i < 1; i++) {
            array3cells2[i] = [];

            for (let j = 0; j < 3; j++) {
                array3cells2[i][j] = Cell.create(
                    id,
                    null,
                    (j + 8.7) * 97.5,
                    5,
                    63,
                    100,
                    Players.PLAYER2,
                    Grids.BATTLE_GRID2
                );
                id++;
            }
        }

        let eventcells = [];

        for (let i = 0; i < 3; i++) {
            eventcells[i] = [];

            for (let j = 0; j < 3; j++) {
                eventcells[i][j] = Cell.create(
                    id,
                    null,
                    (i + 2.2) * 105,
                    (j + 4.3) * 140,
                    63,
                    100,
                    Players.PLAYER1,
                    Grids.EVENT_GRID1
                );
                id++;
            }
        }

        let eventcells2 = [];

        for (let i = 0; i < 3; i++) {
            eventcells2[i] = [];

            for (let j = 0; j < 3; j++) {
                eventcells2[i][j] = Cell.create(
                    id,
                    null,
                    (i + 13.6) * 105,
                    (j + 4.3) * 140,
                    63,
                    100,
                    Players.PLAYER2,
                    Grids.EVENT_GRID2
                );
                id++;
            }
        }

        let hand1 = [];

        for (let i = 0; i < 1; i++) {
            hand1[i] = [];

            for (let j = 0; j < 5; j++) {
                hand1[i][j] = Cell.create(
                    id,
                    null,
                    i + 45,
                    (j + 0.1) * 169,
                    63,
                    100,
                    Players.PLAYER1,
                    Grids.PLAYER_GRID1
                );
                id++;
            }
        }

        let hand2 = [];

        for (let i = 0; i < 1; i++) {
            hand2[i] = [];

            for (let j = 0; j < 5; j++) {
                hand2[i][j] = Cell.create(
                    id,
                    null,
                    i + 1820,
                    (j + 0.1) * 169,
                    63,
                    100,
                    Players.PLAYER2,
                    Grids.PLAYER_GRID2
                );
                id++;
            }
        }

        let character1 = [];

        for (let i = 0; i < 1; i++) {
            character1[i] = [];

            for (let j = 0; j < 1; j++) {
                character1[i][j] = Cell.create(
                    id,
                    null,
                    i + 35.25,
                    j + 865.15,
                    130,
                    200,
                    Players.PLAYER1,
                    Grids.PLAYER_CHARACTER1
                );
                id++;
            }
        }

        let character2 = [];

        for (let i = 0; i < 1; i++) {
            character2[i] = [];

            for (let j = 0; j < 1; j++) {
                character2[i][j] = Cell.create(
                    id,
                    null,
                    i + 1755,
                    865.15,
                    130,
                    200,
                    Players.PLAYER2,
                    Grids.PLAYER_CHARACTER2
                );
                id++;
            }
        }

        let joseph = [];

        for (let i = 0; i < 1; i++) {
            joseph[i] = [];

            for (let j = 0; j < 1; j++) {
                joseph[i][j] = Cell.create(id, null, 310, 280, 130, 200, null, Grids.JOSEPH);
                id++;
            }
        }

        const allGrids = [
            arraycells,
            arraycells2,
            eventcells,
            eventcells2,
            array3cells,
            array3cells2,
            hand1,
            hand2,
            character1,
            character2,
            joseph
        ];

        return allGrids;
    }
}
