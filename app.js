document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalDesc = document.getElementById('modal-desc');
    const modalPrice = document.getElementById('modal-price');
    const closeBtn = document.querySelector('.close-btn');
    const reserveBtn = document.getElementById('reserve-btn');

    // Descripciones extendidas para el modal
    const modalDescriptions = [
        "Celebra tu boda con nosotros y haz de ese día un recuerdo inolvidable.",
        "Un aniversario especial merece una celebración única y personalizada.",
        "Organizamos el babyshower perfecto para dar la bienvenida a tu bebé.",
        "Despedidas de soltero llenas de diversión y momentos memorables.",
        "Bautizos con detalles especiales para compartir en familia.",
        "Primera comunión con un ambiente cálido y elegante.",
        "Conferencias profesionales con todos los servicios incluidos.",
        "Confirmaciones religiosas en un entorno acogedor.",
        "Cumpleaños llenos de alegría y sorpresas para todas las edades.",
        "Eventos empresariales que impulsan el trabajo en equipo y la motivación.",
        "Fiestas de bienvenida para recibir a tus seres queridos como se merecen.",
        "Fiestas de grados para celebrar logros académicos importantes.",
        "Jubilaciones para homenajear una vida de trabajo y dedicación.",
        "Renovación de votos matrimoniales para reafirmar el amor eterno.",
        "Fiestas de XV's con todo el glamour y la diversión que sueñas.",
        "Revelación de género con creatividad y emoción para todos."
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