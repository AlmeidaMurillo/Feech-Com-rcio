import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./ShopeeAds.module.css";

const metrics = [["Investimento", "R$ 8,4 mil", "ultimos 7 dias"], ["ROAS", "4,7x", "+0,8"], ["CPC medio", "R$ 0,38", "-9,4%"], ["Conversao", "6,1%", "+1,2 p.p."]];
const rows = [
  ["Top Casa Maio", "Kit Organizadores", "6,8%", "R$ 0,31", "38%", "5,8x", "Ativo"],
  ["Boost Eletronicos", "Cabo Turbo USB-C", "2,2%", "R$ 0,52", "9%", "1,7x", "Ruim"],
  ["Desk Setup", "Luminaria Smart", "5,4%", "R$ 0,35", "31%", "4,9x", "Ativo"],
  ["Outlet Acessorios", "Mochila Urbana", "1,9%", "R$ 0,61", "-4%", "0,8x", "Ruim"],
];

export default function ShopeeAdsPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}>
          <div><span className={styles.eyebrow}>Midia</span><h1>Shopee Ads</h1><p>Gerencie campanhas, CTR, CPC, ROI, ROAS, conversao, graficos e sugestoes IA.</p></div>
          <button className={styles.button} type="button">Nova campanha</button>
        </section>
        <section className={styles.toolbar}>
          <label className={styles.field}><span>Buscar</span><input placeholder="Campanha, anuncio, produto ou SKU" /></label>
          <label className={styles.field}><span>Campanha</span><select><option>Todas</option></select></label>
          <label className={styles.field}><span>Status</span><select><option>Todos</option></select></label>
          <label className={styles.field}><span>Objetivo</span><select><option>Todos</option></select></label>
        </section>
        <section className={styles.metrics}>{metrics.map(([l, v, d]) => <article className={styles.metric} key={l}><span>{l}</span><strong>{v}</strong><small>{d}</small></article>)}</section>
        <section className={styles.grid}>
          <article className={styles.panel}>
            <header className={styles.panelHeader}><div><span className={styles.eyebrow}>Ads</span><h2>Campanhas e anuncios</h2></div></header>
            <div className={styles.tableWrap}><table><thead><tr>{["Campanha", "Produto", "CTR", "CPC", "ROI", "ROAS", "Status"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={`${r[0]}-${c}`}>{i === r.length - 1 ? <span className={`${styles.badge} ${c === "Ruim" ? styles.badgeAlert : ""}`}>{c}</span> : c}</td>)}</tr>)}</tbody></table></div>
          </article>
          <aside className={styles.stack}>
            <article className={styles.panel}><header className={styles.panelHeader}><div><span className={styles.eyebrow}>IA</span><h2>Sugestoes</h2></div></header><div className={styles.cards}>
              <div className={styles.miniCard}><div><strong>Pausar campanha</strong><span>Outlet Acessorios abaixo do ROAS minimo.</span></div><b>R$ 420</b></div>
              <div className={styles.miniCard}><div><strong>Aumentar lance</strong><span>Retarget Campeoes pode escalar.</span></div><b>+18%</b></div>
              <div className={styles.miniCard}><div><strong>Trocar criativo</strong><span>Boost Eletronicos com CTR baixo.</span></div><b>CTR</b></div>
            </div></article>
          </aside>
        </section>
      </main>
    </AppLayout>
  );
}
