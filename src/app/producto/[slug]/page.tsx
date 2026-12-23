"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, Headphones, LockKeyhole, MessageCircle, Minus, Plus, ShieldCheck, Star, Zap } from "lucide-react";
import { products } from "../../../lib/products";
import styles from "./ProductPage.module.css";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const product = products.find((item) => item.slug === slug);
  const [planSelection, setPlanSelection] = useState<{ slug: string; planId: string } | null>(null);
  const selectedPlanId = planSelection && planSelection.slug === slug ? planSelection.planId : product?.plans[0]?.id ?? "";
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "faq">("description");

  const selectedPlan = product?.plans.find((plan) => plan.id === selectedPlanId) ?? product?.plans[0];
  const total = useMemo(
    () => (selectedPlan ? Math.round(selectedPlan.price * 100) * quantity / 100 : 0),
    [selectedPlan, quantity]
  );

  if (!product || !selectedPlan) {
    return (
      <main className={styles.page}>
        <div className={styles.notFound}>
          <h1>Producto no encontrado</h1>
          <p>Este producto no está disponible o el enlace cambió.</p>
          <Link href="/#tienda" className={styles.secondaryButton}>Volver a la tienda</Link>
        </div>
      </main>
    );
  }

  const planDetails = selectedPlan.description ? ` (${selectedPlan.description})` : "";
  const whatsappMessage = `Hola, quiero consultar una compra:\nProducto: ${product.name}\nPlan: ${selectedPlan.name}${planDetails}\nCantidad: ${quantity}\nTotal mostrado: $${total.toFixed(2)} USD`;
  const whatsappUrl = `https://wa.me/50372162680?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><span className={styles.brandMark}><img src="/nazis-cheat-logo.png" alt="Logo" style={{ width: 28, height: 28, objectFit: "contain", borderRadius: 6 }} /></span><span>NAZIS<small>CHEAT</small></span></Link>
        <div className={styles.headerActions}>
          <span className={styles.language}>🇸🇻 ES</span>
          <a href="https://discord.gg/GrRNKfFp8E" target="_blank" rel="noreferrer" className={styles.discordButton}>Entrar con Discord <ArrowUpRight size={15}/></a>
        </div>
      </header>

      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
          <Link href="/#tienda" className={styles.back}><ArrowLeft size={16}/> Tienda</Link>
          {product.tag ? <><span>›</span><span>{product.tag}</span></> : null}<span>›</span><strong>{product.name}</strong>
        </nav>

        <div className={styles.layout}>
          <section className={styles.mainColumn}>
            <div className={styles.heroImageWrap}>
              {/* Las imágenes del catálogo viven en public/productos. */}
              {product.image ? <img src={product.image} alt={product.name} className={styles.heroImage}/> : null}
            </div>

            <div className={styles.productMeta}>
              {product.tag ? <span className={styles.categoryPill}>{product.tag}</span> : null}
              <span className={styles.statusPill}><i/> Disponible para consulta</span>
            </div>
            <h1 className={styles.title}>{product.name}</h1>
            {product.desc ? <p className={styles.description}>{product.desc}</p> : null}

            <div className={styles.metrics}>
              <div className={styles.metricStars}><span aria-label="Sin calificaciones">☆☆☆☆☆</span><b>Sin reseñas</b></div>
              <div className={styles.metricDivider}/>
              <div className={styles.metricSales}><ShieldCheck size={17}/> <b>Compras verificadas</b><small>Se mostrarán al conectar el registro de pedidos</small></div>
            </div>

            <div className={styles.featureStrip}>
              <div><span><ShieldCheck size={17}/></span><b>Información clara</b><small>Detalles del producto</small></div>
              <div><span><Zap size={17}/></span><b>Entrega digital</b><small>Según condiciones</small></div>
              <div><span><Headphones size={17}/></span><b>Soporte</b><small>Canales oficiales</small></div>
              <div><span><LockKeyhole size={17}/></span><b>Compra informada</b><small>Revisa antes de pedir</small></div>
            </div>

            <div className={styles.tabs}>
              <button className={activeTab === "description" ? styles.activeTab : ""} onClick={() => setActiveTab("description")}>Descripción</button>
              <button className={activeTab === "faq" ? styles.activeTab : ""} onClick={() => setActiveTab("faq")}>FAQ</button>
            </div>
            {activeTab === "description" ? (
              <section className={styles.infoCard}>
                <h2><span>≡</span> Descripción del producto</h2>
                {product.desc ? <p>{product.desc}</p> : null}
                {product.desc ? <div className={styles.infoNote}><Check size={16}/> Consulta compatibilidad y condiciones antes de completar el pedido.</div> : null}
              </section>
            ) : (
              <section className={styles.infoCard}>
                <h2><span>?</span> Preguntas frecuentes</h2>
                <details><summary>¿Cómo solicito este producto? <ChevronDown size={16}/></summary><p>Selecciona la modalidad y cantidad, y utiliza el botón de WhatsApp para enviar una consulta con el resumen del pedido.</p></details>
                <details><summary>¿Cuándo se entrega? <ChevronDown size={16}/></summary><p>La entrega y sus condiciones deben confirmarse con el equipo antes del pago.</p></details>
                <details><summary>¿Dónde puedo pedir soporte? <ChevronDown size={16}/></summary><p>Puedes contactar al equipo desde los canales oficiales de NAZIS.</p></details>
              </section>
            )}

            <section className={styles.reviewsCard}>
              <div className={styles.reviewsHeading}><span><Star size={17}/></span><div><h2>Reseñas de clientes</h2><p>Opiniones verificadas de quienes lo compraron</p></div></div>
              <div className={styles.emptyReviews}><div className={styles.emptyStars}>☆☆☆☆☆</div><strong>Aún no hay reseñas</strong><p>Las reseñas aparecerán aquí cuando conectemos el sistema de opiniones y compras verificadas.</p></div>
            </section>
          </section>

          <aside className={styles.orderPanel}>
            <div className={styles.panelEyebrow}><span>✦</span> ELIGE TU MODALIDAD</div>
            {product.plans.map((plan) => (
              <label key={plan.id} className={`${styles.planOption} ${selectedPlanId === plan.id ? styles.selectedPlan : ""}`}>
                <input type="radio" name="plan" value={plan.id} checked={selectedPlanId === plan.id} onChange={() => setPlanSelection({ slug, planId: plan.id })}/>
                <span className={styles.radioDot}/>
                <span className={styles.planText}><b>{plan.name}</b>{plan.description ? <small>{plan.description}</small> : null}</span>
                <strong>${plan.price.toFixed(2)}</strong>
              </label>
            ))}

            <div className={styles.quantityRow}>
              <div><b>Cantidad</b><small>Selecciona cuántas unidades necesitas</small></div>
              <div className={styles.quantityControl}>
                <button type="button" aria-label="Disminuir cantidad" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15}/></button>
                <output>{quantity}</output>
                <button type="button" aria-label="Aumentar cantidad" onClick={() => setQuantity((value) => Math.min(20, value + 1))}><Plus size={15}/></button>
              </div>
            </div>

            <div className={styles.priceBox}>
              <small>Total de la selección</small>
              <div><strong>${total.toFixed(2)}</strong><span>USD</span></div>
              <p>${selectedPlan.price.toFixed(2)} × {quantity} {quantity === 1 ? "unidad" : "unidades"}</p>
            </div>

            <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.buyButton}><MessageCircle size={17}/> Consultar pedido por WhatsApp</a>
            <p className={styles.paymentNote}><LockKeyhole size={13}/> Este botón envía una consulta; todavía no procesa pagos en línea.</p>

            <div className={styles.trustGrid}>
              <div><span><ShieldCheck size={17}/></span><b>Compra informada</b><small>Condiciones claras</small></div>
              <div><span><Zap size={17}/></span><b>Atención directa</b><small>Por WhatsApp</small></div>
              <div><span><Headphones size={17}/></span><b>Soporte</b><small>Canales oficiales</small></div>
            </div>
            <div className={styles.shareRow}><span>Compartir</span><button type="button" onClick={() => navigator.clipboard?.writeText(window.location.href)} title="Copiar enlace">⛓</button><a href={`https://wa.me/?text=${encodeURIComponent(product.name + " " + (typeof window !== "undefined" ? window.location.href : ""))}`} target="_blank" rel="noreferrer" title="Compartir por WhatsApp">◉</a></div>
            <p className={styles.updated}>Los precios y modalidades deben confirmarse antes de pagar.</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
