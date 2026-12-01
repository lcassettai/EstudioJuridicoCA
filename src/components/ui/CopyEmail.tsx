'use client';

import { useEffect, useRef, useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copying = useRef(false);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copyEmail() {
    if (copying.current) return;
    copying.current = true;
    if (timer.current) clearTimeout(timer.current);
    setMessage('');
    try {
      await navigator.clipboard.writeText(email);
      setMessage('Copiado');
    } catch {
      setMessage('No se pudo copiar. Copiá el correo manualmente.');
    } finally {
      copying.current = false;
      timer.current = setTimeout(() => setMessage(''), 3500);
    }
  }

  return (
    <span className="copy-email">
      <button
        type="button"
        className="contact-email"
        aria-label={`Copiar correo electrónico: ${email}`}
        onClick={copyEmail}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setMessage('');
        }}
      >
        {email}
      </button>
      <span className="copy-email-tooltip" role="status" aria-live="polite" aria-atomic="true" data-visible={Boolean(message)}>
        {message === 'Copiado' && <span className="copy-email-check" aria-hidden="true">✓</span>}
        {message}
      </span>
    </span>
  );
}
