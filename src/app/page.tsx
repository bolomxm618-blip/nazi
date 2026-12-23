"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, CircleHelp, CreditCard,
  Download, Headphones, KeyRound, Menu, MessageCircle, ShieldCheck,
  ShoppingBag, Sparkles, Star, Users, Zap, X, Wallet, MonitorDown, Gift
} from "lucide-react";
import { products } from "../lib/products";
import { ApplicationsModal, type RoleKey } from "../components/applications-modal";

const faqs = [
  ["¿Cómo puedo comprar?", "Entra a tu cuenta, elige el producto que deseas y sigue los pasos del proceso de pago. Antes de confirmar, revisa la descripción y compatibilidad."],
  ["¿Cuándo recibo mi compra?", "La entrega depende del producto y del sistema de pago. Cuando la compra sea confirmada, recibirás las instrucciones y el acceso por el canal indicado."],
  ["¿Qué métodos de pago aceptan?", "Los métodos disponibles se mostrarán durante el proceso de compra. No introduzcas datos de pago fuera de la página oficial."],
  ["¿Puedo recibir ayuda si tengo problemas?", "Sí. Puedes contactar al equipo mediante los canales oficiales de soporte que se publiquen en esta web."],
  ["¿Puedo solicitar un reembolso?", "Las condiciones de reembolso deben consultarse en la política oficial antes de realizar la compra."],
];

const team = [
  {
    name: "NAZIS OWNER",
    role: "FUNDADOR",
    handle: "@xitermxm_08657",
    color: "gold",
    initials: "N",
    media: "/equipo/xiter.gif",
    whatsapp: "https://wa.me/50372162680",
    discord: "https://discord.com/users/1300163006767955998",
    tiktok: "https://www.tiktok.com/@bolo7_x777?_r=1&_t=ZS-9CEDlmLJ9vU"
  },
  {
    name: "NAZIS SELLER",
    role: "VENDEDOR",
    handle: "@king_david19805",
    color: "red",
    initials: "S",
    media: "/equipo/kung.gif",
    whatsapp: "https://wa.me/593961254039",
    discord: "https://discord.com/users/1369002421166014514",
    tiktok: "https://www.tiktok.com/@kingxit42?_r=1&_t=ZS-9CEDj5d6veJ"
  },
  {
    name: "NAZIS SELLER",
    role: "COLABORADOR",
    handle: "@pepe055139",
    color: "red",
    initials: "S",
    media: "/equipo/pepe.png",
    discord: "https://discord.com/users/1482860748605751417",
    tiktok: "https://www.tiktok.com/@user8tr3yy?_r=1&_t=ZS-9CERHRQgLru"
  },
];

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{subtitle}</p></div>;
}

