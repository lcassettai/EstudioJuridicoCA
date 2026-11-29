'use client';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
const Context = createContext<{
  modal: string | null;
  setModal: (id: string | null) => void;
  expanded: string | null;
  setExpanded: (id: string | null) => void;
}>({ modal: null, setModal: () => {}, expanded: null, setExpanded: () => {} });
export function InteractionProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    const scroll = () => {
      document
        .getElementById('mainNav')
        ?.classList.toggle('navbar-shrink', window.scrollY > 100);
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, []);
  return (
    <Context.Provider value={{ modal, setModal, expanded, setExpanded }}>
      {children}
    </Context.Provider>
  );
}
type Props = { children: ReactNode; className?: string };
export function ModalTrigger({
  target,
  children,
  className,
}: Props & { target: string }) {
  const { setModal } = useContext(Context);
  return (
    <a
      href={'#' + target}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        if (target === 'videoModal') {
          flushSync(() => setModal(target));
          const video = document.getElementById('customVideo') as HTMLVideoElement | null;
          if (video) {
            video.muted = false;
            video.volume = 1;
            void video.play().catch(() => {
              // Los controles permiten iniciar el video si el navegador bloquea la reproducción.
            });
          }
        } else {
          setModal(target);
        }
      }}
    >
      {children}
    </a>
  );
}
export function ModalClose({ children, className }: Props) {
  const { setModal } = useContext(Context);
  return (
    <button
      type="button"
      aria-label="Cerrar"
      className={className}
      onClick={() => setModal(null)}
    >
      {children}
    </button>
  );
}
export function Modal({
  id,
  children,
  className,
}: Props & { id: string; welcome?: boolean }) {
  const { modal, setModal } = useContext(Context);
  const ref = useRef<HTMLDivElement>(null);
  const visible = modal === id;
  useEffect(() => {
    if (!visible) return;
    const previous = document.activeElement as HTMLElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const box = ref.current!;
    box.querySelector<HTMLElement>('button')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
      if (e.key === 'Tab') {
        const items = box.querySelectorAll<HTMLElement>('button,a[href],video');
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', key);
      previous?.focus();
    };
  }, [visible, setModal]);
  if (!visible && id === 'videoModal') return null;
  return (
    <>
      <div
        ref={ref}
        id={id}
        className={className + (visible ? ' show' : '')}
        style={{ display: visible ? 'block' : 'none' }}
        role="dialog"
        aria-modal={visible || undefined}
        aria-hidden={!visible}
        aria-label={id === 'videoModal' ? 'Conocé el estudio' : 'Detalle del servicio'}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal(null);
        }}
      >
        {children}
      </div>
      {visible && <div className="modal-backdrop fade show" />}
    </>
  );
}
export function CollapseTrigger({
  target,
  children,
  className,
}: Props & { target: string }) {
  const { expanded, setExpanded } = useContext(Context);
  return (
    <button
      type="button"
      className={className}
      aria-controls={target}
      aria-expanded={expanded === target}
      onClick={() => setExpanded(expanded === target ? null : target)}
    >
      {children}
    </button>
  );
}
export function Collapse({ id, children, className }: Props & { id: string }) {
  const { expanded, setExpanded } = useContext(Context);
  return (
    <div
      id={id}
      className={className + (expanded === id ? ' show' : '')}
      onClick={(e) => {
        if (id === 'navbarResponsive' && (e.target as HTMLElement).closest('a'))
          setExpanded(null);
      }}
    >
      {children}
    </div>
  );
}
