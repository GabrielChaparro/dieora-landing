import { LegalPage } from "../legal-page";

const sections = [
  {
    title: "Descripción del servicio",
    paragraphs: [
      "Dieora es una plataforma en beta para llevar tu colección, tu wishlist y el contacto entre coleccionistas."
    ]
  },
  {
    title: "Naturaleza de la plataforma",
    paragraphs: [
      "Dieora funciona únicamente como punto de contacto entre coleccionistas. Las compraventas y los envíos se acuerdan y se realizan fuera de la plataforma, bajo la responsabilidad de los usuarios implicados.",
      "Dieora no garantiza pagos, envíos, estado del producto, autenticidad del artículo ni el cumplimiento final de los acuerdos entre usuarios."
    ]
  },
  {
    title: "Normas de uso",
    bullets: [
      "no utilizar la plataforma para fraude, spam o actividades ilegales",
      "no suplantar identidad ni falsear información relevante",
      "no subir contenido ofensivo, ilícito o que infrinja derechos de terceros",
      "usar chat, inquiries y publicaciones de forma respetuosa y coherente con la finalidad de contacto entre coleccionistas"
    ]
  },
  {
    title: "Marketplace ligero y chat",
    paragraphs: [
      "Las publicaciones, los precios orientativos, los mensajes y los acuerdos entre usuarios tienen un fin informativo y de contacto. La transferencia, el pago, la entrega o el envío deben acordarse aparte."
    ]
  },
  {
    title: "Suspensión o cierre de cuentas",
    paragraphs: [
      "Dieora podrá limitar, suspender o cerrar cuentas cuando detecte uso abusivo, fraude, incumplimientos de estas normas o riesgos para otros usuarios o para el servicio."
    ]
  },
  {
    title: "Limitación de responsabilidad",
    paragraphs: [
      "El servicio se ofrece en beta y puede cambiar, contener errores, interrupciones o ajustes funcionales. Dieora no responde por pérdidas derivadas de acuerdos externos entre usuarios ni por actuaciones de terceros."
    ]
  },
  {
    title: "Cambios durante la beta",
    paragraphs: [
      "Durante la beta podremos modificar funcionalidades, disponibilidad, textos, normas de uso o condiciones operativas para mejorar el producto o adaptarlo a necesidades técnicas o legales."
    ]
  }
] as const;

export default function TermsPage() {
  return (
    <LegalPage
      title="Términos de uso"
      intro="Condiciones básicas de uso de Dieora durante la beta pública."
      sections={[...sections]}
    />
  );
}
