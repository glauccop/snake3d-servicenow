import * as THREE from 'three'
import { BASE_TICK, COLORS, GRID, HALF, MIN_TICK, TICK_STEP, type Cell } from './config'
import { createStage, type Stage } from './scene'
import { attachControls } from './controls'

export interface GameCallbacks {
    onScore: (score: number) => void
    onGameOver: (score: number) => void
}

const toWorld = (c: Cell) => new THREE.Vector3(c.x - HALF, 0, c.z - HALF)

// Motor do jogo: estado, passos, render loop. Fora do React para não re-renderizar a cada tick.
export class SnakeGame {
    private stage: Stage
    private segGeo = new THREE.BoxGeometry(0.85, 0.85, 0.85)
    private headMat = new THREE.MeshStandardMaterial({
        color: COLORS.neon, emissive: COLORS.neon, emissiveIntensity: 0.6, roughness: 0.3,
    })
    private bodyMat = new THREE.MeshStandardMaterial({
        color: COLORS.body, emissive: COLORS.bodyEmissive, emissiveIntensity: 0.4, roughness: 0.4,
    })
    private segs: THREE.Mesh[] = []
    private snake: Cell[] = []
    private dir: Cell = { x: 1, z: 0 }
    private nextDir: Cell = { x: 1, z: 0 }
    private foodPos: Cell = { x: 0, z: 0 }
    private score = 0
    private tick = BASE_TICK
    private acc = 0
    private last = 0
    private pulseT = 0
    private running = false
    private paused = false
    private raf = 0
    private detach: () => void
    private ro: ResizeObserver

    constructor(private container: HTMLElement, private cb: GameCallbacks) {
        this.stage = createStage(container)
        this.reset()
        this.detach = attachControls(window, {
            turn: (x, z) => this.setDir(x, z),
            togglePause: () => { if (this.running) this.paused = !this.paused },
        })
        this.ro = new ResizeObserver(() => this.stage.resize(container.clientWidth, container.clientHeight))
        this.ro.observe(container)
        this.raf = requestAnimationFrame(this.animate)
    }

    start() {
        this.reset()
        this.running = true
        this.last = performance.now()
    }

    dispose() {
        cancelAnimationFrame(this.raf)
        this.detach()
        this.ro.disconnect()
        this.segs.forEach((m) => this.stage.scene.remove(m))
        this.segGeo.dispose()
        this.headMat.dispose()
        this.bodyMat.dispose()
        this.stage.dispose()
    }

    private setDir(x: number, z: number) {
        if (this.dir.x === -x && this.dir.z === -z) return // não pode inverter 180°
        this.nextDir = { x, z }
    }

    private reset() {
        const c = (GRID / 2) | 0
        this.snake = [{ x: c, z: c }, { x: c - 1, z: c }, { x: c - 2, z: c }]
        this.dir = { x: 1, z: 0 }
        this.nextDir = { x: 1, z: 0 }
        this.score = 0
        this.tick = BASE_TICK
        this.acc = 0
        this.paused = false
        this.cb.onScore(0)
        this.syncMeshes()
        this.placeFood()
    }

    // Reaproveita os meshes em vez de recriá-los a cada passo
    private syncMeshes() {
        while (this.segs.length < this.snake.length) {
            const m = new THREE.Mesh(this.segGeo, this.bodyMat)
            m.castShadow = true
            this.stage.scene.add(m)
            this.segs.push(m)
        }
        while (this.segs.length > this.snake.length) this.stage.scene.remove(this.segs.pop()!)
        this.snake.forEach((c, i) => {
            this.segs[i].material = i === 0 ? this.headMat : this.bodyMat
            this.segs[i].position.copy(toWorld(c))
        })
    }

    private placeFood() {
        const occupied = new Set(this.snake.map((c) => c.x + ',' + c.z))
        let p: Cell
        do p = { x: (Math.random() * GRID) | 0, z: (Math.random() * GRID) | 0 }
        while (occupied.has(p.x + ',' + p.z))
        this.foodPos = p
        this.stage.food.position.copy(toWorld(p))
    }

    private step() {
        this.dir = this.nextDir
        const nx = this.snake[0].x + this.dir.x
        const nz = this.snake[0].z + this.dir.z
        if (nx < 0 || nx >= GRID || nz < 0 || nz >= GRID) return this.die()
        for (let i = 0; i < this.snake.length - 1; i++)
            if (this.snake[i].x === nx && this.snake[i].z === nz) return this.die()

        this.snake.unshift({ x: nx, z: nz })
        if (nx === this.foodPos.x && nz === this.foodPos.z) {
            this.score++
            this.cb.onScore(this.score)
            this.tick = Math.max(MIN_TICK, BASE_TICK - this.score * TICK_STEP)
            this.placeFood()
            this.pulseT = 1
        } else {
            this.snake.pop()
        }
        this.syncMeshes()
    }

    private die() {
        this.running = false
        this.cb.onGameOver(this.score)
    }

    private animate = (now: number) => {
        this.raf = requestAnimationFrame(this.animate)
        const dt = now - (this.last || now)
        this.last = now
        const { food, camera, composer } = this.stage
        food.rotation.y += 0.04
        food.rotation.x += 0.02
        food.position.y = Math.sin(now * 0.004) * 0.2

        if (this.running && !this.paused) {
            this.acc += dt
            while (this.running && this.acc >= this.tick) {
                this.acc -= this.tick
                this.step()
            }
        }
        if (this.pulseT > 0) this.pulseT = Math.max(0, this.pulseT - dt * 0.004)
        camera.position.y = this.stage.camBaseY + this.pulseT * 0.6
        composer.render()
    }
}
