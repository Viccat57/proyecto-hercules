# Proyecto Hércules (RIV Trainer)

App móvil de entrenamiento con **mecánicas de competencia estilo Duolingo**: rutinas, seguimiento de progreso y ligas que se ganan con récords personales (PRs). El backend corre en AWS bajo un enfoque *serverless* y por fases, para mantener los costos casi en cero hasta validar la demanda real.

> **Nombre:** "Proyecto Hércules" es un nombre temporal de trabajo.

---

## Visión

Que entrenar sea tan constante y adictivo como una lección de Duolingo: el usuario sigue su rutina, registra sus marcas y compite por subir de liga según sus PRs, con un cronómetro nativo integrado a la pantalla de ejercicios.

## Funcionalidades principales

| Área | Descripción |
| --- | --- |
| **Rutinas y consejos** | Rutinas por días y ejercicios, descansos, consejos prácticos de gimnasio, con imágenes o GIFs ligeros. |
| **Cronómetro nativo** | Cronómetro integrado en la pantalla que muestra los ejercicios. |
| **Seguimiento** | Registro de avances, mediciones corporales y sesiones. |
| **Ligas** | Se sube de liga según los PRs. Las ligas se dividen por **máquina, grupo muscular o ejercicio**. |
| **Cuentas** | Autenticación con Amazon Cognito. |
| **Entrada con stylus** | Función del S-Pen (Samsung) estandarizada como capacidad general, aplicable a Apple Pencil, Huawei y otros. |

## Modelo de negocio

| Plan | Contenido |
| --- | --- |
| **Gratuito** | Funcionalidad base, con publicidad integrada en el front-end. |
| **Tier 1 – Básica** | La misma funcionalidad, sin anuncios. |
| **Tier 2 – Coach** | Seguimiento personalizado por un coach. |
| **Tier 3 – Fármacos** | Registro manual de farmacología (sin recomendaciones automáticas). **Sujeto a revisión legal previa.** |

**Pagos:** se usará una única pasarela (MercadoPago, PayPal u otra) para simplificar la integración y generar confianza. La decisión se toma en la Fase 0.

## Arquitectura

| Componente | Servicio |
| --- | --- |
| API | Amazon API Gateway |
| Backend | AWS Lambda |
| Autenticación | Amazon Cognito |
| Datos (inicio) | DynamoDB (capa gratuita) |
| Datos (escala) | Amazon RDS PostgreSQL, solo cuando el modelo relacional lo justifique |
| Archivos | Amazon S3 (imágenes, GIFs, contenido estático) |
| Secretos | AWS Secrets Manager / Parameter Store |
| IA (Fase 3) | API externa o Amazon Bedrock (pago por token) |

Principios: sin servidores encendidos 24/7, alertas de presupuesto desde el primer día y credenciales gestionadas de forma segura.

---

## Stack del frontend móvil

