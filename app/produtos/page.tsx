import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Produtos.module.css";

const metrics = [
  ["Produtos ativos", "1.248", "96% publicados"],
  ["Estoque baixo", "17", "repor em 48h"],
  ["CTR medio", "4,8%", "+0,7 p.p."],
  ["Vendas 7 dias", "R$ 82,4 mil", "+12,2%"],
];

const rows = [
  ["Kit Organizadores Premium", "ORG-778", "Shopee", "R$ 89,90", "142", "6,2%", "Ativo"],
  ["Suporte Articulado Pro", "SUP-221", "Mercado Livre", "R$ 129,00", "38", "4,7%", "Ativo"],
  ["Cabo Turbo USB-C", "CAB-908", "Amazon", "R$ 29,90", "11", "2,1%", "Baixo"],
  ["Luminaria Smart Desk", "LUM-330", "Shopee", "R$ 159,90", "64", "5,5%", "Ativo"],
  ["Mochila Urbana 20L", "MOC-114", "Mercado Livre", "R$ 219,00", "7", "1,8%", "Baixo"],
];

export default function ProdutosPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}>
          <div>
            <span className={styles.eyebrow}>Catalogo</span>
            <h1>Produtos</h1>
            <p>Controle produtos, estoque, preco, vendas, CTR, SKU, imagens, analytics e insights IA.</p>
          </div>
          <button className={styles.button} type="button">Novo produto</button>
        </section>

        <section className={styles.toolbar}>
          <label className={styles.field}><span>Buscar</span><input placeholder="Produto, SKU, EAN ou marketplace" /></label>
          <label className={styles.field}><span>Marketplace</span><select><option>Todos</option></select></label>
          <label className={styles.field}><span>Estoque</span><select><option>Todos</option></select></label>
          <label className={styles.field}><span>Categoria</span><select><option>Todas</option></select></label>
        </section>

        <section className={styles.metrics}>
          {metrics.map(([label, value, detail]) => <article className={styles.metric} key={label}><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>)}
        </section>

        <section className={styles.grid}>
          <article className={styles.panel}>
            <header className={styles.panelHeader}><div><span className={styles.eyebrow}>Lista</span><h2>Tabela de produtos</h2></div></header>
            <div className={styles.tableWrap}>
              <table><thead><tr>{["Produto", "SKU", "Marketplace", "Preco", "Estoque", "CTR", "Status"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>{rows.map((row) => <tr key={row[1]}>{row.map((cell, index) => <td key={cell}>{index === row.length - 1 ? <span className={`${styles.badge} ${cell === "Baixo" ? styles.badgeAlert : ""}`}>{cell}</span> : cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </article>

          <aside className={styles.stack}>
            <article className={styles.panel}>
              <header className={styles.panelHeader}><div><span className={styles.eyebrow}>IA</span><h2>Insights produto</h2></div></header>
              <div className={styles.cards}>
                <div className={styles.miniCard}><div><strong>Imagem principal fraca</strong><span>Produtos com CTR abaixo de 2,5%.</span></div><b>Alta</b></div>
                <div className={styles.miniCard}><div><strong>Potencial de preco</strong><span>Cinco SKUs suportam reajuste.</span></div><b>+6%</b></div>
                <div className={styles.miniCard}><div><strong>Reposicao sugerida</strong><span>Giro acelerado em itens criticos.</span></div><b>17</b></div>
              </div>
            </article>
          </aside>
        </section>
      </main>
    </AppLayout>
  );
}
