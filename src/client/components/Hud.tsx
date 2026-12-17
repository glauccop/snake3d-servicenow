import React from 'react'

interface HudProps {
    score: number
    best: number
}

export default function Hud({ score, best }: HudProps) {
    return (
        <div className="snake-hud">
            <div className="snake-hud__stat">
                <div className="snake-hud__label">Pontos</div>
                <div className="snake-hud__value">{score}</div>
            </div>
            <div className="snake-hud__stat">
                <div className="snake-hud__label">Recorde</div>
                <div className="snake-hud__value">{best}</div>
            </div>
        </div>
    )
}
