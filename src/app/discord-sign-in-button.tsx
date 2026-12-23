"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { MessageCircle, LoaderCircle } from "lucide-react";

export default function DiscordSignInButton() {
  const [starting, setStarting] = useState(false);

  async function handleSignIn() {
    setStarting(true);
    try {
      await signIn("discord", { redirectTo: "/dashboard" });
    } catch (error) {
      console.error("No se pudo iniciar el acceso con Discord:", error);
      setStarting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignIn}
      disabled={starting}
      className="nazis-discord-signin"
    >
      {starting ? <LoaderCircle className="nazis-spin" size={19} /> : <MessageCircle size={19} />}
      {starting ? "Conectando con Discord..." : "Continuar con Discord"}
    </button>
  );
}
