
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "../../auth";
import { products } from "../../lib/products";
import LogoutButton from "./logout-button";
import styles from "./dashboard.module.css";

const money = (price: number) =>
  `$${price.toFixed(2)}`;

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) redirect("/login");

  const name = session.user.name || "Usuario NAZIS";
  const image = session.user.image;
  const email = session.user.email;

  const totalPlans = products.reduce(
    (total, product) => total + product.plans.length,
    0
  );

  return (
    <main className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logo}>N</span>
          <span>
            NAZIS<span className={styles.red}>.</span>
            <small>CHEAT</small>
          </span>
        </Link>

        <p className={styles.sideLabel}>CUENTA</p>

        <a className={`${styles.navItem} ${styles.active}`} href="#inicio">
          ◈ <span>Resumen</span>
        </a>

        <a className={styles.navItem} href="#catalogo">
          ▦ <span>Catálogo</span>
        </a>

        <a className={styles.navItem} href="#compras">
          ▤ <span>Mis compras</span>
        </a>

        <a className={styles.navItem} href="#licencias">
          ▣ <span>Mis licencias</span>
        </a>

        <a className={styles.navItem} href="#saldo">
          ◈ <span>Mi saldo</span>
        </a>

        <div className={styles.sideBottom}>
          <Link href="/">Volver a la tienda</Link>
          <LogoutButton />
        </div>
      </aside>

      <section className={styles.content} id="inicio">
        <header className={styles.topbar}>
          <div>
            <p className={styles.kicker}>ESPACIO PERSONAL</p>
            <h1>Mi dashboard</h1>
          </div>

          <div className={styles.userChip}>
            {image ? (
              <img
                src={image}
                alt="Avatar de Discord"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className={styles.fallback}>
                {name.slice(0, 1).toUpperCase()}
              </span>
            )}

            <div>
              <b>{name}</b>
              <small>Conectado con Discord</small>
            </div>
          </div>
        </header>

        <div className={styles.welcome}>
          <div>
            <span className={styles.kicker}>BIENVENIDO DE NUEVO</span>
            <h2>Hola, {name}</h2>
            <p>
              Administra tu cuenta y descubre todos los productos
              disponibles en NAZIS CHEAT.
            </p>
          </div>

          <span className={styles.connected}>
            ● CONECTADO
          </span>
        </div>

        {/* RESUMEN DE LA CUENTA */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: 14,
            marginBottom: 30,
          }}
        >
          {[
            {
              label: "PRODUCTOS",
              value: products.length,
              description: "En nuestro catálogo",
              icon: "▦",
            },
            {
              label: "PLANES",
              value: totalPlans,
              description: "Modalidades disponibles",
              icon: "◈",
            },
            {
              label: "CUENTA",
              value: "ACTIVA",
              description: "Sesión de Discord",
              icon: "✓",
            },
          ].map((item) => (
            <article
              key={item.label}
              style={{
                padding: 20,
                background: "#111115",
                border: "1px solid #2b2b32",
                borderRadius: 15,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "#ff6878",
                  fontSize: 12,
                  fontWeight: 900,
                }}
              >
                {item.label}
                <span>{item.icon}</span>
              </div>

              <div
                style={{
                  marginTop: 14,
                  fontSize: 25,
                  fontWeight: 900,
                  color: "#fff",
                }}
              >
                {item.value}
              </div>

              <small style={{ color: "#92929b" }}>
                {item.description}
              </small>
            </article>
          ))}
        </div>

        {/* PERFIL */}
        <article className={styles.panel} style={{ marginBottom: 30 }}>
          <span className={styles.kicker}>TU PERFIL</span>

          <div className={styles.profileRow}>
            {image ? (
              <img
                src={image}
                alt="Avatar"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className={styles.largeFallback}>
                {name.slice(0, 1).toUpperCase()}
              </span>
            )}

            <div>
              <h3>{name}</h3>
              <p>Cuenta autenticada mediante Discord</p>
            </div>
          </div>

          <div className={styles.detail}>
            <span>Nombre</span>
            <b>{name}</b>
          </div>

          <div className={styles.detail}>
            <span>Correo de Discord</span>
            <b>{email || "Discord no compartió un correo"}</b>
          </div>

          <div className={styles.detail}>
            <span>Estado</span>
            <b className={styles.green}>Sesión activa</b>
          </div>
        </article>

        {/* CATÁLOGO */}
        <section id="catalogo" style={{ marginBottom: 35 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <div>
              <span className={styles.kicker}>EXPLORA NAZIS CHEAT</span>
              <h2 style={{ margin: "8px 0", fontSize: 25 }}>
                Nuestro catálogo
              </h2>
              <p style={{ color: "#92929b", fontSize: 12 }}>
                Encuentra tu producto y selecciona la modalidad que necesitas.
              </p>
            </div>

            <span style={{ color: "#ff6878", fontSize: 11 }}>
              {products.length} productos · {totalPlans} planes
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(245px, 1fr))",
              gap: 17,
            }}
          >
            {products.map((product) => {
              const prices = product.plans.map((plan) => plan.price);
              const lowestPrice = Math.min(...prices);
              const highestPrice = Math.max(...prices);

              return (
                <article
                  key={product.slug}
                  style={{
                    minWidth: 0,
                    overflow: "hidden",
                    border: "1px solid #303038",
                    borderRadius: 16,
                    background: "#111115",
                  }}
                >
                  <div
                    style={{
                      height: 175,
                      display: "grid",
                      placeItems: "center",
                      background:
                        "radial-gradient(ellipse at center, #29151b, #101014)",
                      borderBottom: "1px solid #292930",
                      padding: 15,
                    }}
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    ) : (
                      <div style={{ textAlign: "center" }}>
                        <div
                          style={{
                            fontSize: 42,
                            fontWeight: 900,
                            color: "#ff455b",
                          }}
                        >
                          N.
                        </div>
                        <small style={{ color: "#999" }}>
                          NAZIS CHEAT
                        </small>
                      </div>
                    )}
                  </div>

                  <div style={{ padding: 17 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          color: "#ff7583",
                          fontSize: 9,
                          fontWeight: 900,
                          letterSpacing: 1,
                        }}
                      >
                        {product.tag || "PRODUCTO DIGITAL"}
                      </span>

                      {product.label && (
                        <span
                          style={{
                            padding: "5px 8px",
                            borderRadius: 6,
                            background: "#29151b",
                            color: "#ff7583",
                            fontSize: 8,
                            fontWeight: 900,
                          }}
                        >
                          {product.label}
                        </span>
                      )}
                    </div>

                    <h3
                      style={{
                        margin: "13px 0 8px",
                        fontSize: 16,
                        color: "#fff",
                      }}
                    >
                      {product.name}
                    </h3>

                    {product.desc && (
                      <p
                        style={{
                          color: "#92929b",
                          fontSize: 11,
                          lineHeight: 1.7,
                          minHeight: 55,
                        }}
                      >
                        {product.desc}
                      </p>
                    )}

                    <div
                      style={{
                        margin: "15px 0",
                        padding: "12px 0",
                        borderTop: "1px solid #292930",
                        borderBottom: "1px solid #292930",
                      }}
                    >
                      <span style={{ color: "#999", fontSize: 10 }}>
                        {lowestPrice === highestPrice
                          ? "Precio del plan"
                          : "Planes desde"}
                      </span>

                      <div
                        style={{
                          marginTop: 5,
                          color: "#ff6878",
                          fontSize: 24,
                          fontWeight: 900,
                        }}
                      >
                        {money(lowestPrice)}
                        {lowestPrice !== highestPrice && (
                          <small
                            style={{
                              color: "#aaa",
                              fontSize: 11,
                              fontWeight: 400,
                            }}
                          >
                            {" "}
                            hasta {money(highestPrice)}
                          </small>
                        )}
                      </div>
                    </div>

                    <div style={{ marginBottom: 16 }}>
                      <p
                        style={{
                          marginBottom: 10,
                          color: "#aaa",
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      >
                        MODALIDADES DISPONIBLES
                      </p>

                      <div
                        style={{
                          display: "grid",
                          gap: 7,
                        }}
                      >
                        {product.plans.map((plan) => (
                          <div
                            key={plan.id}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: 8,
                              padding: "8px 10px",
                              borderRadius: 7,
                              background: "#19191f",
                              fontSize: 10,
                            }}
                          >
                            <span style={{ color: "#ccc" }}>
                              {plan.name}
                              {plan.description && (
                                <small
                                  style={{
                                    display: "block",
                                    color: "#888",
                                    marginTop: 3,
                                  }}
                                >
                                  {plan.description}
                                </small>
                              )}
                            </span>

                            <b style={{ color: "#ff7583" }}>
                              {money(plan.price)}
                            </b>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/producto/${product.slug}`}
                      style={{
                        display: "block",
                        padding: 12,
                        border: "1px solid #a92b3d",
                        borderRadius: 9,
                        background: "#42151e",
                        color: "#fff",
                        textAlign: "center",
                        textDecoration: "none",
                        fontSize: 11,
                        fontWeight: 900,
                      }}
                    >
                      VER PRODUCTO →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* COMPRAS */}
        <section
          id="compras"
          className={styles.panel}
          style={{ marginBottom: 17 }}
        >
          <span className={styles.kicker}>ACTIVIDAD</span>
          <h3>Mis compras</h3>
          <p className={styles.empty}>
            Todavía no hay compras registradas en este panel.
            Las consultas por WhatsApp no se consideran compras confirmadas.
          </p>
          <Link className={styles.action} href="/#tienda">
            Explorar productos →
          </Link>
        </section>

        {/* LICENCIAS */}
        <section
          id="licencias"
          className={styles.panel}
          style={{ marginBottom: 17 }}
        >
          <span className={styles.kicker}>ACCESOS</span>
          <h3>Mis licencias</h3>
          <p className={styles.empty}>
            Tus licencias aparecerán aquí cuando exista un registro
            de compras y activaciones verificadas.
          </p>
        </section>

        {/* SALDO */}
        <section
          id="saldo"
          className={styles.panel}
          style={{ marginBottom: 20 }}
        >
          <span className={styles.kicker}>MONEDERO</span>
          <h3>Mi saldo</h3>
          <p className={styles.balance}>
            — <small>USD</small>
          </p>
          <p className={styles.empty}>
            El monedero todavía no está conectado a un sistema
            de pagos ni a una base de datos.
          </p>
        </section>

        <p className={styles.note}>
          NAZIS CHEAT · Espacio personal del cliente.
          Los precios se muestran según el catálogo actual.
          Las compras, licencias y saldos requieren registros verificables.
        </p>
      </section>
    </main>
  );
}
