import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { COLORS, GRID } from './config'

export interface Stage {
    scene: THREE.Scene
    camera: THREE.PerspectiveCamera
    renderer: THREE.WebGLRenderer
    composer: EffectComposer
    food: THREE.Mesh
    camBaseY: number
    resize: (w: number, h: number) => void
    dispose: () => void
}

// Monta cena, câmera, luzes, tabuleiro, comida e pós-processamento (bloom)
export function createStage(container: HTMLElement): Stage {
    const w = container.clientWidth || window.innerWidth
    const h = container.clientHeight || window.innerHeight
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(COLORS.bg)
    const fog = new THREE.Fog(COLORS.bg, 22, 42)
    scene.fog = fog
    const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.8, 0.6, 0.2)
    composer.addPass(bloom)

    scene.add(new THREE.AmbientLight(0x4060a0, 0.6))
    const key = new THREE.DirectionalLight(0xffffff, 1.1)
    key.position.set(8, 18, 10)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 })
    scene.add(key)

    const board = new THREE.Mesh(
        new THREE.BoxGeometry(GRID, 0.5, GRID),
        new THREE.MeshStandardMaterial({ color: COLORS.board, roughness: 0.85, metalness: 0.2 })
    )
    board.position.y = -0.75
    board.receiveShadow = true
    scene.add(board)

    const grid = new THREE.GridHelper(GRID, GRID, COLORS.gridMain, COLORS.gridSub)
    grid.position.y = -0.49
    scene.add(grid)

    const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(GRID, 1, GRID)),
        new THREE.LineBasicMaterial({ color: COLORS.neon })
    )
    edges.position.y = -0.5
    scene.add(edges)

    const food = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.45, 1),
        new THREE.MeshStandardMaterial({
            color: COLORS.food, emissive: COLORS.food, emissiveIntensity: 1.2, roughness: 0.2,
        })
    )
    food.castShadow = true
    food.add(new THREE.PointLight(COLORS.food, 2, 6))
    scene.add(food)

    const stage: Stage = {
        scene, camera, renderer, composer, food, camBaseY: 20,
        resize(width, height) {
            const aspect = width / height
            // em retrato afasta a câmera para o tabuleiro inteiro aparecer
            const zoom = aspect < 1 ? 1 + (1 - aspect) * 1.15 : 1
            stage.camBaseY = 20 * zoom
            camera.aspect = aspect
            camera.position.set(0, stage.camBaseY, 16 * zoom)
            camera.lookAt(0, 0, 0)
            camera.updateProjectionMatrix()
            fog.near = 22 * zoom
            fog.far = 42 * zoom
            renderer.setSize(width, height)
            composer.setSize(width, height)
        },
        dispose() {
            scene.traverse((o) => {
                const m = o as THREE.Mesh
                m.geometry?.dispose()
                const mat = m.material as THREE.Material | THREE.Material[] | undefined
                if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
                else mat?.dispose()
            })
            composer.dispose()
            renderer.dispose()
            renderer.domElement.remove()
        },
    }
    stage.resize(w, h)
    return stage
}
