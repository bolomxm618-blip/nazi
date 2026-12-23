"use client";

import { signOut, useSession } from "next-auth/react";
import { MessageCircle, LogOut } from "lucide-react";

export default function AccountButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <span className="discord-btn" aria-live="polite">
        Comprobando cuenta...
      </span>
    );
  }

  if (!session?.user) {
    return (
      <a className="discord-btn" href="/login">
        <MessageCircle size={16} /> Entrar con Discord
      </a>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <a
        href="/dashboard"
        className="discord-btn"
        style={{ padding: "8px 12px", gap: 8 }}
        title="Abrir mi cuenta"
      >
        {session.user.image ? (
          <img
            src={session.user.image}
            alt=""
            referrerPolicy="no-referrer"
            style={{ width: 25, height: 25, borderRadius: "50%", objectFit: "cover" }}
          />
        ) : (
          <MessageCircle size={16} />
        )}
        <span>{session.user.name || "Mi cuenta"}</span>
      </a>
      <button
        type="button"
        onClick={() => signOut({ redirectTo: "/" })}
        aria-label="Cerrar sesión"
        title="Cerrar sesión"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 38,
          height: 38,
          borderRadius: 10,
          border: "1px solid #393940",
          background: "#17171b",
          color: "#f7f7f8",
          cursor: "pointer",
        }}
      >
        <LogOut size={16} />
      </button>
    </div>
  );
}
