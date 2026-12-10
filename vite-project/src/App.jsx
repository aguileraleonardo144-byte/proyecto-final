import './App.css'

function App() {
  return (
    <>
      <header>
        <div className="logo">Belleza y estilo</div>
        <nav aria-label="Navegación principal">
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#nosotros">Nosotros</a></li>
            <li><a href="#mision-vision">Misión y Visión</a></li>
            <li><a href="#productos">Menú</a></li>
            <li><a href="#galeria">Galería</a></li>
            <li><a href="#testimonios">Testimonios</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-content">
            <h1>BIENVENIDOS AL SALÓN DE BELLEZA DE CARMEN</h1>
            <p>El rincón perfecto para disfrutar del mejor servicio y quedar bien con nuestros clientes.</p>
            <a href="#productos" className="btn">Ver Menú</a>
          </div>
        </section>

        <section id="nosotros" className="container">
          <h2>Sobre Nosotros</h2>
          <p>Somos un grupo local comprometido con ofrecer cortes de cabello y todo tipo de remasterización a su persona, seleccionados de la más alta calidad, por productores locales en un ambiente acogedor para estudiar, trabajar o convivir.</p>
        </section>

        <section id="mision-vision" className="container bg-light">
          <h2>Misión y Visión</h2>
          <div className="grid-2">
            <div className="card">
              <h3>Misión</h3>
              <p>Brindar experiencias únicas a nuestros clientes a través de un servicio de alta calidad, un trato cálido y un espacio seguro de encuentro.</p>
            </div>
            <div className="card">
              <h3>Visión</h3>
              <p>Ser reconocidos como el salón de belleza más preferido de la comunidad por nuestra autenticidad, sostenibilidad y originalidad.</p>
            </div>
          </div>
        </section>

        <section id="productos" className="container">
          <h2>Nuestros Productos y Servicios</h2>
          <p>Explora nuestros servicios con precios de temporada:</p>

          <div className="tabla-responsive">
            <table className="tabla-menu">
              <thead>
                <tr>
                  <th>Servicios</th>
                  <th>Descripción</th>
                  <th>Precio</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Corte de cabello varonil</td>
                  <td>Extracción pura y densa de cabello seleccionado.</td>
                  <td>$60 MXN</td>
                </tr>
                <tr>
                  <td>Corte de dama</td>
                  <td>Un corte de dama añade estética y equilibra las proporciones de un rostro.</td>
                  <td>$60 MXN</td>
                </tr>
                <tr>
                  <td>Decolorantes y tintes</td>
                  <td>Colorimetría exacta y al gusto del cliente, con productos de alta calidad y durabilidad.</td>
                  <td>$600 MXN - $1200 MXN</td>
                </tr>
                <tr>
                  <td>Uñas y pedicure</td>
                  <td>Servicio completo para el cuidado de las uñas y los pies.</td>
                  <td>$250 MXN - $500 MXN</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="multimedia-box">
            <h3>Especialidad de la casa</h3>
            <img
              src="https://coloranalysis.app/wp-content/uploads/2024/10/discover-your-perfect-hair-color-with-online-color-analysis-IO.webp"
              alt="Especialidad de cabello"
              width="400"
            />
          </div>

          <div className="multimedia-box">
            <h3>Nuestro proceso en video</h3>
            <p>Conoce cómo transformamos tu estilo:</p>
            <div className="video-wrapper">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Video del salón de belleza"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section id="aliados" className="container bg-light">
          <h2>Nuestros Aliados</h2>
          <p>Trabajamos de la mano con colaboradoras:</p>
          <ul className="lista-aliados">
            <li>María de Carmen Ríos Cadena (JEFA)</li>
            <li>Elena Mendoza (Mano derecha)</li>
            <li>Monzerrat Ayala (Uñas)</li>
          </ul>
        </section>

        <section id="galeria" className="container">
          <h2>Galería de Nuestras Instalaciones</h2>
          <div className="galeria-grid">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.CTPk-tPogakBFcPo3ugc4gHaHZ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Afuera del salón"
            />
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.PHinvxDywEpjdK0M1wVZkQHaFu?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Trabajadores"
            />
            <img
              src="https://th.bing.com/th/id/OIP.uA7Mf76CDWXHG1tIE5GJRwHaEs?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Salón de belleza"
            />
          </div>
        </section>

        <section id="testimonios" className="container bg-light">
          <h2>Lo que dicen nuestros clientes</h2>
          <div className="grid-2">
            <blockquote className="card">
              "El mejor salón de belleza de la ciudad. El servicio es excepcional y el ambiente es muy acogedor."
              <cite>— Sofia R.</cite>
            </blockquote>
            <blockquote className="card">
              "Los cortes y tratamientos son de alta calidad. ¡10/10 en atención!"
              <cite>— Carlos M.</cite>
            </blockquote>
          </div>
        </section>

        <section id="contacto" className="container">
          <h2>Formulario de Contacto</h2>
          <form action="#" method="POST" className="form-contacto">
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo:</label>
              <input type="text" id="nombre" name="nombre" required placeholder="Tu nombre" />
            </div>
            <div className="form-group">
              <label htmlFor="correo">Correo electrónico:</label>
              <input type="email" id="correo" name="correo" required placeholder="tu@email.com" />
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje o Sugerencia:</label>
              <textarea id="mensaje" name="mensaje" rows="4" required placeholder="Escribe tu mensaje aquí..." />
            </div>
            <button type="submit" className="btn">Enviar Mensaje</button>
          </form>
        </section>

        <section id="ubicacion" className="container bg-light">
          <h2>Encuéntranos y Visítanos</h2>
          <p>Síguenos en nuestras redes sociales:</p>

          <p className="redes-links">
            <a href="https://www.tiktok.com/@carmenrios159?_r=1&_t=ZS-9B9aKXFZMjU" target="_blank" rel="noopener noreferrer">TikTok</a>{' | '}
            <a href="https://www.instagram.com/saloncarmen2023?srtk=MWN3cDd6a21mdml6" target="_blank" rel="noopener noreferrer">Instagram</a>{' | '}
            <a href="https://wa.me/5517255461" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </p>

          <h3>Nuestra Ubicación</h3>
          <div className="mapa-responsive">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.6616013233827!2d-99.16912368459461!3d19.427024586887884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd15a1%3A0x28f73111245e43a9!2sEl%20%C3%81ngel%20de%20la%20Independencia!5e0!3m2!1ses!2smx!4v1620000000000!5m2!1ses!2smx"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Ubicación del salón"
            />
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-content">
          <p>&copy; 2026 Belleza y Estilo. Todos los derechos reservados.</p>
          <p><a href="#privacidad">Aviso de Privacidad: Los datos recolectados en el formulario de contacto se utilizarán exclusivamente para brindar atención y respuesta a sus consultas.</a></p>
        </div>
      </footer>
    </>
  )
}

export default App
