"use client";

import { useMemo, useState } from "react";
import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Perfil.module.css";

function Switch({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <button className={`${styles.switch} ${checked ? styles.switchAtivo : ""}`} type="button" role="switch" aria-checked={checked} onClick={() => setChecked((value) => !value)}>
      <span />
      <b>{label}</b>
    </button>
  );
}

export default function PerfilPage() {
  const displayName = "Usuario Feech";
  const displayEmail = "usuario@empresa.com";

  const initials = useMemo(
    () =>
      displayName
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase(),
    [displayName],
  );

  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.topo}>
          <div>
            <span className={styles.eyebrow}>Conta</span>
            <h1>Perfil</h1>
            <p>Dados do usuario, seguranca e preferencias do painel.</p>
          </div>
          <button className={styles.botaoPrimario} type="button">Salvar alteracoes</button>
        </section>

        <section className={styles.grid}>
          <aside className={styles.resumo}>
            <div className={styles.avatar}>{initials || "U"}</div>
            <div>
              <span className={styles.eyebrow}>Administrador</span>
              <h2>{displayName}</h2>
              <p>{displayEmail}</p>
              <small>Cargo: Gestor do sistema</small>
            </div>
          </aside>

          <form className={styles.card} key={`${displayName}-${displayEmail}`}>
            <header>
              <span className={styles.eyebrow}>Dados pessoais</span>
              <h2>Informacoes do usuario</h2>
            </header>

            <div className={styles.formGrid}>
              <label>
                <span>Nome completo</span>
                <input defaultValue={displayName} placeholder="Nome completo" />
              </label>
              <label>
                <span>Email</span>
                <input defaultValue={displayEmail} placeholder="email@empresa.com" type="email" />
              </label>
              <label>
                <span>Telefone</span>
                <input placeholder="(00) 00000-0000" inputMode="tel" />
              </label>
            </div>

            <div className={styles.actions}>
              <button className={styles.botaoPrimario} type="button">Salvar alteracoes</button>
            </div>
          </form>

          <form className={styles.card}>
            <header>
              <span className={styles.eyebrow}>Seguranca</span>
              <h2>Alterar senha</h2>
            </header>

            <div className={styles.formGrid}>
              <label>
                <span>Nova senha</span>
                <input placeholder="Digite a nova senha" type="password" autoComplete="new-password" />
              </label>
              <label>
                <span>Confirmar senha</span>
                <input placeholder="Confirme a nova senha" type="password" autoComplete="new-password" />
              </label>
            </div>

            <div className={styles.actions}>
              <button className={styles.botaoSecundario} type="button">Alterar senha</button>
            </div>
          </form>

          <section className={styles.card}>
            <header>
              <span className={styles.eyebrow}>Preferencias</span>
              <h2>Experiencia do painel</h2>
            </header>

            <div className={styles.switches}>
              <Switch label="Modo compacto" defaultChecked />
              <Switch label="Notificacoes" defaultChecked />
              <Switch label="Resumo diario IA" defaultChecked />
              <Switch label="Sessao segura" />
            </div>
          </section>
        </section>
      </main>
    </AppLayout>
  );
}
