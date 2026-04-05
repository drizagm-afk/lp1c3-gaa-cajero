# CAJERO AUTOMÁTICO

Proyecto desarrollado para la actividad autónoma de LP1. Usando la simulación de cajero automático desarrollada en clase, extendiendola para permitir previsualizar, reordenar y eliminar transacciones antes de aplicarlas.

## Mejora Implementada
En vez de aplicar las transacciones instantáneamente, se implementó **Renderizado Condicional** y **Plantillas Reutilizables (<template>)** para crear una "lista" de previsualización de transacciones.

### Explicación Breve
1. **¿Qué necesidad detecté en la interfaz inicial?**
    De permitir al usuario corregir errores antes de alterar su saldo real, creando una vista previa de transacciones.

2. **¿Qué mejora decidí implementar?**
    Un sistema de vista previa de transacciones interactiva. La vista oculta o muestra botones dependiendo de si el usuario ha seleccionado una transacción específica y permite reordenar y eliminar transacciones de la lista.

3. **¿Cómo se activa esa mejora?**
    Se activa al ingresar un monto, y al hacer click sobre una tarjeta de transacción (renderizado condicional), lo cual cambia la interfaz para mostrar las opciones de "Mover Arriba/Abajo" y "Eliminar".

4. **¿Qué elementos del DOM se modifican?**
    - El contenedor `#tx-stack` recibe elementos creados a partir del `<template id="tx-bp">`.
    - Se alterna la clase `.select` en las tarjetas y en el contenedor `#tx` para mostrar/ocultar los botones correspondientes por CSS.
    - Los textos de `#balance` y `#balance-preview` se actualizan dinámicamente para una "animación" en los cambios de saldo.

5. **¿Qué función o evento de JavaScript interviene?**
    La lógica se divide en módulos para mejor organización. `Data.addTransaction` actualiza el estado y emite un evento, `transaction.js` escucha este evento, clona la plantilla y le añade un `EventListener` de tipo `click` para gestionar la selección.