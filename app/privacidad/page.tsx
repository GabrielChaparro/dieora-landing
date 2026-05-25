import { LegalPage } from "../legal-page";

const sections = [
  {
    title: "Responsable del servicio",
    paragraphs: [
      "Dieora es el servicio responsable de esta plataforma en fase beta. Si tienes una consulta legal o de privacidad, o quieres ejercer tus derechos, puedes escribir a legal@dieora.com."
    ]
  },
  {
    title: "Qué datos tratamos",
    paragraphs: ["Estos son los datos que podemos tratar cuando usas Dieora:"],
    bullets: [
      "email y datos básicos de acceso",
      "alias y datos del perfil público",
      "datos de colección y publicaciones visibles",
      "wishlist y preferencias dentro del servicio",
      "mensajes, inquiries y actividad de chat entre usuarios",
      "datos técnicos básicos como registros de actividad, fechas de acceso e IP cuando aplique por motivos de seguridad"
    ]
  },
  {
    title: "Para qué usamos los datos",
    bullets: [
      "permitir el acceso y la autenticación en la plataforma",
      "hacer funcionar colección, wishlist, matches, inquiries y chat",
      "mantener la seguridad del servicio, prevenir abuso y dar soporte",
      "gestionar incidencias técnicas, legales o de cuenta durante la beta"
    ]
  },
  {
    title: "Base jurídica",
    paragraphs: [
      "Tratamos tus datos principalmente para prestar el servicio que solicitas al crear y usar tu cuenta. Cuando corresponda, también podremos basarnos en tu consentimiento o en el interés legítimo relacionado con la seguridad y el soporte."
    ]
  },
  {
    title: "Conservación",
    paragraphs: [
      "Conservamos la información mientras tu cuenta siga activa o durante el tiempo necesario para el funcionamiento del servicio, la seguridad, la resolución de incidencias y el cumplimiento de obligaciones aplicables."
    ]
  },
  {
    title: "Derechos del usuario",
    paragraphs: [
      "Puedes solicitar acceso, rectificación o supresión de tus datos. También puedes pedir la baja de tu cuenta desde la sección de cuenta o escribiendo a legal@dieora.com."
    ]
  },
  {
    title: "Servicio en beta",
    paragraphs: [
      "Dieora está en beta. Algunas funciones, textos o procesos pueden cambiar para mejorar el servicio y reforzar la seguridad."
    ]
  },
  {
    title: "Pagos y envíos",
    paragraphs: [
      "Dieora no procesa pagos ni gestiona envíos dentro de la plataforma. Los acuerdos entre usuarios se realizan fuera de la plataforma y bajo su propia responsabilidad."
    ]
  }
] as const;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de privacidad"
      intro="Resumen legal del tratamiento de datos para la landing y la app pública de Dieora."
      sections={[...sections]}
    />
  );
}
