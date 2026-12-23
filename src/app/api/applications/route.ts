import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "Falta DISCORD_WEBHOOK_URL" }, { status: 500 });
  }

  const body = await req.json();
  const base = body.base ?? {};
  const answers = body.answers ?? {};

  const lines = [
    `📩 **Nueva postulación: ${String(body.role ?? "").toUpperCase()}**`,
    `• **Nombre:** ${base.fullName ?? "-"} | **Edad:** ${base.age ?? "-"} | **País:** ${base.country ?? "-"}`,
    `• **Discord:** ${base.discord ?? "-"} | **Correo:** ${base.email ?? "-"} | **WhatsApp:** ${base.whatsapp || "-"}`,
    ...Object.entries(answers).map(([k, v]) => `• **${k}:** ${String(v || "-")}`),
    `⏳ *Estado: Esperando respuesta del CEO en Discord.*`,
  ];

  const discordRes = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: lines.join("\n").slice(0, 1950) }),
  });

  if (!discordRes.ok) {
    return NextResponse.json({ error: "Error enviando a Discord" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}