import nodemailer from 'nodemailer';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const keys = ['name', 'email', 'phone', 'message'];
    if (
      keys.some(
        (k) =>
          typeof body[k] !== 'string' ||
          !body[k].trim() ||
          body[k].length > 5000,
      ) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
    )
      return Response.json({ error: 'Datos inválidos' }, { status: 400 });
    if (!process.env.SMTP_HOST || !process.env.SMTP_FROM)
      return Response.json({ error: 'Correo no configurado' }, { status: 503 });
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_PORT === '465',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    });
    await transport.sendMail({
      from: process.env.SMTP_FROM,
      to: 'estudiojuridicocassettaiacosta@gmail.com',
      replyTo: body.email,
      subject: 'Consulta desde AbogadosCA',
      text: keys.map((k) => `${k}: ${body[k]}`).join('\n\n'),
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: 'No se pudo enviar el mensaje' },
      { status: 500 },
    );
  }
}