export default function Home() {
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [applyRole, setApplyRole] = useState<RoleKey>("vendedores");

  const closeMobile = () => setMobileOpen(false);

  return (
    <main>
      <div className="ambient" aria-hidden="true">
        {Array.from({ length: 48 }).map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${(i % 9) * -1.3}s`, animationDuration: `${7 + (i % 8)}s` }} />)}
      </div>

      <header className="topbar">
        <a className="brand" href="#inicio" onClick={closeMobile}><Image className="brand-logo" src="/nazis-cheat-logo.png" alt="Logo oficial NAZIS CHEAT" width={64} height={64} priority /></a>
        <button className="mobile-toggle" aria-label="Abrir menú" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        <nav className={mobileOpen ? "nav nav-open" : "nav"}>
          <a href="#tienda" onClick={closeMobile}>Tienda</a>
          <a href="#como-funciona" onClick={closeMobile}>Cómo funciona</a>
          <a href="#faq" onClick={closeMobile}>Preguntas</a>
          <a href="#guias" onClick={closeMobile}>Guías</a>
          <a href="#afiliados" onClick={closeMobile}>Afiliados</a>
        </nav>
        <div className="nav-actions"><span className="language">🇸🇻 <b>ES</b></span><a className="discord-btn" href="/login"><MessageCircle size={16} />Entrar con Discord</a></div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-pill"><Gift size={16} /> <span>Bienvenido a NAZIS</span><b>·</b> <span>CHEAT</span></div>
        <h1>Tu mercado digital<br />con experiencia <em>premium.</em></h1>
        <p className="hero-lead">Todo lo que necesitas en un solo lugar.</p>
        <p className="hero-copy">Explora productos digitales, compra de forma sencilla y recibe asistencia cuando la necesites. Una experiencia rápida, clara y segura.</p>
        <div className="hero-actions"><a className="btn-primary" href="#tienda"><ShoppingBag size={17} /> Explorar tienda</a><a className="btn-secondary" href="#como-funciona"><CircleHelp size={17} /> Cómo funciona</a></div>
        <div className="payment-note">PAGOS SEGUROS <span>·</span> PROCESO SIMPLE <span>·</span> SOPORTE</div>
        <a className="scroll-cue" href="#resumen"><span>DESCUBRE MÁS</span><i /></a>
      </section>

      <section className="stats section-wrap" id="resumen">
        <div className="stat-card"><span className="icon-box"><Users /></span><div><strong>+<b>81</b></strong><small>Miembros de la comunidad</small></div></div>
        <div className="stat-card"><span className="icon-box"><KeyRound /></span><div><strong>+<b>100K</b></strong><small>Productos digitales</small></div></div>
        <div className="stat-card"><span className="icon-box"><Star /></span><div><strong><b>4.9</b><small>/5</small></strong><small>Experiencia de clientes</small></div></div>
        <div className="stat-card"><span className="icon-box"><Zap /></span><div><strong><b>24/7</b></strong><small>Centro de ayuda</small></div></div>
      </section>

      <section className="delivery section-wrap">
        <div className="delivery-copy"><span className="eyebrow">ASÍ DE FÁCIL</span><h2>Compras simples.<br />Acceso sin complicaciones.</h2><p>Encuentra lo que buscas, completa tu compra y sigue las instrucciones de entrega. Toda la información importante estará disponible para que sepas qué estás comprando.</p><ul className="check-list"><li><Check /> Información clara del producto</li><li><Check /> Instrucciones después de la compra</li><li><Check /> Ayuda mediante canales oficiales</li></ul></div>
        <div className="dashboard-card"><div className="window-bar"><span></span><span></span><span></span><label>NAZIS.CHEAT / dashboard</label><b>● ACTIVO</b></div><div className="dashboard-inner"><span className="status"><Check size={14} /> EJEMPLO DE PANEL</span><div className="dash-product"><div className="dash-avatar" style={{ overflow: "hidden", padding: 0 }}>
          <img
            src="/productos/panelIOS.png"
            alt="Panel iOS"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div><div><b>NAZIS CHEAT</b><small>Licencia activa · 30 días</small></div></div><div className="key-field"><span>PKS0-****</span><KeyRound size={16} /></div><div className="dash-download"><Download size={17} /> Ver instrucciones y detalles</div><p className="dash-foot">Vista ilustrativa del panel de cliente</p></div></div>
      </section>

      <section className="section-wrap how" id="como-funciona">
        <SectionTitle eyebrow="EN TRES PASOS" title="Cómo funciona" subtitle="De explorar a disfrutar, sin complicaciones." />
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><div className="icon-box"><Users /></div><h3>Entra a la comunidad</h3><p>Accede a los canales oficiales y conoce las novedades de NAZIS</p></article>
          <article className="step-card"><span className="step-number">02</span><div className="icon-box"><CreditCard /></div><h3>Elige y compra</h3><p>Revisa los detalles, compatibilidad y precio antes de confirmar tu pedido.</p></article>
          <article className="step-card"><span className="step-number">03</span><div className="icon-box"><Download /></div><h3>Recibe instrucciones</h3><p>Consulta la información de entrega y sigue los pasos indicados para tu producto.</p></article>
        </div>
      </section>

      <section className="section-wrap benefits">
        <SectionTitle eyebrow="VENTAJAS" title="¿Por qué elegir NAZIS?" subtitle="Una plataforma pensada para que comprar productos digitales sea más sencillo." />
        <div className="benefit-grid">
          <article><div className="icon-box"><ShieldCheck /></div><h3>Proceso transparente</h3><p>Detalles y condiciones visibles antes de realizar tu compra.</p></article>
          <article><div className="icon-box"><Zap /></div><h3>Entrega organizada</h3><p>Información de acceso e instrucciones en un mismo flujo.</p></article>
          <article><div className="icon-box"><Headphones /></div><h3>Soporte humano</h3><p>Canales de contacto para resolver dudas y recibir orientación.</p></article>
          <article><div className="icon-box"><MonitorDown /></div><h3>Guías y recursos</h3><p>Material de ayuda para entender cómo utilizar tus productos.</p></article>
          <article><div className="icon-box"><Wallet /></div><h3>Opciones de pago</h3><p>Consulta los métodos disponibles al momento de comprar.</p></article>
          <article><div className="icon-box"><Sparkles /></div><h3>Todo en un lugar</h3><p>Catálogo, novedades y recursos reunidos en NAZIS</p></article>
        </div>
      </section>

      <section className="section-wrap store" id="tienda">
        <SectionTitle eyebrow="CATÁLOGO NAZIS" title="Productos destacados" subtitle="Descubre algunos de los productos disponibles en nuestra tienda." />
        <div className="product-grid">
          {products.map((p) => <article className="product-card" key={p.name}>
            <div className={`product-art art-${p.tone}`}>
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  display: "block",
                  borderRadius: "10px"
                }}
              />
              <span className="art-kicker"></span>
              <span className="art-tag">{p.label}</span>
              <small>EXPERIENCIA DIGITAL</small>
            </div>
            <div className="product-info"><span className="product-category">{p.tag}</span><h3>{p.name}</h3><p>{p.desc}</p><span className="delivery-tag"><Zap size={13} /> Información de entrega</span><div className="product-bottom"><div><small>DESDE</small><strong>${Math.min(...p.plans.map((plan) => plan.price))} <small>USD</small></strong></div><a href={`/producto/${p.slug}`} className="view-btn">Ver <ArrowUpRight size={15} /></a></div></div>
          </article>)}
        </div>
        <div className="center">
          <a
            href="https://discord.gg/GrRNKfFp8E"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Ver catálogo completo <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="payments section-wrap">
        <SectionTitle eyebrow="PAGOS" title="Métodos de pago" subtitle="Consulta los métodos disponibles al momento de realizar tu pedido." />
        <div className="payment-logos">
          <b className="pay-pill"><svg width="16" height="16" viewBox="0 0 24 24" fill="#0070BA" aria-hidden="true"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.77.77 0 0 1 .758-.641h6.682c2.222 0 3.776.484 4.62 1.44.787.89 1.007 2.133.655 3.696-.024.11-.052.222-.084.337-.794 2.86-2.927 4.311-6.338 4.311H9.52a.77.77 0 0 0-.758.641l-.928 5.887a.641.641 0 0 1-.633.541l-.125.405z" /></svg>PAYPAL</b>
          <b className="pay-pill"><svg width="16" height="16" viewBox="0 0 24 24" fill="#F0B90B" aria-hidden="true"><path d="M12 2L7.7 6.3l1.9 1.9L12 5.8l2.4 2.4 1.9-1.9L12 2zm-6.3 6.3L3.8 10.2 5.7 12l-1.9 1.9 1.9 1.9L9.5 12 5.7 8.3zm12.6 0L14.5 12l3.8 3.8 1.9-1.9L18.3 12l1.9-1.8-1.9-1.9zM12 9.5L9.5 12 12 14.5 14.5 12 12 9.5zm0 8.7l-2.4-2.4-1.9 1.9L12 22l4.3-4.3-1.9-1.9L12 18.2z" /></svg>BINANCE</b>
          <b className="pay-pill"><svg width="16" height="16" viewBox="0 0 24 24" fill="#6D1ED4" aria-hidden="true"><path d="M13.56 3H10.9v2.18H6.5v2.7h7.36L6.3 16.55v2.27h4.6V21h2.66v-2.18h4.14v-2.7h-7.3l7.5-8.65V5.18h-4.34V3z" /></svg>ZELLE</b>
          <b className="pay-pill"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff4d6d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18" /><path d="M7 15h4" /></svg>TRANSFERENCIAS OXXO</b>
          <span>·</span>
          <small>PROCESO SEGURO</small>
        </div>

        <div className="payment-grid">
          <article>
            <div className="pay-icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#0070BA" aria-hidden="true">
                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.77.77 0 0 1 .758-.641h6.682c2.222 0 3.776.484 4.62 1.44.787.89 1.007 2.133.655 3.696-.024.11-.052.222-.084.337-.794 2.86-2.927 4.311-6.338 4.311H9.52a.77.77 0 0 0-.758.641l-.928 5.887a.641.641 0 0 1-.633.541l-.125.405z" />
              </svg>
            </div>
            <h3>PayPal</h3>
            <p>Pago rápido y protegido desde tu cuenta PayPal.</p>
          </article>

          <article>
            <div className="pay-icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#F0B90B" aria-hidden="true">
                <path d="M12 2L7.7 6.3l1.9 1.9L12 5.8l2.4 2.4 1.9-1.9L12 2zm-6.3 6.3L3.8 10.2 5.7 12l-1.9 1.9 1.9 1.9L9.5 12 5.7 8.3zm12.6 0L14.5 12l3.8 3.8 1.9-1.9L18.3 12l1.9-1.8-1.9-1.9zM12 9.5L9.5 12 12 14.5 14.5 12 12 9.5zm0 8.7l-2.4-2.4-1.9 1.9L12 22l4.3-4.3-1.9-1.9L12 18.2z" />
              </svg>
            </div>
            <h3>Binance</h3>
            <p>Envíos en USDT / cripto con confirmación ágil.</p>
          </article>

          <article>
            <div className="pay-icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#6D1ED4" aria-hidden="true">
                <path d="M13.56 3H10.9v2.18H6.5v2.7h7.36L6.3 16.55v2.27h4.6V21h2.66v-2.18h4.14v-2.7h-7.3l7.5-8.65V5.18h-4.34V3z" />
              </svg>
            </div>
            <h3>Zelle</h3>
            <p>Transferencia directa sin comisiones en USD.</p>
          </article>

          <article>
            <div className="pay-icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff4d6d" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 10h18" />
                <path d="M7 15h4" />
              </svg>
            </div>
            <h3>Transferencias OXXO</h3>
            <p>Depósito y transferencia según disponibilidad regional.</p>
          </article>
        </div>
      </section>

      <section className="section-wrap reviews">
        <SectionTitle eyebrow="COMUNIDAD" title="La experiencia NAZIS" subtitle="Queremos que cada compra sea clara y sencilla." />
        <div className="review-summary"><div><strong>4.9<span>/5</span></strong><div className="stars">★★★★★</div><small>Espacio para reseñas verificadas</small></div><div className="review-bars">{[92,5,1,1,1].map((n,i)=><div className="bar-row" key={i}><span>{5-i} estrellas</span><i><b style={{width:`${n}%`}} /></i><small>{n}%</small></div>)}</div></div>
        <p className="review-disclaimer">Las reseñas y calificaciones reales se mostrarán aquí cuando estén conectadas a tu sistema de opiniones.</p>
      </section>

      <section className="section-wrap team-section nazis-team-section" id="contacto">
        <SectionTitle eyebrow="CONTACTO OFICIAL" title="Equipo NAZIS" subtitle="Contacta directamente con nuestros representantes oficiales." />

        <div className="nazis-team-grid">
          {team.map((person) => (
            <article className={`nazis-member-card nazis-card-${person.color}`} key={person.name}>
              <span className="nazis-member-role">{person.role}</span>

              <div className="nazis-member-avatar">
                <span className="nazis-avatar-fallback">{person.initials}</span>
                <img
                  src={person.media}
                  alt={`Foto de ${person.name}`}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span className="nazis-verified" aria-label="Miembro del equipo">✓</span>
              </div>

              <h3>{person.name}</h3>
              <span className="nazis-member-title">{person.role}</span>
              <p className="nazis-member-handle">{person.handle}</p>

              <div className="nazis-member-actions">
                <a
                  href={person.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nazis-whatsapp-button"
                >
                  <MessageCircle size={19} />
                  WhatsApp
                  <ArrowUpRight size={16} />
                </a>

                <div className="nazis-social-buttons">
                  <a
                    href={person.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nazis-social-button"
                    aria-label={`Abrir Discord de ${person.name}`}
                    title="Discord"
                  >
                    <img src="/iconos/discord.svg" alt="" />
                    <span>Discord</span>
                  </a>

                  {person.tiktok ? (
                    <a
                      href={person.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nazis-social-button"
                      aria-label={`Abrir TikTok de ${person.name}`}
                      title="TikTok"
                    >
                      <img src="/iconos/tiktok.svg" alt="" />
                      <span>TikTok</span>
                    </a>
                  ) : (
                    <span
                      className="nazis-social-button nazis-social-disabled"
                      aria-label="Añade el enlace de TikTok en const team"
                      title="Agrega el enlace de TikTok en const team"
                    >
                      <img src="/iconos/tiktok.svg" alt="" />
                      <span>TikTok</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="affiliate section-wrap" id="afiliados">
        <div className="affiliate-panel">
          <div>
            <span className="eyebrow">PROGRAMA DE AFILIADOS</span>
            <h2>Comparte NAZIS<br /><em>Crece con nosotros.</em></h2>
            <p>Invita a nuevas personas a conocer la plataforma o postúlate como inversor, vendedor o soporte.</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setApplyRole("inversores");
                setApplyOpen(true);
              }}
            >
              Quiero ser afiliado <ArrowRight size={16} />
            </button>
          </div>
          <div className="affiliate-steps">
            <div><span>01</span><b>Regístrate</b><small>Solicita acceso al programa.</small></div>
            <div><span>02</span><b>Comparte</b><small>Difunde tu enlace personal.</small></div>
            <div><span>03</span><b>Obtén beneficios</b><small>Consulta tus resultados y pagos.</small></div>
          </div>
        </div>
      </section>

      <section className="section-wrap guides" id="guias"><SectionTitle eyebrow="CENTRO DE AYUDA" title="Guías y documentación" subtitle="Encuentra información útil antes y después de tu compra." /><div className="guide-card"><div className="icon-box"><MonitorDown /></div><div><h3>Guías paso a paso</h3><p>Instrucciones, preguntas frecuentes y recursos de soporte para clientes.</p></div><a href="#faq" className="view-btn">Consultar <ArrowRight size={15} /></a></div></section>

      <section className="section-wrap faq" id="faq"><SectionTitle eyebrow="¿NECESITAS AYUDA?" title="Preguntas frecuentes" subtitle="Respuestas a las dudas más comunes." /><div className="faq-list">{faqs.map(([q,a],i)=><article className={faqOpen===i?"faq-item active":"faq-item"} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)}><span>{q}</span><ChevronDown size={18} /></button>{faqOpen===i&&<p>{a}</p>}</article>)}</div></section>

      <section className="final-cta section-wrap"><span className="eyebrow">TU SIGUIENTE NIVEL COMIENZA AQUÍ</span><h2>¿Listo para entrar<br />a <em>NAZIS?</em></h2><p>Explora el catálogo y descubre todo lo que tenemos preparado.</p><a href="#tienda" className="btn-primary"><ShoppingBag size={17} /> Explorar tienda</a></section>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="#inicio">
              <Image
                className="brand-logo"
                src="/nazis-cheat-logo.png"
                alt="Logo oficial NAZIS CHEAT"
                width={52}
                height={52}
              />
              <span>NAZIS<span className="brand-dot">.</span><small>DIGITAL MARKETPLACE</small></span>
            </a>
            <p>Tu mercado digital. Productos, recursos y comunidad en un solo lugar.</p>
          </div>
          <div><b>PLATAFORMA</b><a href="#tienda">Tienda</a><a href="#como-funciona">Cómo funciona</a><a href="#contacto">Mi cuenta</a><a href="#guias">Documentación</a></div>
          <div><b>COMUNIDAD</b><a href="#afiliados">Afiliados</a><a href="#patrocinadores">Patrocinadores</a><a href="#contacto">Soporte</a><a href="#faq">Preguntas frecuentes</a></div>
          <div><b>LEGAL</b><a href="#legal">Términos</a><a href="#legal">Privacidad</a><a href="#legal">Reembolsos</a><a href="#legal">Cookies</a></div>
        </div>
        <div className="footer-bottom" id="legal"><span>© {new Date().getFullYear()} NAZIS Todos los derechos reservados.</span><span>Hecho para la comunidad <b>♥</b></span><span className="system-status"><i /> Sistema informativo</span></div>
      </footer>

      <ApplicationsModal open={applyOpen} initialRole={applyRole} onClose={() => setApplyOpen(false)} />

      <style jsx global>{`
        .footer-brand .brand-logo {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .pay-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .pay-icon-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          margin: 0 auto 10px;
          border-radius: 12px;
          background: rgba(255, 255, 255, .05);
          border: 1px solid rgba(255, 255, 255, .1);
        }

        .nazis-team-section {
          position: relative;
          isolation: isolate;
        }

        .nazis-team-grid {
          width: min(100%, 1120px);
          margin: 42px auto 0;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 340px));
          justify-content: center;
          gap: 24px;
          align-items: stretch;
        }

        .nazis-member-card {
          --member-accent: #e5b934;
          --member-glow: rgba(229, 185, 52, .18);
          position: relative;
          min-height: 430px;
          padding: 28px 25px 24px;
          overflow: hidden;
          border: 1px solid color-mix(in srgb, var(--member-accent) 42%, transparent);
          border-radius: 24px;
          background:
            radial-gradient(circle at 10% 0%, var(--member-glow), transparent 48%),
            linear-gradient(145deg, rgba(25, 23, 23, .98), rgba(10, 10, 13, .98) 66%);
          box-shadow: 0 18px 50px rgba(0, 0, 0, .28), inset 0 1px 0 rgba(255, 255, 255, .045);
          transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
        }

        .nazis-card-red {
          --member-accent: #a42cff;
          --member-glow: rgba(164, 44, 255, .2);
        }

        .nazis-member-card:hover {
          transform: translateY(-7px);
          border-color: var(--member-accent);
          box-shadow: 0 22px 56px var(--member-glow), 0 12px 30px rgba(0, 0, 0, .34);
        }

        .nazis-member-role {
          position: absolute;
          top: 22px;
          right: 22px;
          padding: 7px 13px;
          border-radius: 999px;
          background: var(--member-accent);
          color: #fff;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .09em;
        }

        .nazis-member-avatar {
          position: relative;
          width: 112px;
          height: 112px;
          margin: 4px 0 23px;
          border: 2px solid var(--member-accent);
          border-radius: 50%;
          background: #09090c;
          box-shadow: 0 0 0 6px var(--member-glow), 0 0 28px var(--member-glow);
        }

        .nazis-member-avatar img,
        .nazis-avatar-fallback {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }

        .nazis-member-avatar img {
          z-index: 1;
          object-fit: cover;
        }

        .nazis-avatar-fallback {
          display: grid;
          place-items: center;
          color: #fff;
          font-size: 42px;
          font-weight: 900;
          background: radial-gradient(circle at 30% 20%, var(--member-glow), #101014 72%);
        }

        .nazis-verified {
          position: absolute;
          z-index: 2;
          right: -7px;
          bottom: 0;
          display: grid;
          place-items: center;
          width: 31px;
          height: 31px;
          border: 3px solid #111;
          border-radius: 50%;
          background: var(--member-accent);
          color: #101014;
          font-size: 17px;
          font-weight: 1000;
          box-shadow: 0 4px 14px var(--member-glow);
        }

        .nazis-member-card h3 {
          margin: 0 0 7px;
          color: #fff;
          font-size: clamp(20px, 2vw, 25px);
          font-weight: 900;
          letter-spacing: -.035em;
        }

        .nazis-member-title {
          display: inline-block;
          color: var(--member-accent);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .17em;
        }

        .nazis-member-handle {
          margin: 13px 0 28px;
          color: #a5a5ad;
          font-size: 13px;
        }

        .nazis-member-actions {
          display: grid;
          gap: 11px;
          margin-top: auto;
        }

        .nazis-whatsapp-button {
          min-height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px 17px;
          border: 1px solid var(--member-accent);
          border-radius: 13px;
          background: var(--member-accent);
          color: #fff !important;
          font-size: 14px;
          font-weight: 900;
          text-decoration: none !important;
          transition: filter .2s ease, transform .2s ease;
        }

        .nazis-whatsapp-button:hover {
          filter: brightness(1.12);
          transform: translateY(-2px);
        }

        .nazis-social-buttons {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        .nazis-social-button {
          min-height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 9px 10px;
          border: 1px solid rgba(255, 255, 255, .13);
          border-radius: 12px;
          background: rgba(255, 255, 255, .045);
          color: #f5f5f7 !important;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none !important;
          transition: border-color .2s ease, background .2s ease, transform .2s ease;
        }

        .nazis-social-button:hover {
          transform: translateY(-2px);
          border-color: var(--member-accent);
          background: var(--member-glow);
        }

        .nazis-social-button img {
          width: 19px;
          height: 19px;
          object-fit: contain;
        }

        .nazis-social-disabled {
          cursor: not-allowed;
          opacity: .58;
        }

        @media (max-width: 600px) {
          .nazis-team-grid {
            gap: 16px;
            margin-top: 28px;
          }

          .nazis-member-card {
            min-height: 0;
            padding: 24px 20px 20px;
          }

          .nazis-member-avatar {
            width: 96px;
            height: 96px;
          }
        }
      `}</style>
    </main>
  );
}