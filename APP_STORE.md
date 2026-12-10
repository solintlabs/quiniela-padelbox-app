# Textos para App Store / Google Play (QuinielaBOX, dic 2026)

Texto para pegar en App Store Connect y Google Play Console.

**Estado real de la ficha (comprobado 2026-12-10, versión 1.3.8 en tienda):**
la app tiene dos idiomas en App Store Connect y los dos están desfasados.
- **Inglés (el principal):** "QuinielaBOX+ es una app de quinielas deportivas privada…
  torneo 2026… App exclusiva para miembros del club. Sin compras integradas".
- **Español (México):** subtítulo "App Quiniela Mundial 2026" y descripción del Mundial
  PADELBOX con "premios del bote común". Es la que ve cualquier iPhone en español.
Pega el texto de abajo en los dos idiomas (o borra el inglés y deja el español como
principal). La app está publicada en EE. UU. y Venezuela; no en España.

Reglas de tienda que siguen vigentes:
- Nada de premios en dinero, botes ni cuotas en la ficha ni en las capturas.
- No es una plataforma de apuestas: los puntos no se canjean por dinero.

---

## Apple App Store

### Nombre (30)
```
QuinielaBOX
```

### Subtítulo (30)
```
Quinielas de fútbol con amigos
```

### Texto promocional (170), se cambia sin nueva revisión
```
Crea tu quiniela de LaLiga, Liga MX, Premier, Champions o Libertadores en un minuto, invita a tu grupo con un link y compite en el ranking toda la temporada.
```

### Descripción (4000)
```
QuinielaBOX es la forma más fácil de montar una quiniela de fútbol con tus amigos, tu club o tu oficina.

CREA TU QUINIELA EN UN MINUTO
• Elige la competición: LaLiga, Premier League, Liga MX, Champions, Libertadores y muchas más
• Los partidos y resultados se cargan solos, no tienes que apuntar nada
• Ponle nombre, color y logo a tu quiniela
• Invita a tu grupo con un link o un código

PRONOSTICA Y COMPITE
• Pronostica el marcador de cada partido y cámbialo las veces que quieras hasta el cierre
• Los puntos se calculan solos al terminar cada partido
• Ranking en vivo de tu quiniela
• Cuando cierra un partido, mira qué pronosticó cada uno y la tendencia del grupo
• Avisos antes de que cierren los pronósticos para que no se te pase ninguno

PARA ORGANIZADORES
• Gestiona jugadores y competiciones desde el móvil
• Gratis hasta 15 jugadores
• Plan Pro para grupos grandes: hasta 500 jugadores, varias competiciones a la vez, sin anuncios y con tu marca

SIN CONTRASEÑAS
• Entra con un código que te llega al email, con Apple o con Google

QuinielaBOX no es una plataforma de apuestas: es un juego de pronósticos entre amigos.

Soporte: https://www.quinielabox.com/soporte
```

### Palabras clave (100)
```
quiniela,pronosticos,futbol,liga,laliga,ligamx,premier,champions,porra,polla,ranking,amigos
```

### Novedades de esta versión
```
Nueva QuinielaBOX: crea tu propia quiniela de cualquier liga, invita a tu grupo con un link y compite en el ranking toda la temporada.
```

### URLs
- Política de privacidad: `https://www.quinielabox.com/privacy`
- Soporte: `https://www.quinielabox.com/soporte`
- Marketing: `https://www.quinielabox.com`

### Categoría
Principal: **Deportes**. Secundaria: **Entretenimiento**.

### Edad
**4+**. En el cuestionario: sin apuestas ni concursos con dinero real.

### Privacidad de la app (App Privacy)
Todo "vinculado al usuario" y **no** usado para rastreo:
- Información de contacto → Email y nombre (cuenta)
- Identificadores → ID de usuario (cuenta; también se envía a RevenueCat si se activa la compra integrada)
- Contenido del usuario → Fotos (logo de la quiniela, opcional) y Otros (pronósticos)
- Compras → Historial de compras (solo si se activa la compra integrada del plan Pro)

Sin SDK de anuncios ni de analítica en la app: el hueco de anuncios es autopromoción propia.

### Cuenta para el revisor
`apple-review@solint.cloud` (entra con código OTP que llega a ese email).

### Disponibilidad y el botón "Subir a Pro"
"Subir a Pro" abre el pago con tarjeta (Stripe) de quinielabox.com. Apple solo
permite ese enlace en el **storefront de Estados Unidos**, y ahí no cobra comisión.
En cualquier otro país (Venezuela incluida) el enlace está prohibido sin IAP.
Recomendado: publicar solo en **Estados Unidos** (los venezolanos con Apple ID de
EE. UU. siguen viéndola). Para volver a abrir otros países hay que activar antes la
compra integrada (RevenueCat).

---

## Google Play

### Descripción breve (80)
```
Crea tu quiniela de fútbol, invita a tu grupo y compite en el ranking.
```

### Descripción completa
La misma que la de App Store.

### Categoría
**Deportes**

### URLs
- Política de privacidad: `https://www.quinielabox.com/privacy`
- Eliminación de cuenta: `https://www.quinielabox.com/account/delete`
- Web: `https://www.quinielabox.com`

### Pagos
Google Play exige su sistema de facturación para bienes digitales. Antes de
publicar en Play, activa la compra integrada (RevenueCat) o apaga `upgrade.enabled`
para Android.

---

## Capturas
Las de `store/screenshots/` son del Mundial PADELBOX (podio, partidos del Mundial).
Hay que rehacerlas con una quiniela de liga de ejemplo: hub "Mis quinielas",
partidos de LaLiga con pronósticos, ranking y crear quiniela.
