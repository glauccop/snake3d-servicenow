import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'

// Entrada no navegador "All": Snake 3D > Jogar
export const snake3d_menu = ApplicationMenu({
    $id: Now.ID['snake3d-menu'],
    title: 'Snake 3D',
    hint: 'Jogo da cobrinha 3D',
    description: 'Snake 3D em React + Three.js',
    active: true,
})

Record({
    $id: Now.ID['snake3d-module-play'],
    table: 'sys_app_module',
    data: {
        title: 'Jogar',
        application: snake3d_menu,
        link_type: 'DIRECT',
        query: 'x_snc_snake3d_snake.do',
        hint: 'Abrir o Snake 3D',
        active: true,
        order: 100,
    },
})
