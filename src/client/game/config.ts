// Configuração do jogo (mesmos valores do Snake 3D original)
export const GRID = 17 // tabuleiro GRID x GRID
export const HALF = (GRID - 1) / 2
export const BASE_TICK = 150 // ms por passo (velocidade inicial)
export const MIN_TICK = 70 // velocidade máxima
export const TICK_STEP = 4 // aceleração por ponto
export const SWIPE_MIN = 24 // px mínimos para contar como deslize
export const BEST_KEY = 'snake3d_best'

export const COLORS = {
    bg: 0x0a0e1a,
    neon: 0x00ffc6,
    board: 0x121a2e,
    gridMain: 0x1f3a5c,
    gridSub: 0x16263f,
    body: 0x0bb98c,
    bodyEmissive: 0x065f47,
    food: 0xff3d7f,
}

export interface Cell {
    x: number
    z: number
}

export function readBest(): number {
    try {
        return Number(window.localStorage.getItem(BEST_KEY) || 0)
    } catch {
        return 0
    }
}

export function saveBest(value: number): void {
    try {
        window.localStorage.setItem(BEST_KEY, String(value))
    } catch {
        // armazenamento indisponível: o recorde vale só para esta sessão
    }
}
