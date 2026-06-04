import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap';
import { Chart } from 'chart.js/auto';
import './styles.css';

const form = document.querySelector('#registrationForm');
const formMessage = document.querySelector('#formMessage');
const evaluateButton = document.querySelector('#btnEvaluar');

const chartElement = document.querySelector('#participationChart');

/* =========================
   GRÁFICA
========================= */

new Chart(chartElement, {
  type: 'bar',
  data: {
    labels: [
      'Agricultura',
      'Tecnología',
      'Emprendimiento'
    ],
    datasets: [
      {
        label: 'Participantes estimados',
        data: [28, 34, 22],
        borderWidth: 1
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  }
});

/* =========================
   DIAGNÓSTICO RÁPIDO
========================= */

function mostrarDiagnosticoRapido() {
  showMessage(
    'Diagnóstico rápido: revisa accesibilidad, usabilidad, validación de formularios y diseño responsive.',
    'success'
  );
}

evaluateButton.addEventListener('click', () => {
  mostrarDiagnosticoRapido();
});

/* =========================
   FORMULARIO
========================= */

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form));

  const name = data.studentName?.trim();
  const email = data.studentEmail?.trim();
  const workshop = data.workshop;
  const phone = data.phone?.trim();

  const accepted =
    document.querySelector('#acceptTerms').checked;

  const phoneRegex = /^\d{10}$/;

  const errors = [];

  if (!name) {
    errors.push('Debes ingresar tu nombre completo.');
  }

  if (!email) {
    errors.push('Debes ingresar un correo electrónico.');
  }

  if (!workshop) {
    errors.push('Debes seleccionar un taller.');
  }

  if (!phone) {
    errors.push('Debes ingresar un número de teléfono.');
  } else if (!phoneRegex.test(phone)) {
    errors.push(
      'El teléfono debe contener exactamente 10 dígitos.'
    );
  }

  if (!accepted) {
    errors.push(
      'Debes aceptar el tratamiento de datos para continuar.'
    );
  }

  if (errors.length > 0) {
    showMessage(errors.join(' '), 'error');
    return;
  }

  showMessage(
    `Registro exitoso. ${name}, te has inscrito en el taller "${workshop}". Hemos registrado tu información correctamente.`,
    'success'
  );

  form.reset();
});

/* =========================
   MENSAJES
========================= */

function showMessage(message, type) {
  formMessage.className =
    type === 'success'
      ? 'message-success mt-3'
      : 'message-error mt-3';

  formMessage.textContent = message;
}