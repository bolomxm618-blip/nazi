"use client";

import { signOut } from "next-auth/react";
import styles from "./dashboard.module.css";

export default function LogoutButton() {
  return (
    <button type="button" className={styles.logout} onClick={() => signOut({ redirectTo: "/" })}>
      Cerrar sesión
    </button>
  );
}
