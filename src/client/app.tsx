import React, { useCallback, useEffect, useRef, useState } from 'react'
import SnakeCanvas, { type SnakeCanvasHandle } from './components/SnakeCanvas'
import Hud from './components/Hud'
import Overlay from './components/Overlay'
import { readBest, saveBest } from './game/config'
import './app.css'

const TITLE = 'Snake 3D'

export default function App() {
    const canvas = useRef<SnakeCanvasHandle>(null)
    const [score, setScore] = useState(0)
    const [best, setBest] = useState(readBest)
    const [showOverlay, setShowOverlay] = useState(true)
    const [gameOver, setGameOver] = useState(false)
    const [lastScore, setLastScore] = useState(0)
    const [newRecord, setNewRecord] = useState(false)
    const bestRef = useRef(best)

    useEffect(() => {
        // título da página, inclusive dentro do iframe do Polaris
        document.title = TITLE
        if (window.self !== window.top) {
            ;(window as any).CustomEvent?.fireTop?.('magellanNavigator.permalink.set', {
                relativePath: window.location.pathname + window.location.search,
                title: TITLE,
            })
        }
    }, [])

    const handleGameOver = useCallback((final: number) => {
        const record = final > bestRef.current
        if (record) {
            bestRef.current = final
            saveBest(final)
            setBest(final)
        }
        setLastScore(final)
        setNewRecord(record)
        setGameOver(true)
        setShowOverlay(true)
    }, [])

    const handlePlay = useCallback(() => {
        setShowOverlay(false)
        canvas.current?.start()
    }, [])

    return (
        <div className="snake-app">
            <SnakeCanvas ref={canvas} onScore={setScore} onGameOver={handleGameOver} />
            <Hud score={score} best={best} />
            {showOverlay && (
                <Overlay gameOver={gameOver} lastScore={lastScore} newRecord={newRecord} onPlay={handlePlay} />
            )}
        </div>
    )
}
