import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./IaInsights.module.css";

const metrics = [["Insights novos", "28", "12 alta prioridade"], ["Alertas IA", "9", "3 criticos"], ["Potencial receita", "R$ 12,6 mil", "semanal"], ["Acoes sugeridas", "41", "catalogo e ads"]];
const rows = [
  ["Produto ruim", "Cabo Turbo USB-C", "CTR -41%", "Nova imagem e titulo", "Alto"],
  ["Produto potencial", "Kit Organizadores", "+R$ 4,2 mil", "Aumentar estoque", "Alto"],
  ["Campanha ruim", "Outlet Acessorios", "ROAS 0,8x", "Pausar campanha", "Alto"],
  ["Preco", "Suporte Articulado", "+6% margem", "Reajustar preco", "Medio"],
];

export default function IaInsightsPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}>
          <div><span className={styles.eyebrow}>Inteligencia</span><h1>IA Insights</h1><p>Central inteligente com sugestoes, alertas, produtos ruins, produtos com potencial e resumo diario.</p></div>
          <button className={styles.button} type="button">Gerar resumo</button>
        </section>
        <section className={styles.toolbar}>
          <label className={styles.field}><span>Buscar</span><input placeholder="Alerta, produto, campanha ou recomendacao" /></label>
          <label className={styles.field}><span>Prioridade</span><select><option>Todas</option></select></label>
          <label className={styles.field}><span>Tipo</span><select><option>Todos</option></select></label>
          <label className={styles.field}><span>Marketplace</span><select><option>Todos</option></select></label>
        </section>
        <section className={styles.metrics}>{metrics.map(([l, v, d]) => <article className={styles.metric} key={l}><span>{l}</span><strong>{v}</strong><small>{d}</small></article>)}</section>
        <section className={styles.grid}>
          <article className={styles.panel}><header className={styles.panelHeader}><div><span className={styles.eyebrow}>Analises</span><h2>Insights automaticos</h2></div></header><div className={styles.tableWrap}><table><thead><tr>{["Tipo", "Origem", "Impacto", "Acao sugerida", "Prioridade"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[1]}>{r.map((c, i) => <td key={`${r[1]}-${c}`}>{i === r.length - 1 ? <span className={styles.badge}>{c}</span> : c}</td>)}</tr>)}</tbody></table></div></article>
          <aside className={styles.stack}><article className={styles.panel}><header className={styles.panelHeader}><div><span className={styles.eyebrow}>Resumo diario</span><h2>Prioridades</h2></div></header><div className={styles.cards}>
            <div className={styles.miniCard}><div><strong>Repor estoque</strong><span>Produtos de maior giro podem perder receita.</span></div><b>R$ 3,6 mil</b></div>
            <div className={styles.miniCard}><div><strong>Oportunidade de margem</strong><span>Tres produtos aceitam ajuste.</span></div><b>+6%</b></div>
            <div className={styles.miniCard}><div><strong>Midia paga</strong><span>Verba pode migrar para campanhas melhores.</span></div><b>2 ads</b></div>
          </div></article></aside>
        </section>
      </main>
    </AppLayout>
  );
}
