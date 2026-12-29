'use client';

import { useRef, useState, type FormEvent } from 'react';

const contactUrl = process.env.NEXT_PUBLIC_CONTACT_URL?.trim();

const fields = [
  { id: 'name', type: 'text', label: 'Nombre', maxLength: 200 },
  { id: 'email', type: 'email', label: 'Email', maxLength: 320 },
  { id: 'phone', type: 'tel', label: 'Teléfono', maxLength: 100 },
] as const;

export default function ContactForm() {
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    pending.current = true;
    setBusy(true);
    setStatus('');
    const form = event.currentTarget;

    try {
      const response = await fetch(contactUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      if (!response.ok || (await response.json())?.ok !== true) {
        throw new Error('No se pudo enviar');
      }

      setStatus('Tu mensaje se envió correctamente.');
      form.reset();
    } catch {
      setStatus('No se pudo enviar. Intentá nuevamente más tarde.');
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  if (!contactUrl) {
    return <p>Para enviar una consulta, escribinos al correo que figura arriba.</p>;
  }

  return (
    <form id="contactForm" onSubmit={submit}>
      <div className="row">
        <div className="col-md-6">
          {fields.map((field) => (
            <div className="form-group" key={field.id}>
              <input
                className="form-control"
                id={field.id}
                name={field.id}
                type={field.type}
                aria-label={field.label}
                placeholder={`${field.label} *`}
                required
                maxLength={field.maxLength}
              />
            </div>
          ))}
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <textarea
              className="form-control"
              id="message"
              name="message"
              aria-label="Su consulta"
              placeholder="Su consulta... *"
              required
              maxLength={5000}
            />
          </div>
        </div>
        <div className="clearfix" />
        <div className="col-lg-12 text-center">
          <div id="success" role="status">
            {status}
          </div>
          <button
            id="sendMessageButton"
            className="btn btn-primary btn-xl text-uppercase"
            type="submit"
            disabled={busy}
          >
            {busy ? 'Enviando…' : 'Enviar mensaje'}
          </button>
        </div>
      </div>
    </form>
  );
}
