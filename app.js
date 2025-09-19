document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalDesc = document.getElementById('modal-desc');
    const modalPrice = document.getElementById('modal-price');
    const closeBtn = document.querySelector('.close-btn');
    const reserveBtn = document.getElementById('reserve-btn');

    // Lógica para mostrar y manejar el modal de reserva
    const reserveModal = document.getElementById('reserve-modal');
    const reserveForm = document.getElementById('reserve-form');
    const reservePrice = document.getElementById('reserve-price');
    const closeReserveModal = document.getElementById('close-reserve-modal');

    function showReserveModal(price) {
        reservePrice.textContent = price;
        reserveModal.style.display = 'flex';
    }

    closeReserveModal.onclick = function() {
        reserveModal.style.display = 'none';
    };
    reserveModal.onclick = function(e) {
        if (e.target === reserveModal) reserveModal.style.display = 'none';
    };
    reserveForm.onsubmit = function(ev) {
        ev.preventDefault();
        alert('¡Reserva enviada!');
        reserveModal.style.display = 'none';
    };

    // Descripciones extendidas para el modal
    const modalDescriptions = [
        "Celebra tu boda con nosotros y haz de ese día un recuerdo inolvidable. Tu boda es una de las celebraciones más importantes de tu vida, y con nosotros, cada detalle está pensado para ser perfecto. Desde la ceremonia hasta el banquete, nos encargamos de crear una atmósfera mágica y elegante que refleje tu historia de amor. Queremos que te relajes y disfrutes del gran día, sabiendo que cada momento será un recuerdo inolvidable, lleno de amor y alegría.",
        "Un aniversario especial merece una celebración única y personalizada. Cada aniversario es una nueva oportunidad para celebrar el amor. Te ayudamos a organizar una fiesta única y personalizada, ya sea una cena íntima y romántica o una gran celebración con todos tus seres queridos. Hacemos que cada detalle hable de su historia juntos, creando un ambiente perfecto para honrar su compromiso.",
        "Organizamos el babyshower perfecto para dar la bienvenida a tu bebé. Da la bienvenida a tu futuro bebé con un baby shower lleno de ternura y alegría. Nos encargamos de todos los detalles, desde la decoración temática y los juegos divertidos hasta un menú delicioso, para que tú y tus invitados disfruten de una tarde especial. Creamos un ambiente mágico para celebrar la llegada del nuevo miembro de la familia.",
        "Despedidas de soltero llenas de diversión y momentos memorables. ¡La última noche de soltería merece una fiesta épica! Te ayudamos a planificar una despedida llena de aventura, risas y momentos inolvidables. Ya sea una noche de fiesta, una escapada relajante o una experiencia temática, nos aseguramos de que sea una celebración a la medida de los novios, perfecta para compartir con sus amigos más cercanos.",
        "Bautizos con detalles especiales para compartir en familia. Celebra este momento tan especial en la vida de tu hijo o hija con un bautizo lleno de paz y amor. Te ayudamos a crear un ambiente cálido y acogedor para que compartas esta ceremonia significativa con tu familia y amigos. Nos encargamos de los detalles para que puedas concentrarte en la belleza del momento.",
        "Primera comunión con un ambiente cálido y elegante. La primera comunión es un paso importante en la vida de tu hijo o hija. Diseñamos una celebración elegante y serena que honra esta tradición, con un ambiente cálido y detalles especiales. Nos encargamos de que sea una celebración memorable, tanto para el niño como para toda la familia.",
        "Conferencias profesionales con todos los servicios incluidos. Impulsa el éxito de tu empresa con conferencias profesionales y productivas. Ofrecemos un espacio completamente equipado y todos los servicios necesarios, desde tecnología audiovisual hasta servicio de catering, para que tu evento transcurra sin contratiempos. Nos encargamos de la logística para que puedas concentrarte en el contenido y los objetivos de la reunión.",
        "Confirmaciones religiosas en un entorno acogedor. Celebra la confirmación en un ambiente acogedor y lleno de fe. Nos encargamos de todos los detalles para que la ceremonia y la celebración posterior sean un reflejo de este importante paso espiritual.",
        "Cumpleaños llenos de alegría y sorpresas para todas las edades. No importa la edad, cada cumpleaños es una razón para celebrar. Te ayudamos a organizar una fiesta llena de alegría, sorpresas y momentos especiales. Ya sea una fiesta temática para los más pequeños o una elegante cena para adultos, nos adaptamos a tus gustos para crear un evento inolvidable.",
        "Eventos empresariales que impulsan el trabajo en equipo y la motivación. Fortalece lazos, impulsa la motivación y celebra logros con un evento empresarial diseñado para el éxito. Organizamos reuniones, team buildings y fiestas de fin de año que fomentan el trabajo en equipo y la camaradería. Nos encargamos de cada detalle para que tu equipo disfrute y se sienta valorado.",
        "Fiestas de bienvenida para recibir a tus seres queridos como se merecen. Recibir a un ser querido que regresa a casa merece una celebración especial. Te ayudamos a planear una fiesta sorpresa o una reunión emotiva, llena de alegría y afecto, para que ese reencuentro sea un recuerdo inolvidable.",
        "Fiestas de grados para celebrar logros académicos importantes. Los logros académicos merecen ser celebrados a lo grande. Organizamos una fiesta de grado llena de emoción y orgullo para que los recién graduados y sus familias festejen este hito importante. Nos encargamos de todos los detalles para que puedan celebrar su éxito.",
        "Jubilaciones para homenajear una vida de trabajo y dedicación. Homenajea una vida de trabajo y dedicación con una fiesta de jubilación que celebra el inicio de una nueva etapa. Te ayudamos a planificar un evento emotivo y divertido para agradecer a esa persona por sus años de esfuerzo y celebrar sus futuros planes.",
        "Renovación de votos matrimoniales para reafirmar el amor eterno. Reafirma tu amor y compromiso con una ceremonia de renovación de votos. Te ayudamos a diseñar una celebración tan especial como el día de su boda, para que revivan esos sentimientos y celebren su historia de amor con sus seres queridos.",
        "Fiestas de XV's con todo el glamour y la diversión que sueñas. Haz que tu fiesta de XV años sea un sueño hecho realidad. Nos encargamos de cada detalle, desde el salón y la decoración hasta la música y la coreografía, para que tengas una noche mágica, llena de glamour, diversión y recuerdos que atesorarás por siempre.",
        "Revelación de género con creatividad y emoción para todos. La revelación de género es un momento de gran emoción. Te ayudamos a crear un evento creativo y lleno de suspenso para que tú, tu pareja y tus seres queridos descubran de una manera inolvidable si es niño o niña. Nos encargamos de los detalles para que la sorpresa sea aún más especial."
    ];

    document.querySelectorAll('.details-btn').forEach((btn, idx) => {
        btn.addEventListener('click', function() {
            const card = cards[idx];
            const img = card.querySelector('img');
            const price = card.querySelector('.card-price').textContent;

            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modalDesc.textContent = modalDescriptions[idx] || "";
            modalPrice.textContent = price;
            modal.style.display = 'flex';
        });
    });
   // Botones de reservar evento
    document.querySelectorAll('#reserve-btn').forEach((btn, idx) => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = cards[idx];
            const price = card.querySelector('.card-price').textContent;
            // Ocultar modal de detalles si está abierto
            if (modal) modal.style.display = 'none';
            showReserveModal(price);
        });
    });

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// LOGIN y REGISTRO
document.addEventListener('DOMContentLoaded', () => {
  const loginLink = document.querySelector('.login-2 a:nth-child(1)');
  const registerLink = document.querySelector('.login-2 a:nth-child(2)');

  const loginModal = document.getElementById('loginModal');
  const registerModal = document.getElementById('registerModal');

  const loginClose = document.querySelector('.login-close');
  const registerClose = document.querySelector('.register-close');

  loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'flex';
  });

  registerLink.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.style.display = 'flex';
  });

  loginClose.addEventListener('click', () => loginModal.style.display = 'none');
  registerClose.addEventListener('click', () => registerModal.style.display = 'none');

  window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.style.display = 'none';
    if (e.target === registerModal) registerModal.style.display = 'none';
  });
});

