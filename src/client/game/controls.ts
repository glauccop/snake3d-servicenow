import { SWIPE_MIN } from './config'

export interface ControlHandlers {
    turn: (x: number, z: number) => void
    togglePause: () => void
}

const KEYS: Record<string, [number, number]> = {
    ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
    ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
    ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
    ArrowRight: [1, 0], d: [1, 0], D: [1, 0],
}

// Teclado (setas/WASD, espaço pausa) e deslize no celular. Retorna função de limpeza.
export function attachControls(target: Window, h: ControlHandlers): () => void {
    const onKey = (e: KeyboardEvent) => {
        const d = KEYS[e.key]
        if (d) {
            e.preventDefault() // evita rolar a página dentro do iframe do Polaris
            h.turn(d[0], d[1])
        } else if (e.key === ' ') {
            e.preventDefault()
            h.togglePause()
        }
    }

    let tx = 0, ty = 0, touching = false
    const onStart = (e: TouchEvent) => {
        tx = e.touches[0].clientX
        ty = e.touches[0].clientY
        touching = true
    }
    const onMove = (e: TouchEvent) => {
        if (!touching) return
        const t = e.touches[0]
        const dx = t.clientX - tx
        const dy = t.clientY - ty
        if (Math.abs(dx) < SWIPE_MIN && Math.abs(dy) < SWIPE_MIN) return
        if (Math.abs(dx) > Math.abs(dy)) h.turn(dx > 0 ? 1 : -1, 0)
        else h.turn(0, dy > 0 ? 1 : -1)
        tx = t.clientX // permite encadear deslizes
        ty = t.clientY
    }
    const onEnd = () => { touching = false }

    target.addEventListener('keydown', onKey)
    target.addEventListener('touchstart', onStart, { passive: true })
    target.addEventListener('touchmove', onMove, { passive: true })
    target.addEventListener('touchend', onEnd, { passive: true })
    return () => {
        target.removeEventListener('keydown', onKey)
        target.removeEventListener('touchstart', onStart)
        target.removeEventListener('touchmove', onMove)
        target.removeEventListener('touchend', onEnd)
    }
}
