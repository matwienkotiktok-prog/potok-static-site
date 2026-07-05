export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ ok: false });
  }

  const { email, fio } = request.body || {};

  if (!email || !fio) {
    return response.status(400).json({ ok: false, error: "No data" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return response.status(500).json({ ok: false, error: "No env" });
  }

  const text =
    `🔔 Новая заявка\n\n` +
    `📧 Email:\n${email}\n\n` +
    `👤 ФИО:\n${fio}`;

  const telegramResponse = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text
      })
    }
  );

  if (!telegramResponse.ok) {
    const errorText = await telegramResponse.text();
    return response.status(500).json({ ok: false, error: errorText });
  }

  return response.status(200).json({ ok: true });
}
