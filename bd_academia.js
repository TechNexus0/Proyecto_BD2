// ==========================================================================================================
// Cómo usar     :
//     En CMD escribe mongosh "mongodb://localhost:27017" --file "C:\Users\tu ruta\carpeta\MONGO\bd_academia.js"
// =========================================================================================================

db = db.getSiblingDB("academia_sabana")

// Limpiar colecciones previas si ya existían
db.estudiantes.drop()
db.instructores.drop()
db.cursos.drop()

// Crear las 3 colecciones por código
db.createCollection("estudiantes")
db.createCollection("instructores")
db.createCollection("cursos")

// =========================
// COLECCIÓN 1: estudiantes
// ========================
db.estudiantes.insertMany([
  { _id: 1,  nombre: "Carlos",    apellido: "Gómez",      edad: 19, ciudad: "Mosquera",    estrato: 2, promedio: 4.2, becado: true,  hobbies: ["Jugar", "Cocinar", "Correr"] },
  { _id: 2,  nombre: "Laura",     apellido: "Martínez",   edad: 21, ciudad: "Madrid",      estrato: 3, promedio: 4.6, becado: true,  hobbies: ["Leer", "Pintar", "Yoga"] },
  { _id: 3,  nombre: "Andrés",    apellido: "Rodríguez",  edad: 18, ciudad: "Funza",       estrato: 2, promedio: 3.5, becado: false, hobbies: ["Fútbol", "Videojuegos"] },
  { _id: 4,  nombre: "Camila",    apellido: "Torres",     edad: 22, ciudad: "Facatativá",  estrato: 2, promedio: 4.0, becado: false, hobbies: ["Bailar", "Cocinar", "Viajar"] },
  { _id: 5,  nombre: "Juan",      apellido: "Pérez",      edad: 20, ciudad: "Mosquera",    estrato: 3, promedio: 3.8, becado: false, hobbies: ["Correr", "Ciclismo", "Nadar"] },
  { _id: 6,  nombre: "Valentina", apellido: "López",      edad: 17, ciudad: "Bogotá",      estrato: 4, promedio: 4.8, becado: true,  hobbies: ["Leer", "Ajedrez", "Programar"] },
  { _id: 7,  nombre: "Santiago",  apellido: "Hernández",  edad: 24, ciudad: "Madrid",      estrato: 2, promedio: 3.4, becado: false, hobbies: ["Jugar", "Música", "Fútbol"] },
  { _id: 8,  nombre: "Daniela",   apellido: "García",     edad: 19, ciudad: "Funza",       estrato: 3, promedio: 4.1, becado: true,  hobbies: ["Fotografía", "Viajar"] },
  { _id: 9,  nombre: "Carlos",    apellido: "Rodríguez",  edad: 24, ciudad: "Madrid",      estrato: 2, promedio: 3.3, becado: false, hobbies: ["Fútbol", "Cine"] },
  { _id: 10, nombre: "Sofía",     apellido: "Ramírez",    edad: 18, ciudad: "Facatativá",  estrato: 2, promedio: 4.5, becado: true,  hobbies: ["Cantar", "Bailar", "Leer"] },
  { _id: 11, nombre: "Laura",     apellido: "Gómez",      edad: 18, ciudad: "Mosquera",    estrato: 2, promedio: 3.9, becado: false, hobbies: ["Jugar", "Correr"] },
  { _id: 12, nombre: "Natalia",   apellido: "Morales",    edad: 20, ciudad: "Mosquera",    estrato: 2, promedio: 4.3, becado: false, hobbies: ["Cocinar", "Repostería", "Cine"] },
  { _id: 13, nombre: "Andrés",    apellido: "Gómez",      edad: 22, ciudad: "Bogotá",      estrato: 3, promedio: 4.1, becado: true,  hobbies: ["Fútbol", "Trotar", "Gimnasio"] },
  { _id: 14, nombre: "Paula",     apellido: "Ortiz",      edad: 19, ciudad: "Funza",       estrato: 3, promedio: 4.7, becado: true,  hobbies: ["Programar", "Leer", "Jugar"] },
  { _id: 15, nombre: "Carlos",    apellido: "Pérez",      edad: 18, ciudad: "Funza",       estrato: 1, promedio: 4.5, becado: true,  hobbies: ["Ciclismo", "Programar"] },
  { _id: 16, nombre: "Camila",    apellido: "Martínez",   edad: 19, ciudad: "Mosquera",    estrato: 2, promedio: 4.4, becado: true,  hobbies: ["Dibujar", "Pintar", "Música"] },
  { _id: 17, nombre: "Juan",      apellido: "Gómez",      edad: 25, ciudad: "Bogotá",      estrato: 4, promedio: 3.2, becado: false, hobbies: ["Tenis", "Nadar", "Viajar"] },
  { _id: 18, nombre: "Valentina", apellido: "Rodríguez",  edad: 21, ciudad: "Madrid",      estrato: 2, promedio: 4.0, becado: false, hobbies: ["Cocinar", "Leer"] },
  { _id: 19, nombre: "David",     apellido: "Reyes",      edad: 27, ciudad: "Funza",       estrato: 3, promedio: 3.3, becado: false, hobbies: ["Jugar", "Cine", "Fútbol"] },
  { _id: 20, nombre: "Laura",     apellido: "Torres",     edad: 25, ciudad: "Facatativá",  estrato: 1, promedio: 4.8, becado: true,  hobbies: ["Programar", "Ajedrez", "Leer"] },
  { _id: 21, nombre: "Santiago",  apellido: "López",      edad: 20, ciudad: "Mosquera",    estrato: 2, promedio: 3.8, becado: false, hobbies: ["Correr", "Gimnasio"] },
  { _id: 22, nombre: "Daniela",   apellido: "Martínez",   edad: 23, ciudad: "Mosquera",    estrato: 3, promedio: 4.2, becado: false, hobbies: ["Fotografía", "Cocinar", "Viajar"] },
  { _id: 23, nombre: "Miguel",    apellido: "Rincón",     edad: 18, ciudad: "Madrid",      estrato: 1, promedio: 3.5, becado: true,  hobbies: ["Fútbol", "Jugar"] },
  { _id: 24, nombre: "Camila",    apellido: "Sánchez",    edad: 24, ciudad: "Funza",       estrato: 2, promedio: 3.6, becado: false, hobbies: ["Bailar", "Patinar", "Música"] },
  { _id: 25, nombre: "Carlos",    apellido: "Martínez",   edad: 27, ciudad: "Bogotá",      estrato: 3, promedio: 3.7, becado: false, hobbies: ["Ciclismo", "Correr", "Acampar"] },
  { _id: 26, nombre: "Andrés",    apellido: "López",      edad: 26, ciudad: "Mosquera",    estrato: 2, promedio: 4.0, becado: false, hobbies: ["Leer", "Cine", "Cocinar"] },
  { _id: 27, nombre: "Esteban",   apellido: "Cárdenas",   edad: 19, ciudad: "Facatativá",  estrato: 2, promedio: 3.4, becado: false, hobbies: ["Videojuegos", "Jugar", "Dibujar"] },
  { _id: 28, nombre: "Valeria",   apellido: "Suárez",     edad: 21, ciudad: "Madrid",      estrato: 3, promedio: 4.6, becado: true,  hobbies: ["Cocinar", "Nadar", "Yoga"] },
  { _id: 29, nombre: "Óscar",     apellido: "Rodríguez",  edad: 28, ciudad: "Funza",       estrato: 2, promedio: 3.9, becado: false, hobbies: ["Fútbol", "Asados", "Música"] },
  { _id: 30, nombre: "Tatiana",   apellido: "Gómez",      edad: 20, ciudad: "Mosquera",    estrato: 1, promedio: 4.4, becado: true,  hobbies: ["Jugar", "Cocinar", "Correr"] }
])

