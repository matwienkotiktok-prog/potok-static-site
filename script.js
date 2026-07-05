const form = document.getElementById("form");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const fio = document.getElementById("fio").value.trim();

  if (!email || !fio) {
    statusText.textContent = "Заполните Email и ФИО";
    return;
  }

  statusText.textContent = "Отправка...";

  try {
    const response = await fetch("/api/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, fio })
    });

    if (response.ok) {
      statusText.textContent = "✅ Данные отправлены";
      form.reset();
    } else {
      statusText.textContent = "❌ Ошибка отправки";
    }
  } catch (error) {
    statusText.textContent = "❌ Ошибка соединения";
  }
});
