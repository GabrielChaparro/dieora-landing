import { LegalPage } from "../legal-page";

const sections = [
  {
    title: "Proyecto",
    paragraphs: [
      "Dieora es un servicio digital pensado para coleccionistas y actualmente está en beta pública."
    ]
  },
  {
    title: "Contacto",
    bullets: [
      "Email general y legal: legal@dieora.com",
      "Base operativa: España",
      "Consultas sobre privacidad, incidencias legales o ejercicio de derechos: legal@dieora.com"
    ]
  },
  {
    title: "Estado del servicio",
    paragraphs: [
      "El servicio puede evolucionar rápido durante la beta. Algunas funciones, condiciones operativas o elementos de la interfaz pueden cambiar sin previo aviso para mejorar la experiencia o reforzar la seguridad."
    ]
  }
] as const;

export default function LegalNoticePage() {
  return (
    <LegalPage
      title="Aviso legal y contacto"
      intro="Información básica del servicio y canal de contacto legal para Dieora."
      sections={[...sections]}
    />
  );
}