// ==========================
// COLECCIÓN 2: instructores
// ==========================
db.instructores.insertMany([
  { _id: 101, nombre: "Carlos",    apellido: "Figueredo",  edad: 40, area: "Bases de Datos",     experiencia_anios: 12, salario: 4800000, ciudad: "Mosquera",   planta: true,  especialidades: ["SQL", "MongoDB", "Python"] },
  { _id: 102, nombre: "Jorge",     apellido: "Ruiz",       edad: 45, area: "Ambiental y SST",    experiencia_anios: 15, salario: 4500000, ciudad: "Mosquera",   planta: true,  especialidades: ["ISO 14001", "Seguridad Industrial", "Auditoría"] },
  { _id: 103, nombre: "Leonardo",  apellido: "Ortega",     edad: 38, area: "Comunicación",       experiencia_anios: 10, salario: 3900000, ciudad: "Madrid",     planta: false, especialidades: ["Redacción", "Oratoria", "Liderazgo"] },
  { _id: 104, nombre: "Angélica",  apellido: "Espinel",    edad: 34, area: "Cultura Física",     experiencia_anios: 8,  salario: 3600000, ciudad: "Funza",      planta: false, especialidades: ["Ergonomía", "Atletismo", "Nutrición"] },
  { _id: 105, nombre: "Alexis",    apellido: "Arévalo",    edad: 36, area: "Desarrollo Web",     experiencia_anios: 9,  salario: 4400000, ciudad: "Bogotá",     planta: true,  especialidades: ["HTML", "CSS", "JavaScript", "React"] },
  { _id: 106, nombre: "Olga",      apellido: "López",      edad: 50, area: "Ética y Paz",        experiencia_anios: 20, salario: 4900000, ciudad: "Mosquera",   planta: true,  especialidades: ["Derechos Humanos", "Resolución de Conflictos"] },
  { _id: 107, nombre: "Fernando",  apellido: "Medina",     edad: 42, area: "Programación",       experiencia_anios: 14, salario: 4700000, ciudad: "Facatativá", planta: true,  especialidades: ["Java", "Spring Boot", "SQL"] },
  { _id: 108, nombre: "Patricia",  apellido: "Navarro",    edad: 31, area: "Inglés",             experiencia_anios: 6,  salario: 3500000, ciudad: "Bogotá",     planta: false, especialidades: ["Inglés Técnico", "Conversación", "TOEFL"] },
  { _id: 109, nombre: "Carlos",    apellido: "Gómez",      edad: 35, area: "Programación",       experiencia_anios: 7,  salario: 4100000, ciudad: "Madrid",     planta: false, especialidades: ["Python", "JavaScript", "Git"] },
  { _id: 110, nombre: "Mónica",    apellido: "Salazar",    edad: 35, area: "Analítica de Datos", experiencia_anios: 7,  salario: 4300000, ciudad: "Mosquera",   planta: false, especialidades: ["Python", "Pandas", "Power BI", "Excel"] },
  { _id: 111, nombre: "Héctor",    apellido: "Bustos",     edad: 48, area: "Bases de Datos",     experiencia_anios: 18, salario: 5100000, ciudad: "Bogotá",     planta: true,  especialidades: ["Oracle", "PostgreSQL", "SQL Server"] },
  { _id: 112, nombre: "Claudia",   apellido: "Ríos",       edad: 33, area: "Diseño Gráfico",     experiencia_anios: 5,  salario: 3400000, ciudad: "Funza",      planta: false, especialidades: ["Figma", "Illustrator", "Photoshop"] },
  { _id: 113, nombre: "Jorge",     apellido: "López",      edad: 39, area: "Desarrollo Web",     experiencia_anios: 11, salario: 4200000, ciudad: "Funza",      planta: false, especialidades: ["HTML", "CSS", "Node.js", "MongoDB"] },
  { _id: 114, nombre: "Adriana",   apellido: "Fajardo",    edad: 29, area: "Inglés",             experiencia_anios: 4,  salario: 3200000, ciudad: "Facatativá", planta: false, especialidades: ["Gramática", "Vocabulario IT"] },
  { _id: 115, nombre: "Gustavo",   apellido: "Segrera",    edad: 44, area: "Ingeniería Software",experiencia_anios: 16, salario: 4950000, ciudad: "Bogotá",     planta: true,  especialidades: ["UML", "Scrum", "Arquitectura"] },
  { _id: 116, nombre: "Paola",     apellido: "Patiño",     edad: 37, area: "Matemáticas",        experiencia_anios: 9,  salario: 3800000, ciudad: "Madrid",     planta: false, especialidades: ["Estadística", "Álgebra", "Lógica"] },
  { _id: 117, nombre: "Camilo",    apellido: "Cardona",    edad: 43, area: "Bases de Datos",     experiencia_anios: 14, salario: 4750000, ciudad: "Mosquera",   planta: true,  especialidades: ["MySQL", "MongoDB", "Redis"] },
  { _id: 118, nombre: "Sandra",    apellido: "Mora",       edad: 32, area: "Emprendimiento",     experiencia_anios: 6,  salario: 3550000, ciudad: "Funza",      planta: false, especialidades: ["Canvas", "Finanzas", "Marketing"] },
  { _id: 119, nombre: "Carlos",    apellido: "Ruiz",       edad: 47, area: "Redes y Cloud",      experiencia_anios: 17, salario: 5000000, ciudad: "Bogotá",     planta: true,  especialidades: ["Ciberseguridad", "Linux", "AWS"] },
  { _id: 120, nombre: "Paola",     apellido: "Jiménez",    edad: 30, area: "Desarrollo Web",     experiencia_anios: 5,  salario: 3900000, ciudad: "Mosquera",   planta: false, especialidades: ["Node.js", "Express", "MongoDB", "Vue"] },
  { _id: 121, nombre: "Fernando",  apellido: "Zambrano",   edad: 52, area: "Electrónica",        experiencia_anios: 22, salario: 5300000, ciudad: "Facatativá", planta: true,  especialidades: ["Arduino", "IoT", "Sensores"] },
  { _id: 122, nombre: "Mónica",    apellido: "Beltrán",    edad: 34, area: "Analítica de Datos", experiencia_anios: 8,  salario: 4250000, ciudad: "Madrid",     planta: true,  especialidades: ["SQL", "Tableau", "R", "Python"] },
  { _id: 123, nombre: "Óscar",     apellido: "Villamil",   edad: 39, area: "Programación",       experiencia_anios: 11, salario: 4550000, ciudad: "Funza",      planta: true,  especialidades: ["C#", ".NET", "SQL Server"] },
  { _id: 124, nombre: "Martha",    apellido: "Gómez",      edad: 46, area: "Comunicación",       experiencia_anios: 15, salario: 4100000, ciudad: "Mosquera",   planta: true,  especialidades: ["Pedagogía", "Expresión Oral"] },
  { _id: 125, nombre: "Camilo",    apellido: "Cepeda",     edad: 35, area: "Desarrollo Móvil",   experiencia_anios: 7,  salario: 4400000, ciudad: "Bogotá",     planta: false, especialidades: ["Flutter", "Kotlin", "Firebase"] },
  { _id: 126, nombre: "Lorena",    apellido: "Paz",        edad: 31, area: "Pruebas Software",   experiencia_anios: 6,  salario: 4000000, ciudad: "Mosquera",   planta: false, especialidades: ["Selenium", "Postman", "QA"] },
  { _id: 127, nombre: "Jorge",     apellido: "Medina",     edad: 49, area: "Matemáticas",        experiencia_anios: 19, salario: 4850000, ciudad: "Facatativá", planta: true,  especialidades: ["Cálculo", "Física", "Lógica"] },
  { _id: 128, nombre: "Ximena",    apellido: "Acosta",     edad: 28, area: "Inglés",             experiencia_anios: 3,  salario: 3100000, ciudad: "Madrid",     planta: false, especialidades: ["Inglés Básico", "Listening"] },
  { _id: 129, nombre: "Germán",    apellido: "Duarte",     edad: 41, area: "Bases de Datos",     experiencia_anios: 12, salario: 4700000, ciudad: "Funza",      planta: true,  especialidades: ["MongoDB", "PostgreSQL", "Modelado"] },
  { _id: 130, nombre: "Beatriz",   apellido: "López",      edad: 36, area: "Emprendimiento",     experiencia_anios: 9,  salario: 3850000, ciudad: "Mosquera",   planta: true,  especialidades: ["Contabilidad", "Excel", "Costos"] }
])

