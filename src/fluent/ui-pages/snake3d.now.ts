import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import snakePage from '../../client/index.html'

export const snake3d_page = UiPage({
    $id: Now.ID['snake3d-page'],
    endpoint: 'x_snc_snake3d_snake.do',
    description: 'Snake 3D - jogo da cobrinha em Three.js + React',
    category: 'general',
    html: snakePage,
    direct: true,
})
