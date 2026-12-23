"use client";

import { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Snowflake, ShieldAlert } from "lucide-react";

export type RoleKey = "inversores" | "vendedores" | "soporte";

const ROLE_DATA: Record<
  RoleKey,
  {
    title: string;
    badge: string;
    lead: string;
    benefits: string[];
    disclaimer: string;
  }
> = {
  inversores: {
    title: "Programa de Inversores",
    badge: "INVERSORES",
    lead: "Participa en el crecimiento y expansión de NAZIS CHEAT con acuerdos directos.",
    benefits: [
      "Acceso a oportunidades de inversión dentro de la empresa",
      "Participación en proyectos y futuras expansiones",
      "Comunicación directa con la administración",
      "Información sobre el desarrollo y crecimiento del negocio",
      "Posibilidad de negociar acuerdos y porcentajes de participación",
      "Acceso a reuniones privadas con el equipo administrativo",
      "Reconocimiento como colaborador o socio, según el acuerdo",
    ],
    disclaimer:
      "IMPORTANTE: Toda inversión estará sujeta a evaluación y acuerdo previo. Los beneficios económicos y porcentajes no están garantizados y deberán establecerse por escrito.",
  },
  vendedores: {
    title: "Equipo de Vendedores",
    badge: "VENDEDORES",
    lead: "Cierra ventas, atiende clientes y escala tus ingresos junto a NAZIS CHEAT.",
    benefits: [
      "Comisiones por cada venta realizada",
      "Posibilidad de aumentar tus ganancias según tu rendimiento",
      "Acceso a promociones y ofertas exclusivas para vendedores",
      "Capacitación sobre nuestros productos y servicios",
      "Acceso a canales privados del equipo comercial",
      "Reconocimiento por buen rendimiento",
      "Posibilidad de ascender dentro de la empresa",
      "Comunicación directa con la administración",
    ],
    disclaimer:
      "IMPORTANTE: Las comisiones, porcentajes y condiciones de pago serán explicados y acordados antes de comenzar a trabajar.",
  },
  soporte: {
    title: "Equipo de Soporte",
    badge: "SOPORTE / INSTALADORES",
    lead: "Ayuda a instalar, configurar y resolver tickets con atención técnica de primer nivel.",
    benefits: [
      "Acceso al equipo privado de soporte",
      "Capacitación sobre nuestros productos y servicios",
      "Comunicación directa con administradores",
      "Posibilidad de ascender a cargos superiores",
      "Reconocimiento por actividad y buen desempeño",
      "Experiencia en atención al cliente",
      "Acceso a herramientas y recursos internos",
      "Posibilidad de recibir remuneración según el puesto y las condiciones acordadas",
    ],
    disclaimer:
      "IMPORTANTE: La selección dependerá de la experiencia, disponibilidad, responsabilidad y necesidades del equipo.",
  },
};

const SNOWFLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.3 + 2) % 98}%`,
  size: `${7 + (i % 4) * 3}px`,
  duration: `${8 + (i % 6) * 2.1}s`,
  delay: `${(i % 7) * -1.8}s`,
  opacity: i % 3 === 0 ? 0.85 : 0.45,
}));

export function ApplicationsModal({
  open,
  initialRole = "vendedores",
  onClose,
}: {
  open: boolean;
  initialRole?: RoleKey;
  onClose: () => void;
}) {
  const [role, setRole] = useState<RoleKey>(initialRole);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");
  const [discord, setDiscord] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [acceptRules, setAcceptRules] = useState(false);

  const [capital, setCapital] = useState("");
  const [expInvest, setExpInvest] = useState("");
  const [contributeInvest, setContributeInvest] = useState("");
  const [participationType, setParticipationType] = useState("");
  const [whyInvest, setWhyInvest] = useState("");
  const [proposal, setProposal] = useState("");

  const [expSales, setExpSales] = useState("");
  const [prevStore, setPrevStore] = useState("");
  const [hoursDaySales, setHoursDaySales] = useState("");
  const [weeklySales, setWeeklySales] = useState("");
  const [handleDoubts, setHandleDoubts] = useState("");
  const [whySales, setWhySales] = useState("");
  const [salesStrategy, setSalesStrategy] = useState("");

  const [expSupport, setExpSupport] = useState("");
  const [ticketSystem, setTicketSystem] = useState("");
  const [hoursDaySupport, setHoursDaySupport] = useState("");
  const [schedule, setSchedule] = useState("");
  const [techSkills, setTechSkills] = useState("");
  const [solveIssues, setSolveIssues] = useState("");
  const [angryClient, setAngryClient] = useState("");
  const [whySupport, setWhySupport] = useState("");
  const [contributeSupport, setContributeSupport] = useState("");

  useEffect(() => {
    setRole(initialRole);
    setStatus("idle");
  }, [initialRole, open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const current = ROLE_DATA[role];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const payload = {
      role,
      base: { fullName, age, country, discord, email, whatsapp, acceptRules },
      answers:
        role === "inversores"
          ? { capital, expInvest, contributeInvest, participationType, whyInvest, proposal }
          : role === "vendedores"
            ? { expSales, prevStore, hoursDaySales, weeklySales, handleDoubts, whySales, salesStrategy }
            : {
                expSupport,
                ticketSystem,
                hoursDaySupport,
                schedule,
                techSkills,
                solveIssues,
                angryClient,
                whySupport,
                contributeSupport,
              },
    };

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div
      className="app-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="app-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="app-snow-layer" aria-hidden="true">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className="app-snowflake"
              style={{
                left: flake.left,
                fontSize: flake.size,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                opacity: flake.opacity,
              }}
            >
              ❄
            </span>
          ))}
        </div>

        <div className="app-modal-content">
          <div className="app-modal-head">
            <div>
              <span className="app-modal-badge">
                <Snowflake size={13} /> {current.badge} · EDICIÓN NAVIDAD
              </span>
              <h3>{current.title}</h3>
              <p>{current.lead}</p>
            </div>
            <button
              type="button"
              className="app-modal-close"
              onClick={onClose}
              aria-label="Cerrar modal"
            >
              <X size={18} />
            </button>
          </div>

          <div className="app-role-tabs" role="tablist">
            {(["inversores", "vendedores", "soporte"] as RoleKey[]).map((key) => {
              const active = role === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? "app-role-tab active" : "app-role-tab"}
                  onClick={() => {
                    setRole(key);
                    setStatus("idle");
                  }}
                >
                  {ROLE_DATA[key].badge}
                </button>
              );
            })}
          </div>

          <div className="app-benefits-box">
            <div className="app-benefits-title">Beneficios del puesto</div>
            <ul className="app-benefits-list">
              {current.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="app-form">
            <div className="app-grid-2">
              <label className="app-field">
                <span>1. Nombre completo o apodo</span>
                <input required placeholder="Ej. Mateo / @mateo" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </label>
              <div className="app-grid-2 app-grid-tight">
                <label className="app-field">
                  <span>2. Edad</span>
                  <input required placeholder="Ej. 19" value={age} onChange={(e) => setAge(e.target.value)} />
                </label>
                <label className="app-field">
                  <span>3. País</span>
                  <input required placeholder="Ej. El Salvador" value={country} onChange={(e) => setCountry(e.target.value)} />
                </label>
              </div>
            </div>

            <div className="app-grid-2">
              <label className="app-field">
                <span>4. Usuario de Discord</span>
                <input required placeholder="Ej. usuario_discord" value={discord} onChange={(e) => setDiscord(e.target.value)} />
              </label>
              <label className="app-field">
                <span>5. Correo electrónico (respuesta)</span>
                <input required type="email" placeholder="correo@ejemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
            </div>

            <label className="app-field">
              <span>WhatsApp de respaldo (opcional)</span>
              <input placeholder="+503 0000 0000" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
            </label>

            {role === "inversores" && (
              <>
                <div className="app-grid-2">
                  <label className="app-field">
                    <span>6. Capital dispuesto a invertir</span>
                    <input required placeholder="Ej. $500 USD" value={capital} onChange={(e) => setCapital(e.target.value)} />
                  </label>
                  <label className="app-field">
                    <span>7. Experiencia en inversiones</span>
                    <input required placeholder="Sí / No y detalles" value={expInvest} onChange={(e) => setExpInvest(e.target.value)} />
                  </label>
                </div>
                <div className="app-grid-2">
                  <label className="app-field">
                    <span>8. ¿Qué puedes aportar a NAZIS CHEAT?</span>
                    <input required value={contributeInvest} onChange={(e) => setContributeInvest(e.target.value)} />
                  </label>
                  <label className="app-field">
                    <span>9. Tipo de participación</span>
                    <input required placeholder="Socio, capital, alianzas..." value={participationType} onChange={(e) => setParticipationType(e.target.value)} />
                  </label>
                </div>
                <label className="app-field">
                  <span>10. ¿Por qué deseas invertir en nuestra empresa?</span>
                  <textarea required rows={3} value={whyInvest} onChange={(e) => setWhyInvest(e.target.value)} />
                </label>
                <label className="app-field">
                  <span>11. Describe tu propuesta de inversión</span>
                  <textarea required rows={3} value={proposal} onChange={(e) => setProposal(e.target.value)} />
                </label>
              </>
            )}

            {role === "vendedores" && (
              <>
                <div className="app-grid-2">
                  <label className="app-field">
                    <span>5. ¿Tienes experiencia en ventas?</span>
                    <input required value={expSales} onChange={(e) => setExpSales(e.target.value)} />
                  </label>
                  <label className="app-field">
                    <span>6. ¿Has trabajado en alguna tienda?</span>
                    <input required value={prevStore} onChange={(e) => setPrevStore(e.target.value)} />
                  </label>
                </div>
                <div className="app-grid-2">
                  <label className="app-field">
                    <span>7. Tiempo disponible al día</span>
                    <input required placeholder="Ej. 4 horas" value={hoursDaySales} onChange={(e) => setHoursDaySales(e.target.value)} />
                  </label>
                  <label className="app-field">
                    <span>8. Ventas estimadas por semana</span>
                    <input required placeholder="Ej. 10 - 20" value={weeklySales} onChange={(e) => setWeeklySales(e.target.value)} />
                  </label>
                </div>
                <label className="app-field">
                  <span>9. ¿Sabes atender y resolver dudas de clientes?</span>
                  <input required value={handleDoubts} onChange={(e) => setHandleDoubts(e.target.value)} />
                </label>
                <label className="app-field">
                  <span>10. ¿Por qué quieres ser vendedor de NAZIS CHEAT?</span>
                  <textarea required rows={3} value={whySales} onChange={(e) => setWhySales(e.target.value)} />
                </label>
                <label className="app-field">
                  <span>11. ¿Qué estrategias usarías para conseguir clientes?</span>
                  <textarea required rows={3} value={salesStrategy} onChange={(e) => setSalesStrategy(e.target.value)} />
                </label>
                <label className="app-check">
                  <input type="checkbox" required checked={acceptRules} onChange={(e) => setAcceptRules(e.target.checked)} />
                  <span>12. Acepto las normas y condiciones de la empresa</span>
                </label>
              </>
            )}

            {role === "soporte" && (
              <>
                <div className="app-grid-2">
                  <label className="app-field">
                    <span>5. ¿Experiencia como soporte / instalador?</span>
                    <input required value={expSupport} onChange={(e) => setExpSupport(e.target.value)} />
                  </label>
                  <label className="app-field">
                    <span>6. ¿Has usado sistemas de tickets?</span>
                    <input required value={ticketSystem} onChange={(e) => setTicketSystem(e.target.value)} />
                  </label>
                </div>
                <div className="app-grid-2">
                  <label className="app-field">
                    <span>7. Horas diarias disponibles</span>
                    <input required value={hoursDaySupport} onChange={(e) => setHoursDaySupport(e.target.value)} />
                  </label>
                  <label className="app-field">
                    <span>8. Horarios disponibles</span>
                    <input required value={schedule} onChange={(e) => setSchedule(e.target.value)} />
                  </label>
                </div>
                <div className="app-grid-2">
                  <label className="app-field">
                    <span>9. Conocimientos técnicos</span>
                    <input required value={techSkills} onChange={(e) => setTechSkills(e.target.value)} />
                  </label>
                  <label className="app-field">
                    <span>10. ¿Sabes resolver problemas y atender clientes?</span>
                    <input required value={solveIssues} onChange={(e) => setSolveIssues(e.target.value)} />
                  </label>
                </div>
                <label className="app-field">
                  <span>11. ¿Cómo actuarías ante un cliente molesto?</span>
                  <textarea required rows={3} value={angryClient} onChange={(e) => setAngryClient(e.target.value)} />
                </label>
                <label className="app-field">
                  <span>12. ¿Por qué quieres formar parte del soporte?</span>
                  <textarea required rows={3} value={whySupport} onChange={(e) => setWhySupport(e.target.value)} />
                </label>
                <label className="app-field">
                  <span>13. ¿Qué puedes aportar a nuestro equipo?</span>
                  <textarea required rows={3} value={contributeSupport} onChange={(e) => setContributeSupport(e.target.value)} />
                </label>
                <label className="app-check">
                  <input type="checkbox" required checked={acceptRules} onChange={(e) => setAcceptRules(e.target.checked)} />
                  <span>14. Acepto las normas de la empresa</span>
                </label>
              </>
            )}

            <div className="app-disclaimer">
              <ShieldAlert size={16} />
              <span>{current.disclaimer}</span>
            </div>

            <button type="submit" disabled={status === "sending"} className="app-submit-btn">
              <Send size={16} />
              {status === "sending" ? "Enviando a Discord..." : "Enviar postulación"}
            </button>

            {status === "ok" && (
              <div className="app-status-ok">
                <CheckCircle2 size={20} />
                <div>
                  <strong>¡Postulación enviada a Discord!</strong>
                  <p>
                    Ya llegó al canal administrativo. Espera la respuesta del{" "}
                    <b>CEO en Discord</b> (o revisa tu correo/WhatsApp de respaldo).
                  </p>
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="app-status-err">
                No se pudo enviar. Revisa que <code>DISCORD_WEBHOOK_URL</code> esté limpio en <code>.env.local</code>.
              </div>
            )}
          </form>
        </div>
      </div>

      <style jsx global>{`
        .app-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0, 0, 0, 0.86);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          overflow-y: auto;
        }

        .app-modal-card {
          position: relative;
          width: min(100%, 760px);
          max-height: calc(100dvh - 32px);
          overflow-y: auto;
          overflow-x: hidden;
          border-radius: 24px;
          padding: 26px;
          color: #ffffff;
          background:
            radial-gradient(circle at 18% 0%, rgba(220, 38, 38, 0.22), transparent 46%),
            linear-gradient(165deg, #121215 0%, #070709 100%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow:
            0 28px 80px rgba(0, 0, 0, 0.75),
            0 0 0 1px rgba(220, 38, 38, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 0.12);
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
        }

        .app-snow-layer {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          height: 0;
          pointer-events: none;
          z-index: 20;
        }

        .app-snowflake {
          position: absolute;
          top: -28px;
          color: #ffffff;
          text-shadow: 0 0 8px rgba(255, 255, 255, 0.65);
          animation-name: appSnowFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes appSnowFall {
          0% {
            transform: translate3d(0, -10px, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(14px, 280px, 0) rotate(180deg);
          }
          100% {
            transform: translate3d(-10px, 620px, 0) rotate(360deg);
          }
        }

        .app-modal-content {
          position: relative;
          z-index: 2;
        }

        .app-modal-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
        }

        .app-modal-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #ffffff;
          background: rgba(220, 38, 38, 0.22);
          border: 1px solid rgba(255, 255, 255, 0.24);
        }

        .app-modal-head h3 {
          margin: 10px 0 4px;
          font-size: clamp(20px, 2.4vw, 26px);
          font-weight: 900;
          letter-spacing: -0.02em;
          color: #ffffff;
        }

        .app-modal-head p {
          margin: 0;
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.78);
        }

        .app-modal-close {
          flex-shrink: 0;
          width: 38px;
          height: 38px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .app-modal-close:hover {
          background: #dc2626;
          border-color: #ffffff;
          transform: scale(1.04);
        }

        .app-role-tabs {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-top: 18px;
        }

        .app-role-tab {
          padding: 11px 12px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.85);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .app-role-tab:hover {
          border-color: rgba(255, 255, 255, 0.55);
          color: #ffffff;
        }

        .app-role-tab.active {
          color: #ffffff;
          background: linear-gradient(135deg, #dc2626 0%, #8f1111 100%);
          border-color: #ffffff;
          box-shadow: 0 10px 24px rgba(220, 38, 38, 0.35);
        }

        .app-benefits-box {
          margin-top: 16px;
          padding: 16px 18px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.14);
        }

        .app-benefits-title {
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          color: #ff4d4d;
          margin-bottom: 10px;
        }

        .app-benefits-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px 16px;
          font-size: 13px;
          color: #ffffff;
        }

        .app-benefits-list li {
          position: relative;
          padding-left: 16px;
        }

        .app-benefits-list li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 7px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #dc2626;
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.25);
        }

        .app-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 18px;
        }

        .app-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .app-grid-tight {
          gap: 10px;
        }

        .app-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .app-field > span {
          font-size: 12.5px;
          font-weight: 700;
          color: #ffffff;
        }

        .app-field input,
        .app-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: #050507;
          color: #ffffff;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }

        .app-field input::placeholder,
        .app-field textarea::placeholder {
          color: rgba(255, 255, 255, 0.42);
        }

        .app-field input:focus,
        .app-field textarea:focus {
          border-color: #dc2626;
          background: #0b0b0e;
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.28);
        }

        .app-field textarea {
          resize: vertical;
          min-height: 76px;
        }

        .app-check {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.14);
          font-size: 13px;
          color: #ffffff;
          cursor: pointer;
        }

        .app-check input {
          width: 17px;
          height: 17px;
          accent-color: #dc2626;
          flex-shrink: 0;
        }

        .app-disclaimer {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 12px;
          background: rgba(220, 38, 38, 0.08);
          border: 1px dashed rgba(255, 255, 255, 0.26);
          font-size: 12px;
          line-height: 1.45;
          color: rgba(255, 255, 255, 0.85);
        }

        .app-disclaimer svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: #ff4d4d;
        }

        .app-submit-btn {
          width: 100%;
          min-height: 48px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 14px;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          color: #ffffff;
          font-size: 14.5px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          cursor: pointer;
          box-shadow: 0 12px 28px rgba(220, 38, 38, 0.35);
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .app-submit-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          filter: brightness(1.08);
        }

        .app-submit-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .app-status-ok,
        .app-status-err {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px 16px;
          border-radius: 14px;
          font-size: 13px;
          line-height: 1.5;
        }

        .app-status-ok {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.45);
          color: #ffffff;
        }

        .app-status-ok svg {
          flex-shrink: 0;
          color: #ff4d4d;
          margin-top: 2px;
        }

        .app-status-ok p {
          margin: 4px 0 0;
        }

        .app-status-err {
          background: rgba(220, 38, 38, 0.22);
          border: 1px solid #ff4d4d;
          color: #ffffff;
        }

        @media (max-width: 900px) {
          .app-modal-card {
            padding: 20px;
            border-radius: 20px;
          }

          .app-benefits-list {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .app-modal-backdrop {
            padding: 0;
            align-items: flex-end;
          }

          .app-modal-card {
            width: 100%;
            max-height: 94dvh;
            border-radius: 22px 22px 0 0;
            padding: 18px 16px 24px;
          }

          .app-role-tabs,
          .app-grid-2 {
            grid-template-columns: 1fr;
          }

          .app-field input,
          .app-field textarea {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}