function updateDateTime() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const time = now.toLocaleTimeString('vi-VN');
  const date = now.toLocaleDateString('vi-VN', options);
  const datetimeElem = document.getElementById('datetime');
  if (datetimeElem) {
    datetimeElem.textContent = `${date}, ${time}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateDateTime();
  setInterval(updateDateTime, 1000);
});