# LIFE ATLAS
[Simulador Aguascalientes y Madrid](https://uzieltr09-collab.github.io/life-atlas/)

Abre index.html directamente o usa GitHub Pages. Se ejecuta en el navegador. Las preferencias se guardan en el dispositivo. No publiques tus exportaciones JSON, que incluyen datos personales.

## Uso
Configura hogar y horarios en Perfil, selecciona jornada y guardias en Carrera y MIR y compara vivienda, transporte y presupuesto. Resumen permite elegir periodo, exportar CSV o imprimir. Las fechas de vacaciones se escriben como AAAA-MM-DD separadas por coma.

## Reproducción
Ejecuta `node test.cjs` con Node 24 desde la raíz. El archivo HTML contiene el código y el registro de fuentes. Para actualizar precios revisa db y defaults, para tarifas revisa pay, rates y fest. Actualiza las pruebas si cambian las referencias. La rama main publica automáticamente el HTML de la raíz.

## Límites de la versión 0.4
Corte documental del 16 de diciembre de 2026. La proyección de 2028 mantiene referencias anteriores. Consulta Fuentes y los desplegables de cada sección. No hay actualización automática. Las consultas externas son opcionales y dependen de la red.

El escenario inicial usa dos ingresos iguales estimados, dos escenarios R1 de cirugía general con guardias y una vivienda compartida de dos dormitorios. Bosques del Prado Norte usa 88 m² y 13 000 MXN, Castellana 298 usa 70 m² y 1 450 EUR. Son ofertas individuales. En Economía se puede fijar el neto mensual de la pareja. El tiempo de trabajo corresponde a una sola persona. Los alquileres provienen de anuncios y la cesta de 15 productos es parcial. Los saldos excluyen costes sin cotizar. El umbral es el ingreso mensual madrileño menos los demás gastos y menos el saldo mexicano convertido a euros. El neto de general mexicano descuenta solo ISR de la referencia inicial. El MIR aproxima el efecto fiscal con la proporción marginal entre las diferencias de neto y bruto de la tabla CESM para R1. No se valida una nómina ni la elegibilidad migratoria.

Los turnos y el tiempo libre se simulan en intervalos de 15 minutos. Los trayectos son promedios de ámbitos distintos. Las normales climáticas proceden de periodos diferentes. El calendario histórico conserva supuestos personales y no reconstruye todos los indicadores observados. La comparación docente cubre tres hospitales. No hay clasificación de calidad hospitalaria.

## Guardias y bienestar
En Carrera y MIR usa Comparar R1 en ambas sedes para recuperar el escenario si conservas preferencias previas. Se simula agosto libre, 5 guardias por mes activo en Madrid y un ciclo de cuatro días en México. Son referencias de programas docentes, sin media poblacional observada. La frecuencia mexicana procede de Médica Sur y se combina con un escenario IMSS. La base mexicana es parcial y el adicional por guardia queda en cero hasta introducir un importe documentado. El neto mexicano real sigue sin verificarse. Para el hogar confirma el ingreso de la pareja en Economía.

El escenario alternativo quita las guardias y sus descansos asociados. El tiempo libre depende también de la agenda de sueño, tareas y desplazamientos. Los indicadores de la OCDE describen países y no permiten atribuir un riesgo individual ni una diferencia entre ciudades.
