import { NextResponse } from "next/server";

type Role = "inversores" | "vendedores" | "soporte";
type AnswerSpec = { key: string; label: string; inline?: boolean };
type EmbedField = { name: string; value: string; inline: boolean };

const ROLES: Record<Role, { title: string; questions: AnswerSpec[] }> = {
  vendedores: {
    title: "Vendedores",
    questions: [
      { key: "expSales", label: "Experiencia en ventas", inline: true },
      { key: "prevStore", label: "Tiendas anteriores", inline: true },
      { key: "hoursDaySales", label: "Disponibilidad diaria", inline: true },
      { key: "weeklySales", label: "Ventas estimadas por semana", inline: true },
      { key: "handleDoubts", label: "Atención y resolución de dudas" },
      { key: "whySales", label: "Motivación para ser vendedor" },
      { key: "salesStrategy", label: "Estrategia para conseguir clientes" },
    ],
  },
  soporte: {
    title: "Soporte / Instaladores",
    questions: [
      { key: "expSupport", label: "Experiencia en soporte", inline: true },
      { key: "ticketSystem", label: "Experiencia con tickets", inline: true },
      { key: "hoursDaySupport", label: "Horas diarias disponibles", inline: true },
      { key: "schedule", label: "Horarios disponibles", inline: true },
      { key: "techSkills", label: "Conocimientos técnicos" },
      { key: "solveIssues", label: "Resolución de problemas y atención" },
      { key: "angryClient", label: "Cómo actuaría ante un cliente molesto" },
      { key: "whySupport", label: "Motivación para formar parte del soporte" },
      { key: "contributeSupport", label: "Aporte al equipo" },
    ],
  },
  inversores: {
    title: "Inversores",
    questions: [
      { key: "capital", label: "Capital disponible", inline: true },
      { key: "expInvest", label: "Experiencia en inversiones", inline: true },
      { key: "contributeInvest", label: "Aporte a la empresa" },
      { key: "participationType", label: "Tipo de participación", inline: true },
      { key: "whyInvest", label: "Motivación para invertir" },
      { key: "proposal", label: "Propuesta de inversión" },
    ],
  },
};

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function display(value: unknown, limit: number): string {
  const text = typeof value === "string" || typeof value === "number"
    ? String(value).trim()
    : "";
  if (!text) return "Sin respuesta";
  // Keep applicant input from masquerading as Discord message formatting.
  const escaped = text.replace(/([\\`*_~|>\[\]<>])/g, "\\$1");
  return escaped.length > limit ? `${escaped.slice(0, limit - 1)}…` : escaped;
}

function field(name: string, value: unknown, inline = false, limit = 400): EmbedField {
  return { name, value: display(value, limit), inline };
}

export async function POST(req: Request) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json({ error: "Falta DISCORD_WEBHOOK_URL" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = record(await req.json());
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  if (typeof body.role !== "string" || !Object.prototype.hasOwnProperty.call(ROLES, body.role)) {
    return NextResponse.json({ error: "Tipo de postulación inválido" }, { status: 400 });
  }

  const role = body.role as Role;
  const config = ROLES[role];
  const base = record(body.base);
  const answers = record(body.answers);
  const fields: EmbedField[] = [
    field("👤 Nombre o apodo", base.fullName, true, 180),
    field("🎂 Edad", base.age, true, 60),
    field("🌎 País", base.country, true, 100),
    field("💬 Usuario de Discord", base.discord, true, 160),
    field("📧 Correo electrónico", base.email, true, 180),
    field("📱 WhatsApp", base.whatsapp || "No proporcionado", true, 100),
    ...config.questions.map((question) =>
      field(question.label, answers[question.key], question.inline ?? false, 400),
    ),
  ];

  if (role !== "inversores") {
    fields.push(field("📄 Normas de la empresa", base.acceptRules === true ? "Aceptadas" : "No confirmadas"));
  }

  const payload = {
    allowed_mentions: { parse: [] },
    embeds: [
      {
        author: { name: "DEPARTAMENTO DE SELECCIÓN" },
        title: `📋 Nueva postulación · ${config.title}`,
        description: "🟠 **PENDIENTE DE REVISIÓN**\nSolicitud recibida desde la plataforma web.",
        color: 0xe11d2e,
        fields,
        footer: { text: "Postulaciones web • Esperando revisión del equipo" },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    const discordRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!discordRes.ok) {
      console.error("Discord webhook rechazó la postulación. HTTP:", discordRes.status);
      return NextResponse.json({ error: "Error enviando a Discord" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    console.error("No se pudo conectar con el webhook de Discord.");
    return NextResponse.json({ error: "No se pudo conectar con Discord" }, { status: 502 });
  }
}
