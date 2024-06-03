export const State = {
    INVALID:            -1,
    LOADING:             0,
    PLAYING:             1,
    GAMEOVER:            2,
    END_TURN:            3,
    BATTLEFIELD:         4,
}

export const Grids = {
    BATTLE_GRID1:   1,
    BATTLE_GRID2:   2,
    HAND1_GRID:     3,
    HAND2_GRID:     4,
    EVENT_GRID1:    5,
    EVENT_GRID2:    6,
    JOSEPH_GRID:    7, 
    MINION_GRID1:   8,
    MINION_GRID2:   9,
    PLAYER_GRID1:   10,
    PLAYER_GRID2:   11,
    PLAYER_CHARACTER1: 12,
    PLAYER_CHARACTER2: 13,
    JOSEPH:            14,
}
export const CardImg = {
    LEÑADOR:         0,
    CUBIERTOS_METAL: 1,
}

export const Phases={
    REINICIO: -3, 
    PHASE_STEAL_CARD: -2,
    SELECT_PHASE: -1,
    SKIP:    0,
    PHASE_1: 1,
    PHASE_2: 2,
    PHASE_3: 3,
    PHASE_4: 4,
    PHASE_DISCARD: 5,
    FINAL_TURN: 6,
    

}
export const MessageCategory = {
    NORMAL: 0,
    DAMAGE: 1,
}

export const CellStates ={
    NOT_SELECTED: -1,
    HOVER: 0,
    SELECTED: 1,
    OCCUPIED: 2,
}

export const CellRange = {
    NORMAL : 0,
    POSIBLE: 1,
    NOT_POSIBLE: 2
}

export const CardRange = {
    NORMAL : 0,
    POSIBLE: 1,
    NOT_POSIBLE: 2
}

export const ButtonStates ={
    NOT_SELECTED: -1,
    HOVER: 0,
    SELECTED: 1
}

export const CardStates ={
    NOT_SELECTED:      -1,
    HOVER:              0,
    SELECTED:           1,
    ZOOM:               2,
    BACK:               3,
    HIDDEN:             4,
    MOVED:              5,
    PREPARING:          6,
    PREPARING_HOVER :   7,
    PREPARED:           8,
    INACTIVE:           9,
    EQUIPPING:          10,
    JOSEPH:             11,
    EVENT_USED:         12,
    EVENT_USING:        13,
    BATTLEFIELD_JOSEPH: 14,
}

export const Players ={
    PLAYER1: 0,
    PLAYER2: 1,
}

export const ImgRoutes ={
    SMALLIMG: "./img/imagenes_pequeñas/",
    BIGIMG: "./img/imagenes_grandes/",
    SMALLBORDER: "./img/bordes_pequeños/",
    BIGBORDER: "./img/bordes_grandes/",
    ICONS: "./img/iconos/",
}
export const StealStates ={
    COMPROBATION: -1,
    STEAL_CARD: 0,
    FINISH: 1
}

export const AttackPhases ={
    SELECTION:                  0,
    COMPROBATION:               1,
    DEFEND:                     2,
    ATTACK:                     3,
    IS_ANY_MINION_DEAD:         4,
    MELEE_ATTACK:               5,
    GO_BACK:                    6
}

export const MessageStates = {
    OFF:                -1,
    NOT_PRINTING:        0,
    PRINTING:            1,
    FADING:              2
}

export const MovePhases ={
    CARD_SELECTION:         0,
    CELL_HOVER:             3,
    CELL_SELECTION:         1,
    MOVE:                   2,
    MOVING:                 4,
    EFFECTS_COMPROBATION:   5

}

export const GraseBarrelStates ={
    CARD_SELECTION: 0,
    CELL_HOVER:     3,
    CELL_SELECTION: 1,
    MOVE:           2,
    

}

export const PlayEventsPhases ={
    EVENT_SELECTION:0,
    CARD_SELECTION: 1,
    PLAY_EVENT:     2

}

export const EffectId={
    STUN:               1,
    BURN:               2,
    CONFUSION:          3,
    OILED:              4,
    ROOT:               5,
    STATS_CHANGER:      6,
    POSITION_MODIFIERS: 7,
    DIRECT_DAMAGE:      8,
    SPELL_BOOK:         9,
    FRIEND:             10,
    WATER_BUCKET:       11,
    BOOK:               12,
    SUMMON_CHARACTER:   13,
    JOSEPH:             14, 
    EVENT_DURATION:     15,
    COOLDOWN:           16,
    ATTACK:             17,
    INIT_BURN:          18,
    
}
export const ParticleType ={
    EXPLOSION:  0,
    BLOOD:      1,
    FORK:       2,
    WATERMELON: 3,
    CHANDELIER: 4,
    CROSSBOW:   5,
    SHIELD:     6,
}
export const particleState = {
    ON:1,
    OFF:0,
    FADE: -1

}
export const Sound = {
    NO_SOUND:  -1,
    GAME_MUSIC: 0,
    MOVE:       1,
    ZOOM:       2,
    PREPARATION:3,
    APPLY:      4,
    FIST:       5,
    MELEE:      6,
    MISSILE:    7,
    JOSEPH:     8,
    CHARACTER:  9,
    KILLED:     10,
    DEFEND:     11
}
export const Battlefield = {
    JOSEPH:             0,
    WAITER_OZANTUS:     1,
    WAITER_PAZUS:       2,
    WAITER_ALDAKUS:     3,
    WAITER_AITOSTUS:    4,
    CHARACTER_LUKRETIA: 5,
    CHARACTER_CHAIR:    6,
    CHARACTER_XG:       7,
    CHARACTER_ANGELO:   8
}
