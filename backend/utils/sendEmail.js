const sendEmail = async ({ email, subject, message }) => {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: "The Curator", email: process.env.EMAIL_FROM },
      to: [{ email }],
      subject,
      textContent: message,
    }),
  });
  if (!res.ok) {
    throw new Error(`Email failed: ${res.status} ${await res.text()}`);
  }
};

module.exports = sendEmail;