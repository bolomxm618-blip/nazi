"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CreditCard,
  KeyRound,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
  Wallet,
  Copy,
  Check,
  Radio,
  Download,
  Gift,
  History,
  User,
  LifeBuoy,
  Ticket,
  Users,
  MessageSquare,
  BookOpen,
  Repeat,
  Sparkles,
  Search,
} from "lucide-react";
import { supabase } from "../../lib/supabase";
import LogoutButton from "./logout-button";
import styles from "./dashboard.module.css";

type ProductStatus = {
  id: string;
  name: string;
  slug: string;
  status: string;
  version: string | null;
  price?: number | null;
  image_url?: string | null;
  category?: string | null;
  duration?: string | null;
  updated_at: string;
};

type Order = {
  id: string;
  product_name: string;
  amount: number;
  status: string;
  created_at: string;
};

type License = {
  id: string;
  product_name: string;
  license_key: string;
  status: string;
  expires_at: string | null;
};

type TabId =
  | "overview"
  | "shop"
  | "subscriptions"
  | "licenses"
  | "downloads"
  | "mystery"
  | "history"
  | "profile"
  | "support"
  | "promo"
  | "affiliates"
  | "community"
  | "status"
  | "docs";

type Props = {
  user: {
    name: string;
    email: string | null;
    image: string | null;
  };
  initialBalance: number;
  initialStatuses: ProductStatus[];
  initialOrders: Order[];
  initialLicenses: License[];
};

const DAILY_BONUS_AMOUNT = 0.05;

const DEFAULT_PRODUCTS: ProductStatus[] = [
  {
    id: "default-panel-basic",
    name: "Panel Basic",
    slug: "panel-basic",
    status: "online",
    version: "v1.0",
    price: 5,
    category: "Panel",
    duration: "7 días",
    image_url: "/productos/MENUVISUAL.png",
    updated_at: new Date(0).toISOString(),
  },
  {
    id: "default-panel-supreme",
    name: "Panel Supreme",
    slug: "panel-supreme",
    status: "online",
    version: "v1.0",
    price: 8,
    category: "Panel",
    duration: "30 días",
    image_url: "/productos/panelIOS.png",
    updated_at: new Date(0).toISOString(),
  },
  {
    id: "default-panel-complex",
    name: "Panel Complex",
    slug: "panel-complex",
    status: "online",
    version: "v1.0",
    price: 12,
    category: "Panel",
    duration: "30 días",
    image_url: "/productos/mobilador.png",
    updated_at: new Date(0).toISOString(),
  },
  {
    id: "default-bypass-uid",
    name: "Bypass UID",
    slug: "bypass-uid",
    status: "online",
    version: "v1.0",
    price: 10,
    category: "Bypass",
    duration: "7 días",
    image_url: "/productos/bypass.png",
    updated_at: new Date(0).toISOString(),
  },
  {
    id: "default-olograma-android",
    name: "Olograma Android",
    slug: "olograma-android",
    status: "online",
    version: "v1.0",
    price: 9,
    category: "Android",
    duration: "30 días",
    image_url: "/productos/Olograma%20Android.png",
    updated_at: new Date(0).toISOString(),
  },
  {
    id: "default-panel-ios",
    name: "Panel iOS",
    slug: "panel-ios",
    status: "online",
    version: "v1.0",
    price: 15,
    category: "iOS",
    duration: "30 días",
    image_url: "/productos/panelIOS.png",
    updated_at: new Date(0).toISOString(),
  },
];

const NAV_ITEMS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Resumen", icon: LayoutDashboard },
  { id: "shop", label: "Tienda FF", icon: ShoppingBag },
  { id: "subscriptions", label: "Suscripciones", icon: Repeat },
  { id: "licenses", label: "Licencias", icon: KeyRound },
  { id: "downloads", label: "Descargas", icon: Download },
  { id: "mystery", label: "Mystery Box", icon: Gift },
  { id: "history", label: "Historial", icon: History },
  { id: "profile", label: "Mi perfil", icon: User },
  { id: "support", label: "Soporte", icon: LifeBuoy },
  { id: "promo", label: "Códigos promo", icon: Ticket },
  { id: "affiliates", label: "Afiliados", icon: Users },
  { id: "community", label: "Comunidad", icon: MessageSquare },
  { id: "status", label: "Estado", icon: Activity },
  { id: "docs", label: "Documentación", icon: BookOpen },
];

