// Находим элементы формы и всплывающей плашки
const form = document.getElementById('appointmentForm');
const formCard = document.querySelector('.form-card');
const userName = document.getElementById('userName');
const userSurname = document.getElementById('userSurname');
const userPhone = document.getElementById('userPhone'); // Заменили userEmail на userPhone
const statusModal = document.getElementById('statusModal');
const statusModalText = document.getElementById('statusModalText');
const statusModalClose = document.getElementById('statusModalClose');

// Список обязательных полей (отмеченных *)
const requiredFields = [userName, userSurname, userPhone];

// Функция показа плашки (type: 'success' или 'error')
function showStatusModal(type, htmlMessage) {
  statusModal.classList.remove('status-modal--success', 'status-modal--error');
  statusModal.classList.add('status-modal--' + type, 'show');
  statusModalText.innerHTML = htmlMessage;
  formCard.classList.add('is-dimmed');
}

// Функция скрытия плашки
function hideStatusModal() {
  statusModal.classList.remove('show');
  formCard.classList.remove('is-dimmed');
}

// Закрытие плашки при клике на крестик
statusModalClose.addEventListener('click', hideStatusModal);

// Убираем красную подсветку с поля, как только пользователь начинает вводить текст
requiredFields.forEach(function (field) {
  field.addEventListener('input', function () {
    field.classList.remove('is-error');
  });
});

// Функция проверки корректности номера телефона
function isValidPhone(phoneValue) {
  // Оставляем в строке только цифры (убираем пробелы, скобки, дефисы и плюс)
  const digits = phoneValue.replace(/\D/g, '');
  
  // Проверяем, что цифр ровно 11 и номер начинается с +7 или 8
  const startsCorrectly = phoneValue.startsWith('+7') || phoneValue.startsWith('8');
  
  return digits.length === 11 && startsCorrectly;
}

// Обработка нажатия на кнопку "Отправить"
form.addEventListener('submit', function (event) {
  event.preventDefault(); // Останавливаем перезагрузку страницы
  let hasError = false;

  // Проверяем каждое обязательное поле
  requiredFields.forEach(function (field) {
    const value = field.value.trim();

    // Если это поле телефона, проверяем его по нашим правилам
    if (field === userPhone) {
      if (value === '' || !isValidPhone(value)) {
        field.classList.add('is-error');
        hasError = true;
      } else {
        field.classList.remove('is-error');
      }
    } else {
      // Проверка для Имени и Фамилии
      if (value === '') {
        field.classList.add('is-error');
        hasError = true;
      } else {
        field.classList.remove('is-error');
      }
    }
  });

  // Показываем нужную плашку в зависимости от результата проверки
  if (hasError) {
    showStatusModal('error', 'Заполните все обязательные поля!<br>Отмеченные *');
  } else {
    showStatusModal('success', 'Заявка отправлена!<br>Ожидайте скоро с вами свяжутся');
    form.reset(); // Очищаем форму после успешной записи
  }
});
