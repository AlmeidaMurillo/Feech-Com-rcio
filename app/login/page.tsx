"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { BrandLogo } from "../../components/BrandLogo/BrandLogo";
import styles from "./Login.module.css";

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {visible ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6A2 2 0 0 0 12 14a2 2 0 0 0 1.4-.6" />
          <path d="M9.2 5.4A9.8 9.8 0 0 1 12 5c5 0 8.7 4.1 10 7-0.5 1.1-1.4 2.4-2.6 3.5" />
          <path d="M6.5 6.9C4.3 8.3 2.8 10.4 2 12c1.3 2.9 5 7 10 7 1.5 0 2.8-.4 4-1" />
        </>
      ) : (
        <>
          <path d="M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Preencha email e senha.");
      return;
    }

    const name = email.split("@")[0]?.replace(/[._-]+/g, " ") || "Usuario";
    localStorage.setItem("token", "feech-local-session");
    localStorage.setItem("user", JSON.stringify({ id: "local-user", name, email }));
    localStorage.setItem("company", JSON.stringify({ id: "feech", name: "Feech Comercio", slug: "feech-comercio" }));
    router.push("/dashboard");
  }

  return (
    <main className={styles.page}>
      <BrandLogo className={styles.brand} href="/login" variant="public" />
      <span className={`${styles.mesh} ${styles.meshOne}`} aria-hidden="true" />
      <span className={`${styles.mesh} ${styles.meshTwo}`} aria-hidden="true" />

      <section className={styles.shell}>
        <div className={styles.panel} aria-hidden="true">
          <div className={styles.marketStack}>
            <div className={`${styles.marketCard} ${styles.shopeeCard}`}>
              <img src="/images/shopee.png" alt="" />
            </div>

            <div className={`${styles.marketCard} ${styles.mercadoCard}`}>
              <img src="/images/mercadolivre.png" alt="" />
            </div>

            <div className={`${styles.marketCard} ${styles.amazonCard}`}>
              <img src="/images/amazon.png" alt="" />
            </div>
          </div>
        </div>

        <form className={styles.card} onSubmit={onSubmit} autoComplete="off">
          <div className={styles.header}>
            <span>Acesso seguro</span>
            <h1>Entrar no sistema</h1>
          </div>

          <label className={styles.field}>
            <span>Email</span>
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="voce@empresa.com"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              name="feech-login-email"
            />
          </label>

          <label className={styles.field}>
            <span>Senha</span>
            <div className={styles.passwordField}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Sua senha"
                autoComplete="new-password"
                name="feech-login-password"
              />
              <button
                className={styles.eyeButton}
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
          </label>

          {error ? <p className={styles.error}>{error}</p> : null}
          <button className={styles.button} type="submit">Entrar</button>
        </form>
      </section>
    </main>
  );
}
