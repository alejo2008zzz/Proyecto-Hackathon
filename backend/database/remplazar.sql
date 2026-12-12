SELECT
    s.id,
    s.organizacion_id,
    o.nombre AS organizacion,
    s.usuario_responsable_id,
    s.fecha_programada,
    s.estado_seguimiento,
    s.observaciones,
    s.resultado,
    s.fecha_realizacion,
    s.creado_en
FROM seguimientos s
INNER JOIN organizaciones o
    ON o.id = s.organizacion_id
ORDER BY s.fecha_programada DESC;