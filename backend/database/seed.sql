INSERT INTO mesas_sectoriales(codigo,nombre,sector,regional) VALUES
('MS-TI','Mesa Sectorial de Gestión de Tecnología y Talento Digital','Tecnologías de la información','Bogotá D.C.'),
('MS-IND','Mesa Sectorial de Industria','Industria','Antioquia')
ON CONFLICT (codigo) DO UPDATE SET nombre=EXCLUDED.nombre,sector=EXCLUDED.sector,regional=EXCLUDED.regional;
