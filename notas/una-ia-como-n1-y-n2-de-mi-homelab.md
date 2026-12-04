---
title: Una IA como N1 y N2 de mi homelab (y yo de N3)
date: 2026-12-04
summary: "Monté un servidor MCP para que Claude pueda revisar e investigar mi homelab: contenedores, discos, copias, monitorización y DNS. Lo que no puede hacer es cambiar nada sin que yo lo apruebe. Cuento cómo está diseñado, por qué esta vez la IA es en la nube y qué encontró el primer día."
tags: [IA, MCP, Claude, Homelab, Seguridad, Automatización]
---

En cualquier equipo de sistemas, las incidencias pasan por niveles. El N1 recibe el aviso y comprueba lo básico, el N2 investiga y encuentra la causa, y el N3 decide qué se cambia. En mi [homelab](/notas/como-esta-montado-mi-homelab/) los tres niveles era yo: si algo fallaba, me tocaba entrar por SSH, revisar contenedores, logs y copias, y luego arreglarlo.

Lo que más tiempo me llevaba no era arreglar, sino averiguar qué pasaba. Esa parte es la que quería delegar. La decisión de cambiar algo, no.

Así que monté un **servidor MCP** que deja a una IA hacer de N1 y N2: revisa, investiga y me da la causa probable con las pruebas. El N3 sigo siendo yo: cualquier cambio necesita mi aprobación.

## Qué es un MCP

MCP (*Model Context Protocol*) es un estándar abierto para que una IA use herramientas externas. En la práctica, es un pequeño servidor que le dice a la IA "esto es lo que puedes hacer": cada herramienta tiene un nombre, una descripción y unos parámetros, y la IA decide cuándo usarla.

Lo conecto a Claude como conector personalizado, así que lo uso desde la app, en el ordenador o en el móvil. Le pregunto "¿se hicieron las copias esta noche?" y es Claude quien decide qué consultar en cada máquina para responder.

## El reparto: N1, N2 y N3

El servidor tiene 18 herramientas, separadas en dos grupos.

**Lectura (11): la IA las usa sin preguntar.** Estado de cada mini PC, espacio y salud SMART de los discos, contenedores y sus logs, actualizaciones pendientes, resultado de las copias, monitores de Uptime Kuma, estadísticas de AdGuard y si la web responde.

**Acciones (7): siempre con mi aprobación.** Reiniciar un contenedor, actualizar una pila de Docker, lanzar una copia, aplicar actualizaciones del sistema, reiniciar un mini PC (y cancelar ese reinicio) y encender mi PC de escritorio por Wake-on-LAN.

Cuando Claude quiere usar una acción, la app me enseña cuál y con qué parámetros, y espera a que diga que sí. Es el mismo flujo que un cambio en un equipo de verdad: alguien propone y otro aprueba.

Además hay un tercer grupo que **no pasa por la IA**: lo rutinario. Las actualizaciones de Debian y Docker se instalan solas de madrugada, y cada mini PC se reinicia solo si hace falta, escalonados para que nunca estén caídos los dos a la vez. Para "actualiza y reinicia si toca" no hace falta inteligencia, hace falta que funcione siempre, aunque falle internet. La IA llega después: a las 6:45 revisa cómo ha ido la noche y me deja un informe para cuando me levanto.

## Cómo está montado

```
Claude (app)
   │ HTTPS + OAuth
   ▼
túnel de Cloudflare ──▶ servidor MCP (Docker, en el mini PC de monitorización)
                             │ SSH con clave restringida
               ┌─────────────┴─────────────┐
               ▼                           ▼
        agente en homelab          agente en el otro mini PC
     (solo verbos permitidos)    (solo verbos permitidos)
```

- El servidor está escrito en Python con FastMCP y corre en Docker, con el sistema de ficheros en solo lectura y sin privilegios.
- Llega a internet por el mismo [túnel de Cloudflare](/notas/mi-cloudflare-en-terraform/) que esta web. La ruta nueva la añadí con Terraform, como el resto.
- Para hablar con las máquinas no usa una shell: entra por SSH con una clave que **solo puede ejecutar un script**, el agente, que acepta una lista cerrada de operaciones.

## Seguridad: que la IA no pueda salirse del guion

Darle a una IA acceso a mis servidores solo tiene sentido si lo que puede hacer está acotado por diseño, no por buena voluntad.

