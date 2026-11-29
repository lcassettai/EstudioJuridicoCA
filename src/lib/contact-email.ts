type ContactMessage = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
}

function detail(label: string, value: string) {
  return `<tr>
    <td style="padding:0 0 8px;color:#536966;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;line-height:1.5;text-transform:uppercase;">${label}</td>
  </tr>
  <tr>
    <td style="padding:0 0 25px;color:#173e40;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;overflow-wrap:anywhere;">${escapeHtml(value)}</td>
  </tr>`;
}

export function contactEmailHtml(contact: ContactMessage) {
  const message = escapeHtml(contact.message).replace(/\r\n|\r|\n/g, '<br>');

  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Nueva consulta desde la web</title>
  </head>
  <body style="margin:0;padding:0;background-color:#eaf0ed;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">Nueva consulta de ${escapeHtml(contact.name)} desde el sitio web.</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background-color:#eaf0ed;">
      <tr>
        <td align="center" style="padding:36px 16px 48px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;max-width:600px;">
            <tr>
              <td style="padding:30px 36px;background-color:#173e40;border-radius:6px 6px 0 0;">
                <p style="margin:0;color:#ffffff;font-family:Georgia,'Times New Roman',serif;font-size:23px;line-height:1.3;">Cassettai &amp; Acosta</p>
                <p style="margin:5px 0 0;color:#b9d2c1;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1.8px;line-height:1.5;text-transform:uppercase;">Estudio jurídico · Posadas y Apóstoles</p>
              </td>
            </tr>
            <tr>
              <td style="padding:38px 36px 12px;background-color:#f8faf8;border-left:1px solid #d7e1db;border-right:1px solid #d7e1db;">
                <h1 style="margin:0 0 12px;color:#173e40;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:400;line-height:1.2;">Nueva consulta</h1>
                <p style="margin:0;color:#536966;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;">Llegó un mensaje desde el formulario de contacto del sitio web.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:25px 36px 0;background-color:#f8faf8;border-left:1px solid #d7e1db;border-right:1px solid #d7e1db;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
                  ${detail('Nombre', contact.name)}
                  ${detail('Email', contact.email)}
                  ${detail('Teléfono', contact.phone)}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 36px 40px;background-color:#f8faf8;border-left:1px solid #d7e1db;border-right:1px solid #d7e1db;border-bottom:1px solid #d7e1db;border-radius:0 0 6px 6px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;border-top:1px solid #d7e1db;">
                  <tr>
                    <td style="padding:26px 0 10px;color:#536966;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;line-height:1.5;text-transform:uppercase;">Consulta</td>
                  </tr>
                  <tr>
                    <td style="color:#173e40;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.75;overflow-wrap:anywhere;">${message}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 8px 0;color:#536966;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;text-align:center;">Podés responder directamente a este correo para contactar a quien hizo la consulta.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
