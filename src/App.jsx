
import { useState } from 'react'
import './App.css'

const materiasAprobadas = [
  ['00900', 'Álgebra', 'Examen', '8 (Ocho)'],
  ['00901', 'Análisis Matemático I', 'Examen final', '7 (Siete)'],
  ['02075', 'Arquitectura de Computadoras I', 'Promoción', '8 (Ocho)'],
  ['02001', 'Inglés I', 'Examen', '9 (Nueve)'],
  ['02076', 'Programación I', 'Promoción', '7 (Siete)'],
  ['02004', 'Inglés II', 'Examen', '7 (Siete)'],
  ['00905', 'Matemática Discreta', 'Promoción', '7 (Siete)'],
  ['02077', 'Programación II', 'Examen', '8 (Ocho)'],
  ['00912', 'Sistemas Operativos', 'Promoción', '8 (Ocho)'],
  ['00906', 'Algoritmos y Estructuras de Datos I', 'Examen', '7 (Siete)'],
  ['00903', 'Geometría Analítica', 'Promoción', '8 (Ocho)'],
  ['00908', 'Lógica', 'Promoción', '7 (Siete)'],
  ['00911', 'Algoritmos y Estructuras de Datos II', 'Promoción', '7 (Siete)'],
  ['00916', 'Ingeniería de Software I', 'Promoción', '8 (Ocho)'],
]

const cursadasAprobadas = materiasAprobadas.filter(
  ([codigo]) => codigo !== '02001' && codigo !== '02004'
)

const historiaCompleta = [
  ['00900', 'Álgebra', 'Regularidad', ''],
  ['00900', 'Álgebra', 'Examen', '8 (Ocho) - Aprobado'],

  ['00901', 'Análisis Matemático I', 'Regularidad', ''],
  ['00901', 'Análisis Matemático I', 'Examen final', '7 (Siete) - Aprobado'],

  ['02075', 'Arquitectura de Computadoras I', 'Promocionado', ''],
  ['02075', 'Arquitectura de Computadoras I', 'Promoción', '8 (Ocho) - Aprobado'],

  ['02001', 'Inglés I', 'Libre', ''],
  ['02001', 'Inglés I', 'Examen', '9 (Nueve) - Aprobado'],

  ['02076', 'Programación I', 'Promocionado', ''],
  ['02076', 'Programación I', 'Promoción', '7 (Siete) - Aprobado'],

  ['02004', 'Inglés II', 'Libre', ''],
  ['02004', 'Inglés II', 'Examen', '7 (Siete) - Aprobado'],

  ['00905', 'Matemática Discreta', 'Promocionado', ''],
  ['00905', 'Matemática Discreta', 'Promoción', '7 (Siete) - Aprobado'],

  ['02077', 'Programación II', 'Regularidad', ''],
  ['02077', 'Programación II', 'Examen', '8 (Ocho) - Aprobado'],

  ['00912', 'Sistemas Operativos', 'Promocionado', ''],
  ['00912', 'Sistemas Operativos', 'Promoción', '8 (Ocho) - Aprobado'],

  ['00906', 'Algoritmos y Estructuras de Datos I', 'Regularidad', ''],
  ['00906', 'Algoritmos y Estructuras de Datos I', 'Examen', '7 (Siete) - Aprobado'],

  ['00903', 'Geometría Analítica', 'Promocionado', ''],
  ['00903', 'Geometría Analítica', 'Promoción', '8 (Ocho) - Aprobado'],

  ['02016', 'Inglés III', 'Regularidad abandono', ''],
  ['02016', 'Inglés III', 'Abandono', ''],

  ['00908', 'Lógica', 'Promocionado', ''],
  ['00908', 'Lógica', 'Promoción', '7 (Siete) - Aprobado'],

  ['00911', 'Algoritmos y Estructuras de Datos II', 'Promocionado', ''],
  ['00911', 'Algoritmos y Estructuras de Datos II', 'Promoción', '7 (Siete) - Aprobado'],

  ['00916', 'Ingeniería de Software I', 'Promocionado', ''],
  ['00916', 'Ingeniería de Software I', 'Promoción', '8 (Ocho) - Aprobado'],

  ['02078', 'Matemática para Computación', 'Regularidad', ''],
  ['02078', 'Matemática para Computación', 'Examen final', '5 (Cinco) - Reprobado'],

  ['00917', 'Redes de Computadoras', 'Regularidad', ''],
]

