# Módulo 02 — Fundamentos de Angular

## Propósito

Extender el proyecto `ppw-angular-21` para practicar los fundamentos modernos de Angular: componentes standalone, signals, `computed`, y el nuevo control flow (`@if`, `@for`, `@switch`) sobre una feature real llamada `profile`.

---

## Tecnologías practicadas

| Concepto | Descripción |
|----------|-------------|
| Signals | Estado reactivo local con `signal()` |
| Computed | Valores derivados automáticos con `computed()` |
| `@if` / `@else` | Renderizado condicional moderno |
| `@for` | Iteración de listas con tracking |
| `@switch` | Selección de plantilla por valor |
| RouterLink | Navegación declarativa entre páginas |

---

## Estructura agregada

```
src/
  app/
    features/
      profile/
        pages/
          profile-page.ts
          profile-page.html
```

---

## Evidencias — Módulo 2: Fundamentos de Angular

### 1. Página de perfil (`/profile`)

![Profile page](assets/02-profile-page.png)

Vista inicial de la página `/profile` mostrando el nombre completo generado por `computed()`, la edad, la categoría de edad calculada con `@switch`, y la lista de habilidades renderizada con `@for`.

---

### 2. Página de perfil tras cambio de datos

![Profile page changed](assets/02-profile-page-changed.png)

La misma página `/profile` después de presionar el botón "Cambiar datos". Se observa cómo las signals actualizan reactivamente el nombre (Ana González), la edad (22) y la categoría de edad (Joven).

---

### 3. Enlace en la página de inicio

![Home link](assets/02-home-link.png)

La página de inicio (`/`) mostrando el enlace "Ir a mi perfil" que conecta la `HomePage` con la nueva feature `profile` usando `RouterLink`.

---

### 4. Código: signals y computed en VS Code

![Signals code](assets/02-signals-code.png)

Vista del archivo `profile-page.ts` en VS Code mostrando la definición de las signals `firstName`, `lastName`, `age` y `skills`, junto con los `computed` `fullName` y `ageCategory`.

---

## Autor

**Nombre:** Verónica Cobos  
**Materia:** Programación y Plataformas Web  
**Módulo:** 02 — Fundamentos de Angular
