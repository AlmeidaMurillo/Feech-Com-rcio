"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FocusEvent, MouseEvent, ReactNode, useEffect, useRef, useState } from "react";
import { BrandLogo } from "../BrandLogo/BrandLogo";
import ShellScrollbar from "./ShellScrollbar";
import styles from "./AppLayout.module.css";

const MENU_ABERTO_KEY = "feech-menu-aberto";
const MOBILE_BREAKPOINT = 1200;

type User = {
  name?: string;
  email?: string;
};

type IconeNome = "bell" | "dashboard" | "grid" | "logout" | "users" | "x";

type LinkMenuItem = {
  texto: string;
  rota: string;
  icone: IconeNome;
  end?: boolean;
  destaque?: boolean;
};

type SecaoMenuItem = {
  titulo: string;
  links: LinkMenuItem[];
};

type TooltipMenu = {
  texto: string;
  top: number;
};

const menuPrincipal: SecaoMenuItem[] = [
  {
    titulo: "Menu",
    links: [{ texto: "Dashboard", rota: "/dashboard", icone: "dashboard", end: true }],
  },
  {
    titulo: "Conta",
    links: [{ texto: "Perfil", rota: "/perfil", icone: "users", end: true }],
  },
];

const menuMobile: LinkMenuItem[] = [
  { texto: "Dashboard", rota: "/dashboard", icone: "dashboard", end: true },
  { texto: "Perfil", rota: "/perfil", icone: "users", end: true },
];

function Icone({ nome }: { nome: IconeNome }) {
  const icones = {
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    dashboard: (
      <>
        <path d="M4 13a8 8 0 1 1 16 0" />
        <path d="M4 13v6h16v-6" />
        <path d="m12 13 4-4" />
      </>
    ),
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
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-8 0v2" />
        <circle cx="12" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.8" />
      </>
    ),
    x: (
      <>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </>
    ),
  };

  return (
    <svg className={styles.iconeSvg} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icones[nome]}
    </svg>
  );
}

function BotaoMenu({ aberto, onClick }: { aberto: boolean; onClick: () => void }) {
  return (
    <button className={styles.botaoMenu} type="button" onClick={onClick} aria-label={aberto ? "Fechar menu" : "Abrir menu"}>
      <span />
      <span />
      <span />
    </button>
  );
}

function LinkMenu({
  link,
  fecharMenuMobile,
  mostrarTooltip,
  esconderTooltip,
}: {
  link: LinkMenuItem;
  fecharMenuMobile: () => void;
  mostrarTooltip: (event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>, texto: string) => void;
  esconderTooltip: () => void;
}) {
  const pathname = usePathname();
  const active = link.end ? pathname === link.rota : pathname.startsWith(link.rota);

  return (
    <Link
      className={`${styles.linkMenu} ${active ? styles.linkAtivo : ""}`}
      href={link.rota}
      onBlur={esconderTooltip}
      onClick={fecharMenuMobile}
      onFocus={(event) => mostrarTooltip(event, link.texto)}
      onMouseEnter={(event) => mostrarTooltip(event, link.texto)}
      onMouseLeave={esconderTooltip}
    >
      <span className={styles.linkIcone}>
        <Icone nome={link.icone} />
      </span>
      <span className={styles.linkTexto}>{link.texto}</span>
    </Link>
  );
}

