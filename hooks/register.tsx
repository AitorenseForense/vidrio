import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vidrio esmerilado: luces de colores flotando despacio detrás de paneles translúcidos.
const { theme, problems } = makeColors({
  label: 'Vidrio',
  roles: { accent: '#2B7FD9', danger: '#D93B4A', success: '#2E9E6B', warning: '#C98A12', pro: '#8A5CF6' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#E9EEF5',
        'surface-1': '#F1F5FA',
        'surface-2': '#F8FAFD',
        'surface-3': '#F8FAFD',
        'text-primary': '#12202F',
        'text-secondary': '#33475C',
        'text-muted': '#52657A',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0B1020',
        'surface-1': '#121933',
        'surface-2': '#18213F',
        'surface-3': '#1C2647',
        'text-primary': '#EAF2FF',
        'text-secondary': '#BCCBE6',
        'text-muted': '#93A5C6',
      },
    },
  },
})

// Tres luces difusas que se mueven muy despacio. Sin imágenes, solo vectores.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.bg { fill: #E9EEF5 }
.a { animation: da 48s ease-in-out infinite alternate }
.b { animation: db 62s ease-in-out infinite alternate }
.c { animation: dc 55s ease-in-out infinite alternate }
@keyframes da { from { transform: translate(0px, 0px) } to { transform: translate(180px, 120px) } }
@keyframes db { from { transform: translate(0px, 0px) } to { transform: translate(-220px, 90px) } }
@keyframes dc { from { transform: translate(0px, 0px) } to { transform: translate(120px, -160px) } }
@media (prefers-color-scheme: dark) { .bg { fill: #0B1020 } }
</style>
<defs>
<radialGradient id="ga"><stop offset="0" stop-color="#5AB0FF" stop-opacity="0.55"/><stop offset="1" stop-color="#5AB0FF" stop-opacity="0"/></radialGradient>
<radialGradient id="gb"><stop offset="0" stop-color="#B48CFF" stop-opacity="0.5"/><stop offset="1" stop-color="#B48CFF" stop-opacity="0"/></radialGradient>
<radialGradient id="gc"><stop offset="0" stop-color="#4FE0C0" stop-opacity="0.4"/><stop offset="1" stop-color="#4FE0C0" stop-opacity="0"/></radialGradient>
</defs>
<rect class="bg" width="1600" height="1000"/>
<circle class="a" cx="300" cy="250" r="520" fill="url(#ga)"/>
<circle class="b" cx="1300" cy="300" r="560" fill="url(#gb)"/>
<circle class="c" cx="800" cy="850" r="500" fill="url(#gc)"/>
</svg>`

const pane = { radius: 16, borderColor: 'border', borderWidth: 1, shadow: { y: 4, blur: 18, color: '#0000001F' } } as const

// Hover del botón un poco más claro: el del sistema dejaba el texto a 4.3:1.
for (const mode of Object.values(theme.inputs as Record<string, Record<string, string> | undefined>)) {
  if (mode !== undefined) {
    mode['role-accent-fill-hover'] = '#3A8DE6'
  }
}

export const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'vidrio', glass: { blur: 28, opacity: 0.55 } },
  style: {
    Heading: { color: 'text-accent', fontWeight: 'semibold' },
    UserMessage: { ...pane, color: 'text-primary', backgroundColor: 'surface-2', paddingX: 16, paddingY: 12 },
    AssistantMessage: { ...pane, color: 'text-primary', backgroundColor: 'surface-1', padding: 14 },
    ToolUse: { color: 'text-secondary', backgroundColor: 'surface-1', radius: 12, paddingX: 10 },
  },
}

export { problems }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // Una versión de la app que no acepte `style` rechaza todo: reintenta sin él.
      $.ui.log(String(error))
      const { style: _style, ...rest } = LOOK
      set = await $.theme.set(rest)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Luces de colores difusas tras un cristal esmerilado" isInteractive />
  })
}