// =====================
// COLECCIÓN 3: cursos
//======================
db.cursos.insertMany([
  { _id: 201, nombre_curso: "MongoDB con Compass y Atlas",        categoria: "Bases de Datos",     jornada: "Mañana",        duracion_horas: 48, cupos: 30, activo: true,  dias_clase: ["Lunes", "Miércoles", "Viernes"] },
  { _id: 202, nombre_curso: "Construcción BD con MySQL",          categoria: "Bases de Datos",     jornada: "Tarde",         duracion_horas: 48, cupos: 28, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 203, nombre_curso: "Fundamentos de Python",              categoria: "Programación",       jornada: "Mañana",        duracion_horas: 60, cupos: 35, activo: true,  dias_clase: ["Lunes", "Miércoles", "Viernes"] },
  { _id: 204, nombre_curso: "Lógica y Tablas de Verdad",          categoria: "Matemáticas",        jornada: "Mañana",        duracion_horas: 40, cupos: 25, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 205, nombre_curso: "HTML5 y CSS3 desde Cero",            categoria: "Desarrollo Web",     jornada: "Tarde",         duracion_horas: 50, cupos: 30, activo: true,  dias_clase: ["Lunes", "Miércoles"] },
  { _id: 206, nombre_curso: "JavaScript Moderno ES6",             categoria: "Desarrollo Web",     jornada: "Noche",         duracion_horas: 60, cupos: 22, activo: true,  dias_clase: ["Lunes", "Martes", "Miércoles", "Jueves"] },
  { _id: 207, nombre_curso: "Excel Intermedio y Tablas Dinámicas",categoria: "Ofimática",          jornada: "Fin de Semana", duracion_horas: 40, cupos: 35, activo: true,  dias_clase: ["Sábado"] },
  { _id: 208, nombre_curso: "Analítica de Datos con Pandas",      categoria: "Analítica de Datos", jornada: "Noche",         duracion_horas: 54, cupos: 20, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 209, nombre_curso: "Inglés Técnico",                     categoria: "Idiomas",            jornada: "Mañana",        duracion_horas: 40, cupos: 30, activo: true,  dias_clase: ["Miércoles", "Viernes"] },
  { _id: 210, nombre_curso: "Git y Despliegue en GitHub Pages",   categoria: "Programación",       jornada: "Tarde",         duracion_horas: 24, cupos: 32, activo: true,  dias_clase: ["Viernes"] },
  { _id: 211, nombre_curso: "MongoDB con Compass y Atlas",        categoria: "Bases de Datos",     jornada: "Tarde",         duracion_horas: 48, cupos: 25, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 212, nombre_curso: "API REST con Node.js y Express",     categoria: "Desarrollo Web",     jornada: "Mañana",        duracion_horas: 60, cupos: 25, activo: true,  dias_clase: ["Lunes", "Miércoles", "Viernes"] },
  { _id: 213, nombre_curso: "Fundamentos de Python",              categoria: "Programación",       jornada: "Tarde",         duracion_horas: 60, cupos: 28, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 214, nombre_curso: "Administración de Servidores Linux", categoria: "Redes y Cloud",      jornada: "Noche",         duracion_horas: 48, cupos: 20, activo: true,  dias_clase: ["Lunes", "Miércoles"] },
  { _id: 215, nombre_curso: "Visualización con Power BI",         categoria: "Analítica de Datos", jornada: "Fin de Semana", duracion_horas: 48, cupos: 30, activo: true,  dias_clase: ["Sábado", "Domingo"] },
  { _id: 216, nombre_curso: "HTML5 y CSS3 desde Cero",            categoria: "Desarrollo Web",     jornada: "Mañana",        duracion_horas: 50, cupos: 32, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 217, nombre_curso: "Seguridad y Salud en el Trabajo",    categoria: "Ambiental y SST",    jornada: "Tarde",         duracion_horas: 50, cupos: 35, activo: true,  dias_clase: ["Miércoles", "Viernes"] },
  { _id: 218, nombre_curso: "Contenedores con Docker",            categoria: "Redes y Cloud",      jornada: "Noche",         duracion_horas: 40, cupos: 15, activo: false, dias_clase: ["Martes", "Jueves"] },
  { _id: 219, nombre_curso: "MongoDB con Compass y Atlas",        categoria: "Bases de Datos",     jornada: "Noche",         duracion_horas: 48, cupos: 20, activo: false, dias_clase: ["Lunes", "Miércoles", "Viernes"] },
  { _id: 220, nombre_curso: "Fundamentos de Python",              categoria: "Programación",       jornada: "Noche",         duracion_horas: 60, cupos: 22, activo: true,  dias_clase: ["Lunes", "Miércoles"] },
  { _id: 221, nombre_curso: "Construcción BD con MySQL",          categoria: "Bases de Datos",     jornada: "Mañana",        duracion_horas: 48, cupos: 30, activo: true,  dias_clase: ["Lunes", "Miércoles"] },
  { _id: 222, nombre_curso: "Automatización de Pruebas con QA",   categoria: "Pruebas Software",   jornada: "Noche",         duracion_horas: 45, cupos: 20, activo: true,  dias_clase: ["Lunes", "Miércoles", "Viernes"] },
  { _id: 223, nombre_curso: "Internet de las Cosas con Arduino",  categoria: "Electrónica",        jornada: "Fin de Semana", duracion_horas: 50, cupos: 18, activo: true,  dias_clase: ["Sábado"] },
  { _id: 224, nombre_curso: "Inglés Técnico",                     categoria: "Idiomas",            jornada: "Noche",         duracion_horas: 40, cupos: 25, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 225, nombre_curso: "Desarrollo Móvil con Flutter",       categoria: "Desarrollo Móvil",   jornada: "Mañana",        duracion_horas: 64, cupos: 22, activo: true,  dias_clase: ["Lunes", "Miércoles", "Viernes"] },
  { _id: 226, nombre_curso: "Ciberseguridad y Hacking Ético",     categoria: "Redes y Cloud",      jornada: "Noche",         duracion_horas: 56, cupos: 25, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 227, nombre_curso: "HTML5 y CSS3 desde Cero",            categoria: "Desarrollo Web",     jornada: "Fin de Semana", duracion_horas: 50, cupos: 20, activo: false, dias_clase: ["Sábado"] },
  { _id: 228, nombre_curso: "Microservicios con FastAPI",         categoria: "Programación",       jornada: "Noche",         duracion_horas: 50, cupos: 20, activo: true,  dias_clase: ["Lunes", "Miércoles"] },
  { _id: 229, nombre_curso: "Consultas Avanzadas y Triggers SQL", categoria: "Bases de Datos",     jornada: "Tarde",         duracion_horas: 44, cupos: 27, activo: true,  dias_clase: ["Martes", "Jueves"] },
  { _id: 230, nombre_curso: "Aplicaciones Full-Stack con React",  categoria: "Desarrollo Web",     jornada: "Mañana",        duracion_horas: 68, cupos: 25, activo: true,  dias_clase: ["Lunes", "Miércoles", "Viernes"] }
])