| Componente | Tecnología |
| --- | --- |
| Framework | React Native con [Expo](https://expo.dev) (SDK 58) |
| Lenguaje | TypeScript |
| Navegación | Expo Router (rutas por archivos en `src/app`) |
| Gestor de paquetes | pnpm |

## Cómo correr la app

### Requisitos

- [Node.js](https://nodejs.org) (versión LTS)
- [pnpm](https://pnpm.io/installation)
- La app **Expo Go** en tu teléfono (App Store o Google Play), o un emulador de Android/iOS, recuerda desactivar la actualización automática para que no se actualice y enfrentar problemas de que no corra con versiones anteriores a SDK 59

### Instalación y arranque

```bash
git clone <url-del-repo>
cd proyecto-hercules
pnpm install
pnpm start
```

Se abrirá Expo en la terminal con un código QR:

- **Android:** escanéalo desde la app Expo Go.
- **iPhone:** escanéalo con la cámara y abre el enlace en Expo Go.

Tu teléfono y tu computadora deben estar en la **misma red wifi**. Si Windows pregunta por el firewall, permite el acceso. También puedes presionar `a` en la terminal para abrir un emulador de Android, o `i` para el simulador de iOS (solo en Mac).

### Comandos útiles

| Comando | Para qué sirve |
| --- | --- |
| `pnpm start` | Inicia el servidor de desarrollo |
| `pnpm start --clear` | Lo inicia limpiando la caché (útil si algo se queda "pegado") |
| `pnpm expo install <paquete>` | Instala una librería con la versión compatible con el SDK de Expo |
| `pnpm exec tsc --noEmit` | Revisa los tipos de TypeScript |

> Este proyecto usa **pnpm**. No uses `npm` ni `npx`: reemplaza `npx expo ...` por `pnpm expo ...`.

### Problemas comunes

- **El QR no conecta:** revisa que estén en la misma red y que el firewall no bloquee a Node.
- **Errores raros después de cambiar de rama o instalar algo:** corre `pnpm install` y luego `pnpm start --clear`.

---

## Plan por fases

### Fase 0 — Definición y recorte de alcance

**Objetivo:** delimitar qué entra en la primera prueba y qué se pospone del sistema actual (`riv-trainer-clientes-y-rutinas`).

- Definir el flujo principal móvil: consejos, rutinas y perfil básico.
- Seleccionar un subconjunto limpio del catálogo de ejercicios y su material visual.
- Revisar las reglas de integridad del esquema actual (relaciones por convención, sin claves foráneas en el DDL) para evitar inconsistencias al migrar.
- Configurar alertas de presupuesto y manejo seguro de credenciales en AWS.
- **Decidir la pasarela de pagos.**
- **Crear el proyecto en Jira** y asignar tareas por persona, con metas de tiempo fijadas por el propio equipo.

**Entregable:** lista cerrada de pantallas, endpoints mínimos y modelo de datos inicial.

### Fase 1 — MVP de validación (costo mínimo)

**Objetivo:** probar el flujo básico con usuarios reales gastando entre ~$0 y $5 USD/mes.

- Registro e inicio de sesión con **Cognito**.
- Perfil simple: datos básicos y objetivo del usuario.
- Catálogo de rutinas y consejos, con imágenes o GIFs ligeros desde S3.
- **Cronómetro nativo** en la pantalla de ejercicios.
- Backend con API Gateway + Lambda y datos en DynamoDB.

**Fuera de alcance:** ligas, publicidad, pagos, nutrición, cuestionarios médicos, farmacología, IA generativa y animaciones complejas.

### Fase 2 — Seguimiento, competencia y monetización

**Objetivo:** incorporar el registro real del entrenamiento, activar las ligas y empezar a monetizar.

- Registro de avances, mediciones corporales y sesiones por usuario.
- Rutinas personalizadas, calentamiento, progresión y recordatorios.
- **Ligas por PRs**, divididas por máquina, grupo muscular o ejercicio.
- **Publicidad integrada** en el plan gratuito y **Tier 1** (sin anuncios) con la pasarela elegida.
- Migración a **RDS PostgreSQL** si el modelo relacional y el historial por usuario ya lo justifican, con claves foráneas, validaciones estrictas y respaldos automáticos.
- Vista compartible mediante enlace para rutinas y logros.

### Fase 3 — Coach, módulos especializados e IA

**Objetivo:** integrar capacidades avanzadas una vez validada la retención.

- **Tier 2 – Coach:** seguimiento personalizado de usuarios.
- **Asistente de IA acotado:** generación o ajuste de rutinas bajo demanda, con las reglas duras de seguridad en código (como derivación ante lesiones) y respaldo determinista si falla el modelo.
- **Nutrición y cardio:** cálculo energético (Mifflin-St Jeor), plan por raciones equivalentes y cardio por zonas.
- **Salud y seguridad:** cuestionario de evaluación con banderas.
- **Tier 3 – Fármacos:** registro manual, sin recomendaciones automáticas, **solo tras aprobar la revisión legal**.
- Límites de uso por usuario y monitoreo de costos y latencia de la IA.

### Fase 4 — Optimización y ecosistema

**Objetivo:** pulir la experiencia y preparar el crecimiento.

- **Estandarización de la función de stylus** (S-Pen, Apple Pencil, Huawei, etc.).
- Refinamiento de la experiencia móvil y métricas de uso.
- Caché en API y cliente, y políticas de ciclo de vida en S3.
- Revisión del dimensionamiento de la base de datos y de los costos por servicio con métricas reales.
- Integración controlada con módulos administrativos externos (pagos o membresías).

---

## Criterios de avance

- **No pasar de fase por inercia.** Cada salto de arquitectura (en especial una base SQL permanente o llamadas de IA) debe responder a uso comprobado en la fase anterior.
- **Seguridad y límites primero.** Las validaciones médicas, los bloqueos por lesión y los topes de presupuesto se implementan en el backend antes de escalar el número de usuarios.

## Decisiones tomadas

- **Sin exportación a PDF.** Se elimina del producto; en su lugar se usan vistas compartibles por enlace.
- **Ligas desde la Fase 2**, porque dependen del registro de PRs.
- **Tier 3 (fármacos) condicionado a revisión legal.**

## Pendientes

- [ ] Elegir pasarela de pagos (MercadoPago, PayPal, etc.).
- [ ] Revisión legal del Tier 3 (fármacos).
- [ ] Definir el nombre definitivo (hoy "Proyecto Hércules").
- [ ] Aprender el funcionamiento de Lambda para el backend.
- [ ] Definir los componentes de cada página y globales.
- [ ] Diseñar pestaña de clientes.
- [ ] Agregar clientes desde un contacto de WhatsApp
- [x] Divertirnos.
