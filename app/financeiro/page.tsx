import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Financeiro.module.css";

const metrics = [["Faturamento", "R$ 214,8 mil", "+14,2% no mes"], ["Lucro", "R$ 58,6 mil", "margem 27,3%"], ["Gastos ads", "R$ 18,4 mil", "8,6% da receita"], ["Fluxo caixa", "R$ 91,2 mil", "saldo projetado"]];
const rows = [
  ["Kit Organizadores Premium", "Shopee", "R$ 28,7 mil", "R$ 12,4 mil", "R$ 2,1 mil", "49%", "Alto"],
  ["Suporte Articulado Pro", "Mercado Livre", "R$ 21,2 mil", "R$ 9,8 mil", "R$ 1,6 mil", "46%", "Alto"],
  ["Cabo Turbo USB-C", "Amazon", "R$ 9,4 mil", "R$ 6,8 mil", "R$ 1,2 mil", "15%", "Baixo"],
];

export default function FinanceiroPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}><div><span className={styles.eyebrow}>Gestao</span><h1>Financeiro</h1><p>Controle lucro, faturamento, gastos ads, margem, fluxo de caixa e marketplaces mais lucrativos.</p></div><button className={styles.button} type="button">Exportar</button></section>
        <section className={styles.toolbar}>
          <label className={styles.field}><span>Buscar</span><input placeholder="Produto, marketplace, campanha ou lancamento" /></label>
          <label className={styles.field}><span>Marketplace</span><select><option>Todos</option></select></label>
          <label className={styles.field}><span>Periodo</span><select><option>Este mes</option></select></label>
          <label className={styles.field}><span>Categoria</span><select><option>Todas</option></select></label>
        </section>
        <section className={styles.metrics}>{metrics.map(([l, v, d]) => <article className={styles.metric} key={l}><span>{l}</span><strong>{v}</strong><small>{d}</small></article>)}</section>
        <section className={styles.grid}>
          <article className={styles.panel}><header className={styles.panelHeader}><div><span className={styles.eyebrow}>Margem</span><h2>Produtos mais lucrativos</h2></div></header><div className={styles.tableWrap}><table><thead><tr>{["Produto", "Marketplace", "Receita", "Custo", "Ads", "Margem", "Status"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={`${r[0]}-${c}`}>{i === r.length - 1 ? <span className={`${styles.badge} ${c === "Baixo" ? styles.badgeAlert : ""}`}>{c}</span> : c}</td>)}</tr>)}</tbody></table></div></article>
          <aside className={styles.stack}><article className={styles.panel}><header className={styles.panelHeader}><div><span className={styles.eyebrow}>Fluxo caixa</span><h2>Resumo</h2></div></header><div className={styles.chart}>{[["Receitas", "100%"], ["Custos", "64%"], ["Ads", "9%"], ["Lucro", "27%"]].map(([label, value]) => <div className={styles.chartRow} key={label}><strong>{label}</strong><div className={styles.bar}><span style={{ width: value }} /></div><small>{value}</small></div>)}</div></article></aside>
        </section>
      </main>
    </AppLayout>
  );
}
