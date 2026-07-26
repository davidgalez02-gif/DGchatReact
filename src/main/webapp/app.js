// Importa la función createRoot de ReactDOM para renderizar la aplicación
const root = ReactDOM.createRoot(document.getElementById("root"));

// =======================================================
// COMPONENTE PRINCIPAL DE DGCHAT
// Construye toda la interfaz principal de la aplicación.
// =======================================================
function App() {

    // Arreglo que almacena las conversaciones mostradas en la pantalla principal
    const conversaciones = [

        {
            foto:"assets/avatars/david.png",
            nombre:"David García",
            mensaje:"¿Nos vemos mañana?",
            hora:"10:30 AM"
        },

        {
            foto:"assets/avatars/maria.png",
            nombre:"María Fernanda",
            mensaje:"Perfecto, gracias 💜",
            hora:"09:15 AM"
        },
		
        {
            foto:"assets/avatars/abraham.png",
            nombre:"Abraham Ruiz",
            mensaje:"Nos vemos en el trabajo",
            hora:"08:45 AM"
        },

        {
            foto:"assets/avatars/grupo.png",
            nombre:"Equipo DGchat",
            mensaje:"Reunión a las 3 PM",
            hora:"Ayer"
        }

    ];

	// Retorna toda la interfaz gráfica del módulo principal de DGchat
    return (

        <div className="contenedor">

		{/* Encabezado principal con el logotipo y accesos rápidos */}
			<header className="encabezado">
			{/* Barra superior de la aplicación */}
			    <div className="barraSuperior">
				{/* Área que contiene el logotipo y el nombre de la aplicación */}
			        <div className="logoArea">
					{/* Logotipo oficial de DGchat */}
			            <img
			                src="assets/logo.png"
			                alt="DGchat"
			            />

			            <div>
						{/* Nombre de la aplicación */}
			                <h1>DGchat</h1>
							{/* Eslogan institucional */}
			                <p>Conectando idiomas</p>

			            </div>

			        </div>

			        <div className="iconosSuperior">

			            📷 &nbsp;&nbsp; ⋮

			        </div>

			    </div>

			</header>

			{/* Barra de búsqueda donde el usuario puede realizar consultas a DGchat AI */}
			<div className="busqueda">

			    <div className="busquedaBox">

			        {/* Icono de búsqueda */}
			        <span className="lupa">🔍</span>

			        {/* Campo para escribir */}
			        <input
			            type="text"
			            placeholder="Pregunta a DGchat AI..."
			        />

			    </div>

			</div>

			{/* Menú principal de navegación */}
			<nav className="menu">

			    <span className="activo">Chats</span>

			    <span>Grupos</span>

			    <span>Favoritos</span>

			    <span>Ajustes</span>

			</nav> 

            {/* Lista de conversaciones */}
            <div className="listaChats">

					{/* Recorre el arreglo de conversaciones para crear cada chat dinámicamente */}
					
                    {
					conversaciones.map((chat, indice) => (
						
                        <div className="chat" key={indice}>
						
						{/* Contenedor de la fotografía y la información del contacto */}
						
						<div className="infoChat">
						{/* Fotografía del contacto */}
						    <img
						        src={chat.foto}
						        className="avatar"
						        alt={chat.nombre}
						    />
							{/* Información textual de la conversación */}
						    <div className="textoChat">
							{/* Nombre del contacto */}
						        <h3>{chat.nombre}</h3>
								{/* Último mensaje recibido */}
						        <p>{chat.mensaje}</p>

						    </div>

						</div>

						{/* Contenedor que muestra el estado del mensaje y la hora */}
						<div className="estadoMensaje">

						    {/* Indicador de mensaje leído de DGchat */}
						    <span className="visto">Ⓓ</span>

						    {/* Hora del último mensaje */}
						    <span className="hora">{chat.hora}</span>

						</div>

                        </div>

                    ))

                }

            </div>
			{/* =======================================================
			    Barra de navegación inferior
			======================================================= */}

			<nav className="barraInferior">

			{/* Acceso rápido a la sección de contactos */}
			    <div className="botonInferior">
			        <span>👥</span>
			        <p>Contactos</p>
			    </div>

				{/* Acceso rápido al historial de llamadas */}
			    <div className="botonInferior">
			        <span>📞</span>
			        <p>Llamadas</p>
			    </div>

				{/* Botón principal para crear una nueva acción */}
			    <div className="botonCentro">
			        +
			    </div>

				{/* Acceso a la sección de estados */}
			    <div className="botonInferior">
			        <span>🌐</span>
			        <p>Estados</p>
			    </div>

				{/* Acceso al perfil del usuario */}
			    <div className="botonInferior">
			        <span>👤</span>
			        <p>Perfil</p>
			    </div>

			</nav>
        </div>

    );

}

// Renderiza el componente App
root.render(<App />);