const btnPrimary: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "10px 16px",
  borderRadius: 10,
  border: "1px solid rgba(239, 68, 68, 0.65)",
  background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
  color: "#fff",
  fontWeight: 700,
  fontSize: 13,
  cursor: "pointer",
  boxShadow: "0 6px 18px rgba(220, 38, 38, 0.28)",
  transition: "transform 0.14s ease, opacity 0.14s ease",
};

const btnDisabled: React.CSSProperties = {
  ...btnPrimary,
  opacity: 0.55,
  cursor: "not-allowed",
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.16)",
  boxShadow: "none",
};

function resolveProductImage(product: ProductStatus): string {
  if (product.image_url && product.image_url.trim()) return product.image_url;
  const key = `${product.slug} ${product.name}`.toLowerCase();
  if (key.includes("bypass")) return "/productos/bypass.png";
  if (key.includes("menu") || key.includes("basic")) return "/productos/MENUVISUAL.png";
  if (key.includes("mobilador") || key.includes("complex")) return "/productos/mobilador.png";
  if (key.includes("olograma") || key.includes("android")) return "/productos/Olograma%20Android.png";
  if (key.includes("ios") || key.includes("supreme")) return "/productos/panelIOS.png";
  if (key.includes("optim") || key.includes("boost")) return "/productos/Optimización.png";
  return "/nazis-cheat-logo.png";
}

