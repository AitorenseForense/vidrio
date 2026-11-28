# vidrio

Tema de vidrio esmerilado para Claude: luces suaves tras paneles translúcidos, claro y oscuro.

Hecho con el sistema de mods soportado de Claude (`$.theme.set`). No modifica la
app instalada: solo le manda datos de tema. Toma el ambiente y los colores de la
serie; no usa logos, personajes, dibujos ni tipografías de nadie.

## Qué cambia
- **Fondo animado:** tres luces de colores (azul, lavanda y aguamarina) que flotan muy despacio detrás de los paneles, con el desenfoque de cristal de la app. Con «reducir movimiento» se quedan quietas.
- **Modo claro y oscuro:** sigue el que tengas elegido en la app.
- **Mensajes:** tarjetas con bordes finos, esquinas de 16 px y sombra suave.
- **Acento:** azul hielo (#2B7FD9); el hover del botón está fijado en #3A8DE6 para que el texto negro pase de 4,3:1 a 6,1:1.

## Contraste (WCAG)
Texto principal ≥ 11:1 en todas las superficies y texto atenuado ≥ 5:1. Los títulos
y los botones superan 4,5:1.

## Instalación

En una sesión de Claude Code en una terminal:

```
/plugin install vidrio --marketplace AitorenseForense/vidrio
```

Desde una shell:

```bash
claude plugin install vidrio --marketplace AitorenseForense/vidrio
```

En la app de escritorio: pulsa + junto a la caja de escribir, luego Plugins,
Add marketplace con `AitorenseForense/vidrio`, y después Add plugin.

Solo se ve un tema a la vez: desactiva los demás desde Plugins.

## Desinstalar

```bash
claude plugin uninstall vidrio
```

O desactívalo desde `/plugin`. La app vuelve a su tema por defecto.
