const form = document.getElementById("requestForm");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const age = document.getElementById("age").value.trim();
  const fio = document.getElementById("fio").value.trim();

  if (!age || !fio) {
    statusText.textContent = "Заполните возраст и ФИО";
    return;
  }

  statusText.textContent = "Отправка...";

  try {
    const response = await fetch("/api/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ age, fio })
    });

    if (response.ok) {
      statusText.textContent = "✅ Заявка отправлена";
      form.reset();
    } else {
      statusText.textContent = "❌ Ошибка отправки";
    }
  } catch (error) {
    statusText.textContent = "❌ Ошибка соединения";
  }
});
