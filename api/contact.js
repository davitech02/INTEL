const nodemailer = require("nodemailer");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { nom, entreprise, fonction, courriel, telephone, besoin, message } = req.body;

  if (!nom || !courriel || !besoin || !message) {
    return res.status(400).json({ error: "Champs obligatoires manquants" });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const html = `
    <h2>Nouvelle demande de contact — Int-Ar</h2>
    <table style="border-collapse:collapse;width:100%">
      <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Nom</td><td style="padding:8px 12px">${nom}</td></tr>
      ${entreprise ? `<tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Entreprise</td><td style="padding:8px 12px">${entreprise}</td></tr>` : ""}
      ${fonction ? `<tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Fonction</td><td style="padding:8px 12px">${fonction}</td></tr>` : ""}
      <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Courriel</td><td style="padding:8px 12px">${courriel}</td></tr>
      ${telephone ? `<tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Téléphone</td><td style="padding:8px 12px">${telephone}</td></tr>` : ""}
      <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Besoin principal</td><td style="padding:8px 12px">${besoin}</td></tr>
      <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600" valign="top">Message</td><td style="padding:8px 12px">${message}</td></tr>
    </table>
  `;

  try {
    await transporter.sendMail({
      from: `"Int-Ar Contact" <${process.env.SMTP_USER}>`,
      replyTo: courriel,
      to: process.env.CONTACT_EMAIL,
      subject: `Nouvelle demande — ${nom} — ${besoin}`,
      html,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Email send failed:", err);
    return res.status(500).json({ error: "Erreur lors de l'envoi" });
  }
};
