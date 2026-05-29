"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useRef, useState } from "react";
import { BrandLogo } from "../BrandLogo/BrandLogo";
import ShellScrollbar from "./ShellScrollbar";
import styles from "./AppLayout.module.css";

type IconeNome = "bell" | "chevron" | "grid" | "logout" | "settings" | "users";

const navegacao = [
  { texto: "Dashboard", rota: "/dashboard", end: true },
  { texto: "Produtos", rota: "/produtos", end: true },
  { texto: "Pedidos", rota: "/pedidos", end: true },
  { texto: "Compras", rota: "/compras", end: true },
  { texto: "Estoque", rota: "/estoque", end: true },
  { texto: "SAC", rota: "/sac", end: true },
  { texto: "Analises", rota: "/ia-insights", end: true },
  { texto: "Financeiro", rota: "/financeiro", end: true },
];

function Icone({ nome }: { nome: IconeNome }) {
  const icones = {
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    grid: (
      <>
        <path d="M4 4h6v6H4z" />
        <path d="M14 4h6v6h-6z" />
        <path d="M4 14h6v6H4z" />
        <path d="M14 14h6v6h-6z" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5" />
        <path d="M15 12H3" />
        <path d="M21 19V5a2 2 0 0 0-2-2h-7" />
      </>
    ),
    settings: (
      <>
        <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.05.05a2 2 0 0 1-2.83 2.83l-.05-.05A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 0 1-4 0v-.05A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.88.34l-.05.05a2 2 0 0 1-2.83-2.83l.05-.05A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 0 1 0-4h.05A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.05-.05a2 2 0 0 1 2.83-2.83l.05.05A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 0 1 4 0v.05A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.05-.05a2 2 0 0 1 2.83 2.83l-.05.05A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 0 1 0 4h-.05A1.7 1.7 0 0 0 19.4 15Z" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-8 0v2" />
        <circle cx="12" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.8" />
      </>
    ),
  };

  return (
    <svg className={styles.iconeSvg} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icones[nome]}
    </svg>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const conteudoRef = useRef<HTMLElement | null>(null);
  const [perfilAberto, setPerfilAberto] = useState(false);

  const userName = "Feech Comercio";
  const userEmail = "admin@feech.com.br";
  const iniciais = userName
    .split(" ")
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();

  const signOut = () => {
    router.push("/login");
  };

  return (
    <div className={styles.pagina}>
      <header className={styles.cabecalho}>
        <BrandLogo variant="app" className={styles.logo} href="/dashboard" />

        <nav className={styles.navTopo} aria-label="Navegacao principal">
          {navegacao.map((item) => {
            const active = item.end ? pathname === item.rota : pathname.startsWith(item.rota);
            return (
              <Link className={`${styles.navLink} ${active ? styles.navLinkAtivo : ""}`} href={item.rota} key={item.texto}>
                {item.texto}
              </Link>
            );
          })}
        </nav>

        <div className={styles.acoesCabecalho}>
          <Link className={styles.botaoIcone} href="/configuracoes" aria-label="Aplicativos">
            <Icone nome="grid" />
          </Link>
          <Link className={styles.ajuda} href="/sac">Ajuda</Link>
          <button className={styles.botaoIcone} type="button" aria-label="Notificacoes">
            <Icone nome="bell" />
            <span className={styles.indicadorNotificacao} aria-hidden="true" />
          </button>
          <Link className={styles.botaoIcone} href="/configuracoes" aria-label="Configuracoes">
            <Icone nome="settings" />
          </Link>
          <div className={styles.areaPopover}>
            <button className={styles.usuarioBotao} type="button" onClick={() => setPerfilAberto((aberto) => !aberto)}>
              <span className={styles.avatar}>{iniciais || "U"}</span>
              <span className={styles.nomeUsuario}>{userName}</span>
              <Icone nome="chevron" />
            </button>
            {perfilAberto && (
              <div className={styles.popoverConta} role="dialog" aria-label="Menu do perfil">
                <div className={styles.perfilResumo}>
                  <span className={styles.avatarGrande}>{iniciais || "U"}</span>
                  <div>
                    <strong>{userName}</strong>
                    <small>Administrador</small>
                    <small>{userEmail}</small>
                  </div>
                </div>
                <nav className={styles.menuConta}>
                  <Link href="/perfil">
                    <Icone nome="users" />
                    Perfil
                  </Link>
                  <button type="button" onClick={signOut}>
                    <Icone nome="logout" />
                    Sair
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className={styles.conteudo} ref={conteudoRef}>
        <div className={styles.caixaConteudo}>{children}</div>
      </main>
      <ShellScrollbar className={styles.scrollbarConteudo} scrollerRef={conteudoRef} />
    </div>
  );
}
