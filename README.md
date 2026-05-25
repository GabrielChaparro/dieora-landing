# hwcollector-landing

Landing de marketing para Dieora.

## Stack

- Next.js 15
- TypeScript
- CSS plano

## Desarrollo local

```bash
npm install
npm run dev
```

La landing queda disponible en `http://localhost:3000`.

## Variables

```bash
NEXT_PUBLIC_APP_URL=https://app.dieora.com
```

Si no defines `NEXT_PUBLIC_APP_URL`, la landing usa `https://app.dieora.com` por defecto.

## Verificaciones recomendadas

```bash
npm run lint
npm run build
npm run start
```

## Deploy recomendado

- Dominio: `dieora.com`
- CTA `Iniciar sesion / Crear cuenta` -> `https://app.dieora.com`
- Rutas legales publicas:
  - `/privacidad`
  - `/terminos`
  - `/aviso-legal`

## Nota

Este starter se genero dentro de `hwcollector-app/landing` para acelerar el arranque.
La idea final es moverlo a su repo propio: `hwcollector-landing`.
