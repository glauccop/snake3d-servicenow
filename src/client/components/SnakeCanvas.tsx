import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { SnakeGame, type GameCallbacks } from '../game/engine'

export interface SnakeCanvasHandle {
    start: () => void
}

// Monta o motor Three.js num div e o destrói ao desmontar
const SnakeCanvas = forwardRef<SnakeCanvasHandle, GameCallbacks>(function SnakeCanvas(props, ref) {
    const hostRef = useRef<HTMLDivElement>(null)
    const gameRef = useRef<SnakeGame | null>(null)
    const cbRef = useRef(props)
    cbRef.current = props

    useEffect(() => {
        if (!hostRef.current) return
        const game = new SnakeGame(hostRef.current, {
            onScore: (s) => cbRef.current.onScore(s),
            onGameOver: (s) => cbRef.current.onGameOver(s),
        })
        gameRef.current = game
        return () => {
            game.dispose()
            gameRef.current = null
        }
    }, [])

    useImperativeHandle(ref, () => ({ start: () => gameRef.current?.start() }), [])

    return <div className="snake-canvas" ref={hostRef} />
})

export default SnakeCanvas