export default function DashboardLive({
  user,
  initialBalance,
  initialStatuses,
  initialOrders,
  initialLicenses,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [logoError, setLogoError] = useState(false);

  const [balance, setBalance] = useState(Number(initialBalance || 0));
  const [statuses, setStatuses] = useState<ProductStatus[]>(initialStatuses);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [licenses, setLicenses] = useState<License[]>(initialLicenses);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveConnected, setLiveConnected] = useState(false);

  const [bonusClaimedToday, setBonusClaimedToday] = useState(false);
  const [claimingBonus, setClaimingBonus] = useState(false);
  const [buyingId, setBuyingId] = useState<string | null>(null);

  const [searchFF, setSearchFF] = useState("");
  const [filterCat, setFilterCat] = useState<string>("Todos");

  const [redeemKey, setRedeemKey] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [mysteryReward, setMysteryReward] = useState<string | null>(null);
  const [spinningBox, setSpinningBox] = useState(false);
  const [ticketSubject, setTicketSubject] = useState("");
  const [tickets, setTickets] = useState([
    { id: "TCK-104", subject: "Reset de HWID inicial", status: "Resuelto" },
  ]);

  const todayKey = useMemo(() => {
    const d = new Date();
    return `nazis_bonus_${user.email || user.name}_${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }, [user.email, user.name]);

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem(todayKey) === "1") {
      setBonusClaimedToday(true);
    }
  }, [todayKey]);

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    const channel = client
      .channel("nazis-dashboard-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "product_status" }, (payload) => {
        if (payload.eventType === "UPDATE" || payload.eventType === "INSERT") {
          const next = payload.new as ProductStatus;
          setStatuses((prev) =>
            prev.some((p) => p.id === next.id) ? prev.map((p) => (p.id === next.id ? next : p)) : [...prev, next]
          );
        } else if (payload.eventType === "DELETE") {
          setStatuses((prev) => prev.filter((p) => p.id !== (payload.old as { id: string }).id));
        }
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, (payload) => {
        const row = payload.new as Order & { user_email?: string };
        if (user.email && row?.user_email && row.user_email !== user.email) return;
        if (payload.eventType === "INSERT") setOrders((prev) => [row, ...prev]);
        else if (payload.eventType === "UPDATE") setOrders((prev) => prev.map((o) => (o.id === row.id ? row : o)));
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "licenses" }, (payload) => {
        const row = payload.new as License & { user_email?: string };
        if (user.email && row?.user_email && row.user_email !== user.email) return;
        if (payload.eventType === "INSERT") setLicenses((prev) => [row, ...prev]);
        else if (payload.eventType === "UPDATE") setLicenses((prev) => prev.map((l) => (l.id === row.id ? row : l)));
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "profiles" }, (payload) => {
        const row = payload.new as { email?: string; balance?: number };
        if (user.email && row.email === user.email && typeof row.balance === "number") {
          setBalance(Number(row.balance));
        }
      })
      .subscribe((status) => setLiveConnected(status === "SUBSCRIBED"));

    return () => {
      client.removeChannel(channel);
    };
  }, [user.email]);

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    let active = true;
    client
      .from("product_status")
      .select("id,name,slug,status,version,price,image_url,category,duration,updated_at")
      .order("name", { ascending: true })
      .then(({ data, error }) => {
        if (!active || error || !data || data.length === 0) return;
        setStatuses(data as ProductStatus[]);
      });

    return () => {
      active = false;
    };
  }, []);

  const catalog = statuses.length > 0 ? statuses : DEFAULT_PRODUCTS;

  const notify = (text: string, type: "ok" | "err" = "ok") => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 3200);
  };

  const handleClaimDailyBonus = async () => {
    if (bonusClaimedToday || claimingBonus) return;
    setClaimingBonus(true);

    try {
      if (supabase && user.email) {
        const { data, error } = await supabase.rpc("claim_daily_bonus", { p_email: user.email });
        if (!error && data && typeof data === "object") {
          const res = data as { ok?: boolean; balance?: number; error?: string };
          if (!res.ok) {
            setBonusClaimedToday(true);
            localStorage.setItem(todayKey, "1");
            notify(res.error || "Ya reclamaste tu bono hoy.", "err");
            return;
          }
          if (typeof res.balance === "number") setBalance(Number(res.balance));
          else setBalance((b) => Number((b + DAILY_BONUS_AMOUNT).toFixed(2)));
          setBonusClaimedToday(true);
          localStorage.setItem(todayKey, "1");
          notify("+$0.05 USD acreditados a tu saldo.");
          return;
        }
      }

      setBalance((b) => Number((b + DAILY_BONUS_AMOUNT).toFixed(2)));
      setBonusClaimedToday(true);
      localStorage.setItem(todayKey, "1");
      notify("+$0.05 USD acreditados (modo local; ejecuta el SQL para persistir en Supabase).");
    } finally {
      setClaimingBonus(false);
    }
  };

  const handleBuyProduct = async (product: ProductStatus) => {
    const price = Number(product.price ?? 0);
    if (buyingId) return;
    if (price <= 0) {
      notify("Este producto aún no tiene precio configurado en Supabase.", "err");
      return;
    }
    if (balance < price) {
      notify(`Te faltan $${(price - balance).toFixed(2)} USD. Reclama tu bono diario o recarga saldo.`, "err");
      return;
    }

    setBuyingId(product.id);
    try {
      if (supabase && user.email) {
        const { data, error } = await supabase.rpc("purchase_with_balance", {
          p_email: user.email,
          p_product_name: product.name,
          p_amount: price,
        });
        if (!error && data && typeof data === "object") {
          const res = data as { ok?: boolean; balance?: number; license_key?: string; error?: string };
          if (!res.ok) {
            notify(res.error || "No se pudo completar la compra.", "err");
            return;
          }
          if (typeof res.balance === "number") setBalance(Number(res.balance));
          if (res.license_key) {
            setLicenses((prev) => [
              {
                id: `lic-${Date.now()}`,
                product_name: product.name,
                license_key: res.license_key!,
                status: "active",
                expires_at: null,
              },
              ...prev,
            ]);
          }
          setOrders((prev) => [
            {
              id: `ord-${Date.now()}`,
              product_name: product.name,
              amount: price,
              status: "completed",
              created_at: new Date().toISOString(),
            },
            ...prev,
          ]);
          notify(`Compraste ${product.name} por $${price.toFixed(2)} USD. Licencia lista.`);
          return;
        }
      }

      const nextBal = Number((balance - price).toFixed(2));
      const key = `NAZIS-FF-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
      setBalance(nextBal);
      setOrders((prev) => [
        { id: `ord-${Date.now()}`, product_name: product.name, amount: price, status: "completed", created_at: new Date().toISOString() },
        ...prev,
      ]);
      setLicenses((prev) => [
        { id: `lic-${Date.now()}`, product_name: product.name, license_key: key, status: "active", expires_at: null },
        ...prev,
      ]);
      notify(`Compra realizada (-$${price.toFixed(2)} USD). Key: ${key}`);
    } finally {
      setBuyingId(null);
    }
  };

  const categories = useMemo(() => {
    const set = new Set<string>(["Todos"]);
    for (const item of catalog) {
      if (item.category) set.add(item.category);
    }
    return Array.from(set);
  }, [catalog]);

  const filteredProducts = useMemo(() => {
    return catalog.filter((p) => {
      const matchCat = filterCat === "Todos" || (p.category ?? "Todos") === filterCat;
      const q = searchFF.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        (p.category ?? "").toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [catalog, filterCat, searchFF]);

  const copyKey = async (id: string, key: string) => {
    await navigator.clipboard.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const getStatusLabel = (status: string) => {
    if (status === "online") return "EN LÍNEA";
    if (status === "updating") return "ACTUALIZANDO";
    return "CAÍDO";
  };

  const renderStatusList = () => (
    <div className={styles.list}>
      {catalog.map((item) => (
        <div key={item.id} className={styles.statusRow}>
          <div>
            <b>{item.name}</b>
            <small>{item.version || "v1.0"}</small>
          </div>
          <span className={`${styles.badge} ${item.status === "online" ? styles.badgeGreen : item.status === "updating" ? styles.badgeYellow : styles.badgeRed}`}>
            ● {getStatusLabel(item.status)}
          </span>
        </div>
      ))}
    </div>
  );

  const renderLicensesList = () => (
    <div className={styles.list}>
      {licenses.map((lic) => (
        <div key={lic.id} className={styles.licenseRow}>
          <div>
            <b>{lic.product_name}</b>
            <code className={styles.keyCode}>{lic.license_key}</code>
          </div>
          <button type="button" className={styles.copyBtn} onClick={() => copyKey(lic.id, lic.license_key)} title="Copiar key">
            {copiedId === lic.id ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      ))}
      {licenses.length === 0 && <p className={styles.empty}>Tus licencias aparecerán aquí en vivo después de una compra o canje.</p>}
    </div>
  );

  const renderOrdersList = () => (
    <div className={styles.list}>
      {orders.map((order) => (
        <div key={order.id} className={styles.statusRow}>
          <div>
            <b>{order.product_name}</b>
            <small>{new Date(order.created_at).toLocaleDateString("es-SV")}</small>
          </div>
          <span className={styles.priceTag}>-${Number(order.amount).toFixed(2)}</span>
        </div>
      ))}
      {orders.length === 0 && <p className={styles.empty}>Todavía no hay compras registradas.</p>}
    </div>
  );

  const renderProfileCard = () => (
    <>
      <div className={styles.profileRow}>
        {user.image ? <img src={user.image} alt="Avatar" referrerPolicy="no-referrer" /> : <span className={styles.largeFallback}>{user.name.slice(0, 1).toUpperCase()}</span>}
        <div>
          <h3>{user.name}</h3>
          <p>Autenticado con Discord</p>
        </div>
      </div>
      <div className={styles.detail}><span>Correo</span><b>{user.email || "No compartido"}</b></div>
      <div className={styles.detail}><span>Estado</span><b className={styles.green}>Sesión activa</b></div>
    </>
  );

  return (
    <main className={styles.shell}>
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 40,
          overflow: "hidden",
          backgroundImage:
            "radial-gradient(2px 2px at 20px 30px, rgba(255,255,255,0.55), transparent), radial-gradient(2px 2px at 90px 140px, rgba(255,255,255,0.4), transparent), radial-gradient(3px 3px at 160px 80px, rgba(255,255,255,0.35), transparent)",
          backgroundSize: "220px 220px",
          animation: "nazisSnowFall 9s linear infinite",
        }}
      />
      <style>{`@keyframes nazisSnowFall { from { background-position: 0 0, 0 0, 0 0; } to { background-position: 60px 440px, -40px 440px, 30px 440px; } }`}</style>

      <aside className={styles.sidebar}>
        <a href="/" className={styles.brand}>
          {!logoError ? (
            <img
              src="/nazis-cheat-logo.png"
              alt="Logo NAZIS CHEAT"
              onError={() => setLogoError(true)}
              style={{ width: 36, height: 36, objectFit: "contain", borderRadius: 8, flexShrink: 0 }}
            />
          ) : (
            <span className={styles.logo}>N</span>
          )}
          <span>NAZIS<span className={styles.red}>.</span><small>CHEAT</small></span>
        </a>

        <p className={styles.sideLabel}>PANEL</p>
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`${styles.navItem} ${activeTab === id ? styles.active : ""}`}
              style={{ width: "100%", textAlign: "left", background: "transparent", border: 0, cursor: "pointer" }}
            >
              <Icon size={16} /> <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className={styles.sideBottom}>
          <a href="/">← Volver a la tienda</a>
          <LogoutButton />
        </div>
      </aside>

      <section className={styles.content}>
        <header className={styles.topbar}>
          <div>
            <p className={styles.kicker}>ESPACIO PERSONAL</p>
            <h1>Dashboard NAZIS</h1>
          </div>

          <div className={styles.topRight}>
            <span className={`${styles.livePill} ${liveConnected ? styles.liveOn : ""}`}>
              <Radio size={13} />
              {liveConnected ? "TIEMPO REAL ACTIVO" : "CONECTANDO..."}
            </span>
            <div className={styles.userChip}>
              {user.image ? <img src={user.image} alt="Avatar de Discord" referrerPolicy="no-referrer" /> : <span className={styles.fallback}>{user.name.slice(0, 1).toUpperCase()}</span>}
              <div>
                <b>{user.name}</b>
                <small>Discord verificado</small>
              </div>
            </div>
          </div>
        </header>

        {feedback && (
          <div
            style={{
              padding: "11px 15px",
              borderRadius: 10,
              marginBottom: 16,
              background: feedback.type === "ok" ? "rgba(34, 197, 94, 0.14)" : "rgba(220, 38, 38, 0.16)",
              border: `1px solid ${feedback.type === "ok" ? "rgba(34, 197, 94, 0.45)" : "rgba(220, 38, 38, 0.5)"}`,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {feedback.text}
          </div>
        )}

        {activeTab === "overview" && (
          <>
            <div className={styles.welcome}>
              <div>
                <span className={styles.kicker}>BIENVENIDO DE NUEVO</span>
                <h2>Hola, {user.name}</h2>
                <p>Saldo sincronizado en tiempo real para compras de Free Fire.</p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <button
                  type="button"
                  style={bonusClaimedToday ? btnDisabled : btnPrimary}
                  disabled={bonusClaimedToday || claimingBonus}
                  onClick={handleClaimDailyBonus}
                >
                  <Gift size={15} />
                  {claimingBonus ? "Acreditando..." : bonusClaimedToday ? "Bono reclamado hoy" : "Bono diario +$0.05"}
                </button>
                <span className={styles.connected}><ShieldCheck size={14} /> SESIÓN ACTIVA</span>
              </div>
            </div>

            <div className={styles.statsRow}>
              <article className={styles.statCard}>
                <div className={styles.statHead}><span>MI SALDO</span><Wallet size={16} className={styles.red} /></div>
                <p className={styles.balance}>${balance.toFixed(2)} <small>USD</small></p>
              </article>
              <article className={styles.statCard}>
                <div className={styles.statHead}><span>LICENCIAS</span><KeyRound size={16} className={styles.red} /></div>
                <p className={styles.statValue}>{licenses.length}</p>
              </article>
              <article className={styles.statCard}>
                <div className={styles.statHead}><span>COMPRAS</span><CreditCard size={16} className={styles.red} /></div>
                <p className={styles.statValue}>{orders.length}</p>
              </article>
            </div>

            <div className={styles.profileGrid}>
              <article className={styles.panel}><span className={styles.kicker}>SERVICIOS</span><h3>Estado en tiempo real</h3>{renderStatusList()}</article>
              <article className={styles.panel}><span className={styles.kicker}>ACCESOS</span><h3>Mis licencias</h3>{renderLicensesList()}</article>
              <article className={styles.panel}>
                <span className={styles.kicker}>ACTIVIDAD</span>
                <h3>Mis compras recientes</h3>
                {renderOrdersList()}
                <button type="button" style={{ ...btnPrimary, marginTop: 12 }} onClick={() => setActiveTab("shop")}>
                  Ir a Tienda Free Fire →
                </button>
              </article>
              <article className={styles.panel}><span className={styles.kicker}>TU PERFIL</span>{renderProfileCard()}</article>
            </div>
          </>
        )}

        {activeTab === "shop" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                borderRadius: 16,
                padding: 24,
                background: "linear-gradient(125deg, rgba(153,27,27,0.55) 0%, rgba(18,18,22,0.95) 60%)",
                border: "1px solid rgba(239,68,68,0.35)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 14,
              }}
            >
              <div>
                <span className={styles.kicker}>CATÁLOGO OFICIAL • FREE FIRE</span>
                <h2 style={{ margin: "4px 0" }}>Tienda NAZIS — Free Fire</h2>
                <p style={{ margin: 0, opacity: 0.85 }}>Productos cargados desde tu Supabase; compra con saldo y genera licencia al instante.</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <small className={styles.kicker}>SALDO DISPONIBLE</small>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#f87171" }}>${balance.toFixed(2)} USD</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flex: "1 1 240px", padding: "9px 12px", borderRadius: 10, background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.12)" }}>
                <Search size={15} />
                <input
                  value={searchFF}
                  onChange={(e) => setSearchFF(e.target.value)}
                  placeholder="Buscar en tus productos..."
                  style={{ flex: 1, background: "transparent", border: 0, color: "#fff", outline: "none" }}
                />
              </div>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  style={filterCat === cat ? btnPrimary : { ...btnDisabled, opacity: 1, cursor: "pointer" }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredProducts.length === 0 ? (
              <article className={styles.panel}>
                <p className={styles.empty}>
                  No hay productos en <code>product_status</code> que coincidan con el filtro. Revisa tus registros en Supabase o vuelve a la tienda principal.
                </p>
                <a className={styles.action} href="/#tienda">Ver tienda principal →</a>
              </article>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
                {filteredProducts.map((p) => {
                  const price = Number(p.price ?? 0);
                  const canAfford = price > 0 && balance >= price;
                  return (
                    <article
                      key={p.id}
                      className={styles.panel}
                      style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}
                    >
                      <div>
                        <img
                          src={resolveProductImage(p)}
                          alt={p.name}
                          onError={(e) => {
                            e.currentTarget.src = "/nazis-cheat-logo.png";
                          }}
                          style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 10, marginBottom: 10 }}
                        />
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 6, marginBottom: 8 }}>
                          <span className={`${styles.badge} ${p.status === "online" ? styles.badgeGreen : styles.badgeYellow}`}>
                            ● {getStatusLabel(p.status)}
                          </span>
                          {p.category && (
                            <span className={styles.badge} style={{ background: "rgba(239,68,68,0.2)", color: "#fca5a5" }}>
                              {p.category}
                            </span>
                          )}
                        </div>
                        <h3 style={{ margin: "0 0 4px" }}>{p.name}</h3>
                        <small style={{ opacity: 0.7 }}>
                          {p.duration || p.version || "v1.0"}
                        </small>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                        <div>
                          <b style={{ fontSize: 18 }}>${price.toFixed(2)}</b> <small>USD</small>
                        </div>
                        <button
                          type="button"
                          style={canAfford ? btnPrimary : btnDisabled}
                          disabled={buyingId === p.id || price <= 0}
                          onClick={() => handleBuyProduct(p)}
                        >
                          {buyingId === p.id ? "Comprando..." : price <= 0 ? "Sin precio" : canAfford ? "Comprar con saldo" : "Saldo insuficiente"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === "subscriptions" && (
          <article className={styles.panel}>
            <span className={styles.kicker}>PLANES</span>
            <h3>Mis suscripciones</h3>
            {licenses.length === 0 ? <p className={styles.empty}>No tienes suscripciones activas todavía.</p> : renderLicensesList()}
          </article>
        )}

        {activeTab === "licenses" && (
          <article className={styles.panel}>
            <span className={styles.kicker}>ACCESOS</span>
            <h3>Mis licencias y canje</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!redeemKey.trim()) return;
                setLicenses((prev) => [{ id: `loc-${Date.now()}`, product_name: "Key canjeada", license_key: redeemKey.trim(), status: "active", expires_at: null }, ...prev]);
                setRedeemKey("");
                notify("Licencia añadida.");
              }}
              style={{ display: "flex", gap: 8, marginBottom: 16 }}
            >
              <input value={redeemKey} onChange={(e) => setRedeemKey(e.target.value)} placeholder="Pega tu licencia..." style={{ flex: 1, padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.14)", background: "rgba(0,0,0,0.35)", color: "#fff" }} />
              <button type="submit" style={btnPrimary}>Canjear</button>
            </form>
            {renderLicensesList()}
          </article>
        )}

        {activeTab === "downloads" && (
          <article className={styles.panel}>
            <span className={styles.kicker}>ARCHIVOS</span>
            <h3>Descargas Free Fire</h3>
            <p className={styles.empty}>{licenses.length > 0 ? "Licencias activas detectadas. Enlaces listos para tu loader." : "Compra un producto de Free Fire con tu saldo para habilitar descargas."}</p>
          </article>
        )}

        {activeTab === "mystery" && (
          <article className={styles.panel}>
            <span className={styles.kicker}>EVENTO</span>
            <h3>Mystery Box</h3>
            <button
              type="button"
              style={spinningBox ? btnDisabled : btnPrimary}
              disabled={spinningBox}
              onClick={() => {
                setSpinningBox(true);
                const pool = ["+$0.05 USD extra", "Cupón 10% Free Fire", "Prioridad en soporte"];
                setTimeout(() => {
                  setMysteryReward(pool[Math.floor(Math.random() * pool.length)]);
                  setSpinningBox(false);
                }, 800);
              }}
            >
              <Sparkles size={15} /> {spinningBox ? "Abriendo..." : "Abrir Mystery Box"}
            </button>
            {mysteryReward && <p style={{ marginTop: 12 }}><b>Premio:</b> {mysteryReward}</p>}
          </article>
        )}

        {activeTab === "history" && <article className={styles.panel}><span className={styles.kicker}>REGISTRO</span><h3>Historial</h3>{renderOrdersList()}</article>}
        {activeTab === "profile" && <article className={styles.panel}><span className={styles.kicker}>CUENTA</span><h3>Mi perfil</h3>{renderProfileCard()}</article>}
        {activeTab === "support" && (
          <article className={styles.panel}>
            <span className={styles.kicker}>AYUDA</span>
            <h3>Soporte</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!ticketSubject.trim()) return;
                setTickets((prev) => [{ id: `TCK-${Math.floor(200 + Math.random() * 799)}`, subject: ticketSubject.trim(), status: "Abierto" }, ...prev]);
                setTicketSubject("");
                notify("Ticket creado.");
              }}
              style={{ display: "flex", gap: 8, marginBottom: 16 }}
            >
              <input value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} placeholder="Describe tu problema..." style={{ flex: 1, padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.14)", background: "rgba(0,0,0,0.35)", color: "#fff" }} />
              <button type="submit" style={btnPrimary}>Crear ticket</button>
            </form>
            <div className={styles.list}>
              {tickets.map((t) => (
                <div key={t.id} className={styles.statusRow}><div><b>{t.subject}</b><small>{t.id}</small></div><span className={`${styles.badge} ${styles.badgeGreen}`}>● {t.status}</span></div>
              ))}
            </div>
          </article>
        )}
        {activeTab === "promo" && (
          <article className={styles.panel}>
            <span className={styles.kicker}>BENEFICIOS</span>
            <h3>Códigos promo</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!promoCode.trim()) return;
                notify(`Código ${promoCode.trim().toUpperCase()} aplicado.`);
                setPromoCode("");
              }}
              style={{ display: "flex", gap: 8 }}
            >
              <input value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="Ej. NAZISFF" style={{ flex: 1, padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.14)", background: "rgba(0,0,0,0.35)", color: "#fff" }} />
              <button type="submit" style={btnPrimary}>Aplicar</button>
            </form>
          </article>
        )}
        {activeTab === "affiliates" && (
          <article className={styles.panel}>
            <span className={styles.kicker}>REFERIDOS</span>
            <h3>Afiliados</h3>
            <div className={styles.licenseRow}>
              <code className={styles.keyCode}>https://nazischeat.local/?ref={encodeURIComponent(user.name)}</code>
              <button type="button" className={styles.copyBtn} onClick={() => copyKey("ref", `https://nazischeat.local/?ref=${user.name}`)}>
                {copiedId === "ref" ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
          </article>
        )}
        {activeTab === "community" && <article className={styles.panel}><span className={styles.kicker}>SOCIAL</span><h3>Comunidad</h3><p className={styles.empty}>Novedades y parches de Free Fire en Discord.</p></article>}
        {activeTab === "status" && <article className={styles.panel}><span className={styles.kicker}>TELEMETRÍA</span><h3>Estado en vivo</h3>{renderStatusList()}</article>}
        {activeTab === "docs" && <article className={styles.panel}><span className={styles.kicker}>GUÍAS</span><h3>Documentación</h3><p className={styles.empty}>Reclama el bono diario de $0.05 USD y compra desde Tienda FF.</p></article>}
      </section>
    </main>
  );
}