import { contactEmailHtml } from '../../../lib/contact-email';

export const runtime = 'nodejs';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactMessage = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

function parseContactMessage(value: unknown): ContactMessage | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return null;
  }

  const fields = value as Record<string, unknown>;
  const limits: Record<keyof ContactMessage, number> = {
    name: 200,
    email: 320,
    phone: 100,
    message: 5000,
  };

  for (const [key, limit] of Object.entries(limits)) {
    const field = fields[key];
    if (typeof field !== 'string' || !field.trim() || field.length > limit) {
      return null;
    }
  }

  const contact = {
    name: (fields.name as string).trim(),
    email: (fields.email as string).trim(),
    phone: (fields.phone as string).trim(),
    message: (fields.message as string).trim(),
  };

  return emailPattern.test(contact.email) ? contact : null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Datos inválidos' }, { status: 400 });
  }

  const contact = parseContactMessage(body);
  if (!contact) {
    return Response.json({ error: 'Datos inválidos' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API;
  const recipient = process.env.RESEND_TO?.trim();
  if (!apiKey || !recipient || !emailPattern.test(recipient)) {
    return Response.json({ error: 'Correo no configurado' }, { status: 503 });
  }

  const sender =
    process.env.RESEND_FROM?.trim() ||
    'Cassettai & Acosta <onboarding@resend.dev>';
  const senderAddress = sender.match(/<([^<>]+)>$/)?.[1] ?? sender;
  if (!emailPattern.test(senderAddress) || /[^\x20-\x7e]/.test(sender)) {
    return Response.json(
      { error: 'RESEND_FROM debe incluir una dirección de correo y usar caracteres ASCII' },
      { status: 503 },
    );
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: contact.email,
        subject: `Nueva consulta desde la web: ${contact.name}`,
        text: [
          `Nombre: ${contact.name}`,
          `Email: ${contact.email}`,
          `Teléfono: ${contact.phone}`,
          `Consulta:\n${contact.message}`,
        ].join('\n\n'),
        html: contactEmailHtml(contact),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return Response.json(
        { error: 'No se pudo enviar el mensaje' },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: 'No se pudo enviar el mensaje' },
      { status: 502 },
    );
  }
}