- **Sin shell libre.** El agente acepta verbos concretos (`containers`, `logs`, `backups`, `restart`...), valida cada parámetro y rechaza todo lo demás. Probé a pasarle cosas como `ping; id` o `$(id)`: las rechaza sin ejecutarlas.
- **Listas blancas.** Solo se pueden reiniciar o actualizar los contenedores y pilas que yo he apuntado en cada máquina. El túnel, el DNS y el propio MCP no están: si se reiniciaran, me quedaría sin acceso o sin red, y esos prefiero tocarlos a mano.
- **Doble confirmación en lo delicado.** Para actualizar el sistema o reiniciar un mini PC, la IA tiene que repetir el nombre de la máquina. Si confunde una con otra, la acción se rechaza. El reinicio, además, se programa con un minuto de margen y se puede cancelar.
- **Acceso solo para mí.** La conexión usa OAuth con GitHub, y el servidor solo acepta a mi usuario.
- **Secretos fuera de las variables de entorno.** Las claves van en ficheros montados en el contenedor, así que no aparecen en `docker inspect`. AdGuard tiene un usuario propio para el MCP, que puedo revocar sin tocar el mío.
- **Todo queda registrado.** Cada llamada al agente se apunta en el log del sistema de cada máquina.
- **Los trabajos largos no dependen de la conexión.** Las actualizaciones se lanzan como unidades de systemd y terminan aunque se corte la sesión. El resultado lo consulto después.

## Nube o local: por qué esta vez es Claude

En la nota del [informe diario con IA local](/notas/un-informe-diario-del-homelab-con-ia-local/) defendía que los datos reales de mi red los analizara un modelo en mi casa. Aquí he hecho lo contrario, y es justo explicarlo.

Ese informe se genera una vez al día, y mi PC puede tardar un minuto en arrancar. Para administrar el homelab necesito otra cosa: poder preguntar a cualquier hora, desde el móvil, y que responda aunque mi PC esté apagado. Eso, hoy, solo me lo da un modelo en la nube.

Lo que asumo es que Claude ve lo que devuelven las herramientas: estados, logs y nombres de servicios. Lo que hago para que sea lo mínimo:

- Ninguna herramienta devuelve contraseñas ni claves, y la salida de cada una tiene un tamaño máximo.
- No hay forma de pedirle "léeme este fichero": solo existen las consultas que yo he definido.
- El informe con IA local sigue funcionando. Son dos herramientas para dos usos distintos.

## El primer caso real llegó el mismo día

La mañana que terminé de montarlo hubo un corte de luz. Al preguntarle por el estado, vio que los dos mini PC llevaban el mismo tiempo encendidos y que habían arrancado a la vez, y comprobó que todos los contenedores habían vuelto. Yo no tuve que entrar en ninguna máquina.

Hubo también una falsa alarma, y fue culpa mía. Al probar a mano la herramienta de copias, recorté la salida para que fuera más corta. El recorte cortó justo antes de la copia de esa noche, así que parecía que no se había hecho. Mirándolo bien, la copia estaba: había terminado a las 03:39. La lección es la de siempre: antes de dar algo por roto, mirar los datos completos.

Y encontró dos cosas que no estaba buscando: un servidor DNS externo que falla de vez en cuando, y un equipo de casa que hace más de la mitad de todas las consultas DNS. Las dos están en la lista para investigar.

## Lo que no hace (todavía)

- **No vigila en tiempo real.** Investiga cuando le pregunto y cada mañana con el informe. Para avisar de una caída sigo teniendo Uptime Kuma y Grafana con alertas a Telegram.
- **No actúa sola.** Puede proponer reiniciar algo, pero no hacerlo. Por ahora prefiero que sea así: en casa tengo microcortes de red, y no quiero que un fallo puntual acabe en un reinicio que nadie ha pedido.
- **No sube de versión las imágenes con versión fija.** Eso es un cambio en el repositorio y lo hago a propósito.

## Lo que me llevo

- **Lo difícil no fue el código, sino decidir qué puede hacer sola.** El código lo escribí con Claude en un par de ratos. Las decisiones de diseño (qué es lectura, qué es acción, qué queda fuera) fueron cosa mía y son lo que de verdad importa.
- **Para lo rutinario, herramientas de siempre.** Las actualizaciones nocturnas no necesitan IA, necesitan ser fiables.
- **La IA como N1/N2 funciona porque el N3 sigue siendo una persona.** Me ahorra el tiempo de investigar, pero la responsabilidad del cambio sigue siendo mía.
