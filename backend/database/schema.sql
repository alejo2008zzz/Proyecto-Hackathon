CREATE TABLE IF NOT EXISTS usuarios (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol VARCHAR(20) NOT NULL DEFAULT 'GESTOR' CHECK (rol IN ('ADMIN','FACILITADOR','GESTOR','METODOLOGO','COORDINADOR','CONSULTA')),
  activo SMALLINT NOT NULL DEFAULT 1 CHECK (activo IN (0,1)),
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS mesas_sectoriales (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  codigo VARCHAR(30) NOT NULL UNIQUE,
  nombre VARCHAR(160) NOT NULL,
  sector VARCHAR(120) NOT NULL,
  regional VARCHAR(120) NOT NULL,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS organizaciones (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(200) NOT NULL,
  sector VARCHAR(120) NOT NULL,
  ambito VARCHAR(120) NOT NULL,
  pais VARCHAR(100) NOT NULL,
  ciudad VARCHAR(100) NOT NULL,
  direccion VARCHAR(255) NOT NULL DEFAULT 'No registrada',
  tipo_organizacion VARCHAR(20) NOT NULL CHECK (tipo_organizacion IN ('Empresa','Academia','Gobierno')),
  pertinencia VARCHAR(10) CHECK (pertinencia IN ('Alta','Media','Baja')),
  observaciones TEXT,
  estado_vinculacion VARCHAR(30) NOT NULL DEFAULT 'Identificada' CHECK (estado_vinculacion IN ('Identificada','Contactada','En seguimiento','Vinculada','No interesada')),
  mesa_sectorial_id BIGINT REFERENCES mesas_sectoriales(id) ON DELETE SET NULL ON UPDATE CASCADE,
  usuario_responsable_id BIGINT REFERENCES usuarios(id) ON DELETE SET NULL ON UPDATE CASCADE,
  fecha_registro DATE NOT NULL DEFAULT CURRENT_DATE,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_org_nombre ON organizaciones(nombre);
CREATE INDEX IF NOT EXISTS idx_org_sector ON organizaciones(sector);
CREATE INDEX IF NOT EXISTS idx_org_pais ON organizaciones(pais);
CREATE INDEX IF NOT EXISTS idx_org_estado ON organizaciones(estado_vinculacion);
CREATE TABLE IF NOT EXISTS contactos (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  organizacion_id BIGINT NOT NULL REFERENCES organizaciones(id) ON DELETE CASCADE ON UPDATE CASCADE,
  nombre_contacto VARCHAR(150) NOT NULL,
  cargo VARCHAR(120), correo VARCHAR(150), telefono VARCHAR(40) NOT NULL,
  es_principal SMALLINT NOT NULL DEFAULT 0 CHECK (es_principal IN (0,1)),
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_contacto_org ON contactos(organizacion_id);
CREATE TABLE IF NOT EXISTS comunicaciones (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  organizacion_id BIGINT NOT NULL REFERENCES organizaciones(id) ON DELETE CASCADE ON UPDATE CASCADE,
  usuario_responsable_id BIGINT NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  tipo_comunicacion VARCHAR(20) NOT NULL CHECK (tipo_comunicacion IN ('Llamada','Correo','Reunion','Observacion')),
  fecha_comunicacion TIMESTAMP NOT NULL,
  canal VARCHAR(20) NOT NULL CHECK (canal IN ('Telefono','Correo','Presencial','Virtual','Otro')),
  resultado VARCHAR(150) NOT NULL,
  respuesta VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE' CHECK (respuesta IN ('CON_RESPUESTA','SIN_RESPUESTA','PENDIENTE')),
  observaciones TEXT NOT NULL,
  es_borrador SMALLINT NOT NULL DEFAULT 0 CHECK (es_borrador IN (0,1)),
  enviado SMALLINT NOT NULL DEFAULT 0 CHECK (enviado IN (0,1)),
  fecha_envio TIMESTAMP,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_com_org ON comunicaciones(organizacion_id);
CREATE INDEX IF NOT EXISTS idx_com_borrador ON comunicaciones(es_borrador);
CREATE INDEX IF NOT EXISTS idx_com_respuesta ON comunicaciones(respuesta);
CREATE TABLE IF NOT EXISTS seguimientos (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  organizacion_id BIGINT NOT NULL REFERENCES organizaciones(id) ON DELETE CASCADE ON UPDATE CASCADE,
  usuario_responsable_id BIGINT NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  fecha_programada TIMESTAMP NOT NULL,
  estado_seguimiento VARCHAR(15) NOT NULL DEFAULT 'Pendiente' CHECK (estado_seguimiento IN ('Pendiente','Realizado')),
  observaciones TEXT NOT NULL, resultado TEXT, fecha_realizacion TIMESTAMP,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_seg_estado_fecha ON seguimientos(estado_seguimiento,fecha_programada);
CREATE TABLE IF NOT EXISTS historial_estados (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  organizacion_id BIGINT NOT NULL REFERENCES organizaciones(id) ON DELETE CASCADE ON UPDATE CASCADE,
  usuario_responsable_id BIGINT NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  estado_anterior VARCHAR(30) CHECK (estado_anterior IN ('Identificada','Contactada','En seguimiento','Vinculada','No interesada')),
  estado_nuevo VARCHAR(30) NOT NULL CHECK (estado_nuevo IN ('Identificada','Contactada','En seguimiento','Vinculada','No interesada')),
  observaciones TEXT,
  cambiado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_hist_org ON historial_estados(organizacion_id);
