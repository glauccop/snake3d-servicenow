import React from 'react'
import { Button } from '@servicenow/react-components/Button'

interface OverlayProps {
    gameOver: boolean
    lastScore: number
    newRecord: boolean
    onPlay: () => void
}

export default function Overlay({ gameOver, lastScore, newRecord, onPlay }: OverlayProps) {
    const label = gameOver ? (newRecord ? '🏆 Novo recorde! Jogar de novo' : 'Jogar de novo') : 'Jogar'
    return (
        <div className="snake-overlay">
            <h1 className="snake-overlay__title">
                {gameOver ? 'FIM DE ' : 'SNAKE '}
                <span>{gameOver ? 'JOGO' : '3D'}</span>
            </h1>
            {gameOver ? (
                <div className="snake-overlay__final">
                    Você fez <b>{lastScore}</b> ponto(s).
                </div>
            ) : (
                <p className="snake-overlay__text">
                    Coma os orbes de energia, cresça o máximo que conseguir e não bata em si mesmo.
                </p>
            )}
            <div className="snake-overlay__keys">
                PC: <b>↑ ↓ ← →</b> / <b>W A S D</b> · <b>Espaço</b> pausa · Celular: <b>deslize</b> na tela
            </div>
            <Button label={label} variant="primary" size="lg" onClicked={onPlay} />
        </div>
    )
}
