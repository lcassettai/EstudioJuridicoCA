'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Collapse, CollapseTrigger } from '../ui/Interactions';

const sections = [
  ['nosotros', 'El estudio'],
  ['services', 'Especialidades'],
  ['socios', 'El equipo'],
  ['faq', 'Preguntas frecuentes'],
  ['contact', 'Hablemos'],
] as const;

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('');
  const pendingSelection = useRef(false);

  useEffect(() => {
    let frame = 0;
    let settleTimer = 0;

    function updateActiveSection() {
      frame = 0;
      const marker = window.scrollY + 140;
      let current = '';

      for (const [id] of sections) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      }

      setActiveSection(current);
    }

    function scheduleUpdate() {
      if (pendingSelection.current) {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          pendingSelection.current = false;
          scheduleUpdate();
        }, 180);
        return;
      }
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    }

    function updateFromHash() {
      const id = window.location.hash.slice(1);
      if (sections.some(([sectionId]) => sectionId === id)) {
        pendingSelection.current = true;
        setActiveSection(id);
      }
      scheduleUpdate();
    }

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', updateFromHash);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', updateFromHash);
    };
  }, []);

  return (
    <nav className="navbar navbar-expand-lg fixed-top" id="mainNav" aria-label="Navegación principal">
      <div className="container-fluid">
        <a className="brand" href="#page-top" aria-label="Cassettai y Acosta, inicio">
          <Image
            className="navigation-logo"
            src="/img/logos/logoMenuPc.png"
            alt="Cassettai Acosta Asociados"
            width={2025}
            height={700}
            sizes="(max-width: 600px) 165px, 205px"
          />
        </a>
        <CollapseTrigger target="navbarResponsive" className="navbar-toggler">
          Menú <i className="fas fa-bars" aria-hidden="true" />
        </CollapseTrigger>
        <Collapse id="navbarResponsive" className="collapse navbar-collapse">
          <ul className="navbar-nav ml-auto">
            {sections.map(([id, label]) => (
              <li className="nav-item" key={id}>
                <a
                  className={`nav-link ${id === 'contact' ? 'nav-contact' : ''} ${activeSection === id ? 'active' : ''}`.trim()}
                  href={`#${id}`}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={() => {
                    pendingSelection.current = true;
                    setActiveSection(id);
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Collapse>
      </div>
    </nav>
  );
}