const categorias = [
  'Materias en curso',
  'Materias aprobadas',
  'Cursadas aprobadas',
  'Historia completa',
]

const diasSemana = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']

function CalendarioAgenda({ titulo }) {
  const celdas = Array.from({ length: 35 }, (_, index) => index + 1)

  return (
    <div className="agenda-bloque">
      <h4>{titulo}</h4>
      <div className="agenda-tabla">
        <div className="agenda-dias">
          {diasSemana.map((dia) => (
            <span key={dia}>{dia}</span>
          ))}
        </div>
        <div className="agenda-celdas">
          {celdas.map((dia) => (
            <span key={dia} className="agenda-celda" />
          ))}
        </div>
      </div>
    </div>
  )
}

function App() {
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [logueado, setLogueado] = useState(false)
  const [error, setError] = useState('')
  const [periodo, setPeriodo] = useState('Cuatrimestre')
  const [seccion, setSeccion] = useState('Inicio')
  const [menuAbierto, setMenuAbierto] = useState('')
  const [categoriaHistoria, setCategoriaHistoria] = useState('Materias en curso')

  const ingresar = (e) => {
    e.preventDefault()

    if (
      usuario.trim() === 'bruno.mancini' &&
      contrasena === 'unc124578'
    ) {
      setLogueado(true)
      setError('')
    } else {
      setError('Usuario o contraseña incorrectos.')
    }
  }

  const abrirSeccion = (nombre) => {
    setSeccion(nombre)
    setMenuAbierto('')

    if (nombre === 'Historia académica') {
      setCategoriaHistoria('Materias en curso')
    }
  }

  const obtenerRegistros = () => {
    if (categoriaHistoria === 'Materias aprobadas') return materiasAprobadas
    if (categoriaHistoria === 'Cursadas aprobadas') return cursadasAprobadas
    if (categoriaHistoria === 'Historia completa') return historiaCompleta
    return []
  }

  const renderHistoria = () => {
    if (categoriaHistoria === 'Materias en curso') {
      return (
        <p className="sin-resultados">
          No hay información para los filtros definidos
        </p>
      )
    }

    const registros = obtenerRegistros()
    const grupos = new Map()

    registros.forEach(([codigo, materia, condicion, nota]) => {
      if (!grupos.has(codigo)) {
        grupos.set(codigo, {
          codigo,
          materia,
          registros: [],
        })
      }

      grupos.get(codigo).registros.push({ condicion, nota })
    })

    return (
      <div className="historia-registros">
        {Array.from(grupos.values()).map((grupo) => (
          <article className="materia-grupo" key={grupo.codigo}>
            <div className="materia-titulo">
              {grupo.materia} ({grupo.codigo})
            </div>

            <div className="materia-actividades">
              {grupo.registros.map((registro, index) => (
                <div
                  className="actividad-registro"
                  key={`${grupo.codigo}-${index}`}
                >
                  <strong>{registro.condicion}</strong>
                  {registro.nota ? ` - ${registro.nota}` : ''}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    )
  }

  if (!logueado) {
    return (
      <div className="portal">
        <header className="header">
          <img src="/logo-uncuyo.webp.png" alt="Logo de referencia" />
        </header>

        <nav className="barra-superior">
          <a className="activo">Acceso</a>
          <a>Fechas de Examen</a>
          <a>Horarios de Cursadas</a>
          <a>Validador de Certificados</a>
          <a>Ayuda</a>
        </nav>

        <main className="login-layout">
          <section className="login-box">
            <h2>Ingresá tus datos</h2>
            <form onSubmit={ingresar}>
              <label htmlFor="usuario">Usuario</label>
              <input
                id="usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
              />

              <label htmlFor="contrasena">Contraseña</label>
              <input
                id="contrasena"
                type="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />

              <button type="submit">Ingresar</button>
              {error && <p className="error">{error}</p>}
            </form>
            <a className="recuperar">
              ¿Olvidaste tu contraseña o sos un usuario nuevo?
            </a>
          </section>

          <section className="descripcion">
            <h2>SIU Guaraní</h2>
            <p>Algunas de las cosas que podés hacer con este sistema son:</p>
            <ul>
              <li>Inscribirte a materias y exámenes.</li>
              <li>Consultar el plan de tu propuesta.</li>
              <li>Consultar tu historia académica.</li>
              <li>Recibir alertas sobre períodos de inscripción.</li>
            </ul>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="panel">
      <header className="panel-header">
        <img src="/logo-uncuyo.webp.png" alt="Logo de referencia" />

        <div className="panel-usuario">
          <span>✉ 0</span>
          <button
            onClick={() =>
              setMenuAbierto(menuAbierto === 'usuario' ? '' : 'usuario')
            }
          >
            Bruno Mancini ▾
          </button>

          {menuAbierto === 'usuario' && (
            <div className="dropdown">
              <button onClick={() => setLogueado(false)}>Cerrar sesión</button>
            </div>
          )}
        </div>

        <div className="propuesta">
          Propuesta: <strong>Licenciatura en Ciencias de la Computación</strong>
        </div>
      </header>

      <nav className="menu-academico">
        <button onClick={() => abrirSeccion('Inscripción a Materias')}>
          Inscripción a Materias
        </button>

        <button onClick={() => abrirSeccion('Inscripción a Exámenes')}>
          Inscripción a Exámenes
        </button>

        <div className="menu-con-dropdown">
          <button
            onClick={() =>
              setMenuAbierto(menuAbierto === 'reportes' ? '' : 'reportes')
            }
          >
            Informes ▾
          </button>

          {menuAbierto === 'reportes' && (
            <div className="dropdown">
              {['Agenda', 'Historia académica'].map((item) => (
                <button key={item} onClick={() => abrirSeccion(item)}>
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="menu-con-dropdown">
          <button
            onClick={() =>
              setMenuAbierto(menuAbierto === 'encuestas' ? '' : 'encuestas')
            }
          >
            Encuestas ▾
          </button>

          {menuAbierto === 'encuestas' && (
            <div className="dropdown">
              <span>No hay encuestas pendientes</span>
            </div>
          )}
        </div>

        <span className="perfil">Perfil: Alumno ▾</span>
      </nav>

      {seccion === 'Historia académica' ? (
        <main className="dashboard dashboard-historia">
          <section className="historia-contenido">
            <div className="historia-encabezado">
              <h2>Historia académica</h2>
              <div className="historia-exportar">
                <button
                  onClick={() => window.print()}
                  title="Imprimir o guardar como PDF"
                >
                  PDF
                </button>
              </div>
            </div>

            <div className="historia-categorias">
              {categorias.map((categoria) => (
                <button
                  key={categoria}
                  className={
                    categoriaHistoria === categoria ? 'categoria-activa' : ''
                  }
                  onClick={() => setCategoriaHistoria(categoria)}
                >
                  {categoria}
                </button>
              ))}
            </div>

            <h3 className="historia-subtitulo">{categoriaHistoria}</h3>
            {renderHistoria()}
          </section>
        </main>
      ) : seccion === 'Agenda' ? (
        <main className="agenda-pagina">
          <section className="agenda-panel">
            <h3>Inscripciones</h3>

            <div className="agenda-calendarios">
              <CalendarioAgenda titulo="Enero - Abril" />
              <CalendarioAgenda titulo="Septiembre - Diciembre" />
              <CalendarioAgenda titulo="Mayo - Agosto" />

              <div className="agenda-materias">
                <h4>Materias:</h4>
                <div className="agenda-materias-vacio" />
              </div>
            </div>

            <div className="agenda-flechas">
              <button type="button" aria-label="Anterior">←</button>
              <button type="button" aria-label="Siguiente">→</button>
            </div>

            <div className="agenda-examenes">
              <h3>Inscripción a exámenes</h3>
              <p>Los exámenes a los que te inscribas aparecerán aquí.</p>
            </div>
          </section>
        </main>
      ) : seccion === 'Inscripción a Materias' ||
        seccion === 'Inscripción a Exámenes' ? (
        <main className="dashboard">
          <section className="dashboard-principal">
            <h2>{seccion}</h2>
            <p className="sin-resultados">
              No hay actividades disponibles para inscribirse
            </p>
          </section>
        </main>
      ) : seccion === 'Inicio' ? (
        <main className="dashboard">
          <section className="dashboard-principal">
            <h2>Panel académico</h2>
            <p className="campus">
              Para ver la oferta del Campus Virtual Universitario Nacional,
              <a> hacé click acá</a>
            </p>

            <div className="bloque-inicio">
              <div>
                <h3>Períodos lectivos</h3>

                <div className="periodo-card">
                  <strong>Anual</strong>
                  <ul>
                    <li>Tipo: anual</li>
                    <li>
                      Fechas del período lectivo:
                      <ul>
                        <li>Inicio: 03/03/2026</li>
                        <li>Finalización: 25/12/2026</li>
                      </ul>
                    </li>
                    <li>
                      Período de inscripción #1:
                      <ul>
                        <li>Inicio: 03/03/2026</li>
                        <li>Finalización: 03/03/2026</li>
                      </ul>
                    </li>
                  </ul>
                  <button onClick={() => abrirSeccion('Agenda')}>▦ Agendalo!</button>
                </div>

                <div className="periodo-card">
                  <strong>Semestre Par</strong>
                  <ul>
                    <li>Tipo: semestre</li>
                    <li>
                      Fechas del período lectivo:
                      <ul>
                        <li>Inicio: 03/08/2026</li>
                        <li>Finalización: 14/11/2026</li>
                      </ul>
                    </li>
                    <li>
                      Período de inscripción #1:
                      <ul>
                        <li>Inicio: 03/08/2026</li>
                        <li>Finalización: 09/08/2026</li>
                      </ul>
                    </li>
                  </ul>
                  <button onClick={() => abrirSeccion('Agenda')}>▦ Agendalo!</button>
                </div>
              </div>

              <div className="encuestas-panel">
                <h3>Encuestas pendientes</h3>
                <div className="aviso-encuestas">
                  No hay encuestas pendientes para completar
                </div>
                <h3 className="turnos-titulo">Turnos de examen</h3>
                <strong>6° Mesas Comunes</strong>
                <ul>
                  <li>Fecha de inicio: 14/12/2026</li>
                  <li>Fecha de finalización: 18/12/2026</li>
                </ul>
              </div>
            </div>
          </section>

          <aside className="panel-lateral">
            <h3>Inscripciones</h3>
            <select value={periodo} onChange={(e) => setPeriodo(e.target.value)}>
              <option>Cuatrimestre</option>
              <option>Anual</option>
              <option>Semestre</option>
            </select>

            <h4>Enero - Abril</h4>
            <div className="calendario">
              {['lu', 'ma', 'mi', 'ju', 'vi', 'sá'].map((d) => (
                <span key={d}>{d}</span>
              ))}
              {Array.from({ length: 24 }, (_, i) => <span key={i}></span>)}
            </div>

            <h4>Mayo - Agosto</h4>
            <div className="calendario">
              {['lu', 'ma', 'mi', 'ju', 'vi', 'sá'].map((d) => (
                <span key={d}>{d}</span>
              ))}
              {Array.from({ length: 24 }, (_, i) => <span key={i}></span>)}
            </div>

            <h4>Materias:</h4>
            <div className="flechas">
              <button>←</button>
              <button>→</button>
            </div>

            <hr />
            <h3>Inscripción a exámenes</h3>
            <p>Los exámenes a los que te inscribas aparecerán aquí.</p>
          </aside>
        </main>
      ) : (
        <main className="dashboard">
          <section className="dashboard-principal">
            <h2>{seccion}</h2>
            <p>Contenido pendiente de incorporar.</p>
          </section>
        </main>
      )}
    </div>
  )
}

export default App
