import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Configuracoes.module.css";

const metrics = [["Integracoes", "6", "5 ativas"], ["Webhooks", "12", "99,8% sucesso"], ["Workers", "4", "operando"], ["API Keys", "3", "1 expira em breve"]];
const rows = [
  ["Shopee API", "Integracao", "Producao", "2 min atras", "Sistema", "Ativo"],
  ["Mercado Livre API", "Integracao", "Producao", "8 min atras", "Sistema", "Ativo"],
  ["Amazon SP-API", "Integracao", "Producao", "15 min atras", "Sistema", "Ativo"],
  ["Webhook Pedidos", "Webhook", "Producao", "1 min atras", "Operacao", "Ativo"],
  ["Key Analytics", "API Key", "Producao", "28 dias atras", "Admin", "Baixo"],
];

export default function ConfiguracoesPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}><div><span className={styles.eyebrow}>Sistema</span><h1>Configuracoes</h1><p>Gerencie integracoes, tokens APIs, webhooks, notificacoes, aparencia, IA, workers, seguranca, sessoes e API Keys.</p></div><button className={styles.button} type="button">Salvar</button></section>
        <section className={styles.toolbar}>
          <label className={styles.field}><span>Buscar</span><input placeholder="Integracao, token, webhook ou chave" /></label>
          <label className={styles.field}><span>Modulo</span><select><option>Todos</option></select></label>
          <label className={styles.field}><span>Status</span><select><option>Todos</option></select></label>
          <label className={styles.field}><span>Ambiente</span><select><option>Producao</option></select></label>
        </section>
        <section className={styles.metrics}>{metrics.map(([l, v, d]) => <article className={styles.metric} key={l}><span>{l}</span><strong>{v}</strong><small>{d}</small></article>)}</section>
        <section className={styles.grid}>
          <article className={styles.panel}><header className={styles.panelHeader}><div><span className={styles.eyebrow}>Recursos</span><h2>Integracoes e chaves</h2></div></header><div className={styles.tableWrap}><table><thead><tr>{["Recurso", "Tipo", "Ambiente", "Ultima atividade", "Responsavel", "Status"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={`${r[0]}-${c}`}>{i === r.length - 1 ? <span className={`${styles.badge} ${c === "Baixo" ? styles.badgeAlert : ""}`}>{c}</span> : c}</td>)}</tr>)}</tbody></table></div></article>
          <aside className={styles.stack}><article className={styles.panel}><header className={styles.panelHeader}><div><span className={styles.eyebrow}>Sistema</span><h2>Configuracoes rapidas</h2></div></header><div className={styles.settings}>{["Notificacoes", "Aparencia compacta", "IA automatica", "Workers", "Seguranca"].map((item) => <div className={styles.setting} key={item}><div><strong>{item}</strong><span>Controle ativo do sistema</span></div><span className={styles.switch} /></div>)}</div></article></aside>
        </section>
      </main>
    </AppLayout>
  );
}