function MenuMobile({ aberto, alternarMenu, links }: { aberto: boolean; alternarMenu: () => void; links: LinkMenuItem[] }) {
  const pathname = usePathname();

  return (
    <nav className={styles.menuInferior} aria-label="Navegacao mobile">
      <button className={`${styles.itemMobile} ${aberto ? styles.itemMobileAtivo : ""}`} type="button" onClick={alternarMenu}>
        <span className={styles.iconeMobile}>
          <Icone nome="grid" />
        </span>
        <span className={styles.textoMobile}>Menu</span>
      </button>
      {links.map((link) => {
        const active = link.end ? pathname === link.rota : pathname.startsWith(link.rota);
        return (
          <Link key={link.texto} className={`${styles.itemMobile} ${link.destaque ? styles.itemMobileDestaque : ""} ${active ? styles.itemMobileAtivo : ""}`} href={link.rota}>
            <span className={styles.iconeMobile}>
              <Icone nome={link.icone} />
            </span>
            <span className={styles.textoMobile}>{link.texto}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const conteudoRef = useRef<HTMLElement | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [mobile, setMobile] = useState(false);
  const [tooltipMenu, setTooltipMenu] = useState<TooltipMenu | null>(null);
  const [perfilAberto, setPerfilAberto] = useState(false);
  const [menuSincronizado, setMenuSincronizado] = useState(false);
  const [secoesAbertas, setSecoesAbertas] = useState<Record<string, boolean>>(() =>
    menuPrincipal.reduce<Record<string, boolean>>((secoes, secao) => {
      secoes[secao.titulo] = true;
      return secoes;
    }, {}),
  );
  const [menuAberto, setMenuAberto] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const rawUser = localStorage.getItem("user");
    if (!token) {
      router.replace("/login");
      return;
    }
    if (rawUser) {
      try {
        setUser(JSON.parse(rawUser) as User);
      } catch {
        setUser(null);
      }
    }
  }, [router]);

  useEffect(() => {
    const atualizarTela = () => {
      const telaMobile = window.innerWidth <= MOBILE_BREAKPOINT;
      setMobile(telaMobile);
      setMenuAberto(telaMobile ? false : window.localStorage.getItem(MENU_ABERTO_KEY) !== "fechado");
      setMenuSincronizado(true);
    };
    atualizarTela();
    window.addEventListener("resize", atualizarTela);
    return () => window.removeEventListener("resize", atualizarTela);
  }, []);

  useEffect(() => {
    if (!menuSincronizado) return;
    if (!mobile) window.localStorage.setItem(MENU_ABERTO_KEY, menuAberto ? "aberto" : "fechado");
  }, [menuAberto, menuSincronizado, mobile]);

  const iniciais = (user?.name ?? "Usuario")
    .split(" ")
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();

  const mostrarTooltip = (event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>, texto: string) => {
    if (menuAberto || mobile) return;
    const posicao = event.currentTarget.getBoundingClientRect();
    setTooltipMenu({ texto, top: posicao.top + posicao.height / 2 });
  };

  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("company");
    router.push("/login");
  };

  return (
    <div className={`${styles.pagina} ${menuAberto ? styles.menuAberto : styles.menuFechado}`}>
      <header className={styles.cabecalho}>
        <div className={styles.areaLogo}>
          <BotaoMenu aberto={menuAberto} onClick={() => setMenuAberto((aberto) => !aberto)} />
          <BrandLogo variant="app" className={styles.logo} href="/dashboard" />
        </div>
        <div className={styles.acoesCabecalho}>
          <button className={styles.botaoCabecalho} type="button" aria-label="Notificacoes">
            <Icone nome="bell" />
          </button>
          <div className={styles.areaPopover}>
            <button className={styles.avatar} type="button" onClick={() => setPerfilAberto((aberto) => !aberto)}>
              {iniciais || "U"}
            </button>
            {perfilAberto && (
              <div className={styles.popoverConta} role="dialog" aria-label="Menu do perfil">
                <div className={styles.perfilResumo}>
                  <span className={styles.avatarGrande}>{iniciais || "U"}</span>
                  <div>
                    <strong>{user?.name ?? "Usuario"}</strong>
                    <small>Administrador</small>
                    <small>{user?.email ?? ""}</small>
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

      <aside className={styles.menuLateral} aria-label="Menu lateral">
        {mobile && (
          <div className={styles.topoMenuMobile}>
            <button className={styles.fecharMobile} type="button" onClick={() => setMenuAberto(false)} aria-label="Fechar menu">
              <Icone nome="x" />
            </button>
          </div>
        )}
        <div className={styles.scrollMenu} ref={menuRef}>
          {menuPrincipal.map((secao) => {
            const aberta = secoesAbertas[secao.titulo];
            return (
              <section className={`${styles.secaoMenu} ${aberta ? "" : styles.secaoFechada}`} key={secao.titulo}>
                <h2>
                  <button
                    className={styles.botaoSecao}
                    type="button"
                    onClick={() => setSecoesAbertas((secoes) => ({ ...secoes, [secao.titulo]: !secoes[secao.titulo] }))}
                    aria-expanded={aberta}
                  >
                    <span>{secao.titulo}</span>
                    <span className={styles.setaSecao} aria-hidden="true" />
                  </button>
                </h2>
                <div className={styles.painelSecao} data-aberto={!menuAberto || aberta}>
                  <nav className={styles.listaLinks}>
                    {secao.links.map((link) => (
                      <LinkMenu
                        key={link.texto}
                        link={link}
                        fecharMenuMobile={() => mobile && setMenuAberto(false)}
                        mostrarTooltip={mostrarTooltip}
                        esconderTooltip={() => setTooltipMenu(null)}
                      />
                    ))}
                  </nav>
                </div>
              </section>
            );
          })}
        </div>
        <ShellScrollbar className={styles.scrollbarMenu} scrollerRef={menuRef} />
      </aside>

      <main className={styles.conteudo} ref={conteudoRef}>
        <div className={styles.caixaConteudo}>{children}</div>
      </main>
      <ShellScrollbar className={styles.scrollbarConteudo} scrollerRef={conteudoRef} />
      {mobile && <MenuMobile aberto={menuAberto} alternarMenu={() => setMenuAberto((aberto) => !aberto)} links={menuMobile} />}
      {tooltipMenu && (
        <div className={styles.tooltipMenu} style={{ top: tooltipMenu.top }} role="tooltip">
          {tooltipMenu.texto}
        </div>
      )}
    </div>
  );
}
