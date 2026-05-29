import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Pedidos.module.css";

const resumo = [
  { label: "Pedidos hoje", value: "385", detail: "Shopee" },
  { label: "Receita", value: "R$ 42,8 mil", detail: "ultimas 24h" },
  { label: "Aguardando acao", value: "67", detail: "operacao" },
  { label: "Atrasos", value: "7", detail: "prioridade" },
];

const fluxo = [
  { label: "Recentes", total: "38", hint: "novos pedidos" },
  { label: "Historicos", total: "2.481", hint: "arquivo completo" },
  { label: "Para reservar", total: "0", hint: "estoque" },
  { label: "Para emitir", total: "1", hint: "nota fiscal" },
  { label: "Para enviar", total: "24", hint: "separacao" },
  { label: "Para imprimir", total: "9", hint: "etiquetas" },
  { label: "Para retirada", total: "15", hint: "agencia" },
  { label: "Enviado", total: "219", hint: "em transito" },
  { label: "Entregue", total: "74", hint: "finalizados" },
  { label: "Devolucoes", total: "5", hint: "pos-venda" },
  { label: "Cancelados", total: "3", hint: "cancelamentos" },
];

const pedidos = [
  {
    id: "#UP7EJL011010",
    shopeeId: "260528KUAV5X93",
    produto: "340606474315",
    descricao: "C/ 10 Laminas",
    imagem: "A",
    quantidade: "x 1",
    valor: "R$ 24,59",
    cliente: "P******o",
    local: "Salvador, Bahia",
    pagamento: "Nao pago",
    nota: "Pendente",
    envio: "Shopee Express",
    rastreio: "Aguardando etiqueta",
    prazo: "Hoje 12:43",
    status: "Nao pago",
    acao: "Cobrar",
  },
  {
    id: "#UP7EJL011009",
    shopeeId: "260528KR9R3QS2",
    produto: "219178289736",
    descricao: "60 cm 1 Und",
    imagem: "B",
    quantidade: "x 1",
    valor: "R$ 21,11",
    cliente: "Wallace Gomes da Si...",
    local: "Leme, Sao Paulo",
    pagamento: "Pago",
    nota: "Emitida",
    envio: "Shopee Express",
    rastreio: "BR2648984209559",
    prazo: "Hoje 18:00",
    status: "Para retirada",
    acao: "Processar",
  },
  {
    id: "#UP7EJL011006",
    shopeeId: "260528SH4P81ZX",
    produto: "872663449120",
    descricao: "Kit 3 Pecas",
    imagem: "C",
    quantidade: "x 2",
    valor: "R$ 198,72",
    cliente: "Marina C******a",
    local: "Curitiba, Parana",
    pagamento: "Pago",
    nota: "Pendente",
    envio: "Shopee Express",
    rastreio: "Etiqueta pendente",
    prazo: "Amanha 10:24",
    status: "Para enviar",
    acao: "Etiqueta",
  },
  {
    id: "#UP7EJL011003",
    shopeeId: "260527DV3L9RT1",
    produto: "551902887410",
    descricao: "Organizador Premium",
    imagem: "D",
    quantidade: "x 1",
    valor: "R$ 89,90",
    cliente: "Bruno F******s",
    local: "Recife, Pernambuco",
    pagamento: "Pago",
    nota: "Emitida",
    envio: "Shopee Express",
    rastreio: "BR99881230001",
    prazo: "30/05/2026",
    status: "Enviado",
    acao: "Rastrear",
  },
];

function Icone({ tipo }: { tipo: "search" | "sort" | "next" }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
    sort: (
      <>
        <path d="M4 7h11" />
        <path d="M4 12h8" />
        <path d="M4 17h5" />
        <path d="m17 9 3 3-3 3" />
      </>
    ),
    next: <path d="m9 6 6 6-6 6" />,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[tipo]}
    </svg>
  );
}

export default function PedidosPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}>
          <div>
            <span>Operacao Shopee</span>
            <h1>Pedidos</h1>
            <p>Fluxo simples para acompanhar, separar, emitir, imprimir, enviar e resolver pedidos da Shopee.</p>
          </div>
          <div className={styles.headerActions}>
            <button type="button">Sincronizar Shopee</button>
            <button type="button">Exportar</button>
          </div>
        </section>

        <section className={styles.summaryGrid} aria-label="Resumo dos pedidos Shopee">
          {resumo.map((item) => (
            <article className={styles.summaryCard} key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <small>{item.detail}</small>
            </article>
          ))}
        </section>

        <section className={styles.flowPanel} aria-label="Fluxo dos pedidos Shopee">
          <header className={styles.sectionHeader}>
            <div>
              <span>Fluxo do pedido</span>
              <h2>Etapas da operacao</h2>
            </div>
            <label className={styles.quickMode}>
              <input type="checkbox" />
              <span />
              <b>Modo rapido</b>
            </label>
          </header>
          <div className={styles.flowGrid}>
            {fluxo.map((item, index) => (
              <button className={`${styles.flowCard} ${index === 0 ? styles.flowCardAtivo : ""}`} type="button" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.total}</strong>
                <small>{item.hint}</small>
              </button>
            ))}
          </div>
        </section>

        <section className={styles.filtersBar} aria-label="Filtros de pedidos">
          <label className={styles.searchBox}>
            <select defaultValue="pedido">
              <option value="pedido">Pedido / SKU</option>
              <option value="cliente">Cliente</option>
              <option value="rastreio">Rastreio</option>
            </select>
            <input placeholder="Buscar pedido, cliente, SKU ou rastreio" />
            <Icone tipo="search" />
          </label>

          <label className={styles.filterSelect}>
            <span>Periodo</span>
            <div className={styles.periodControl} role="group" aria-label="Periodo do pedido">
              <input type="date" defaultValue="2026-04-29" aria-label="Data inicial" />
              <input type="time" step="1" defaultValue="00:00:00" aria-label="Hora inicial" />
              <b>~</b>
              <input type="date" defaultValue="2026-05-28" aria-label="Data final" />
              <input type="time" step="1" defaultValue="23:59:59" aria-label="Hora final" />
            </div>
          </label>

          <label className={styles.filterSelect}>
            <span>Pagamento</span>
            <select defaultValue="Todos">
              <option>Todos</option>
              <option>Pago</option>
              <option>Nao pago</option>
              <option>Reembolso</option>
            </select>
          </label>

          <label className={styles.filterSelect}>
            <span>Nota fiscal</span>
            <select defaultValue="Todas">
              <option>Todas</option>
              <option>Pendente</option>
              <option>Emitida</option>
              <option>Falha</option>
            </select>
          </label>

          <label className={styles.filterSelect}>
            <span>Envio</span>
            <select defaultValue="Todos">
              <option>Todos</option>
              <option>Shopee Express</option>
              <option>Agencia Shopee</option>
              <option>Coleta</option>
            </select>
          </label>
        </section>

        <section className={styles.tablePanel}>
          <header className={styles.tableToolbar}>
            <div className={styles.bulkActions}>
              <span>Selecionados <b>0</b></span>
              <button type="button">Reservar estoque</button>
              <button type="button">Emitir nota</button>
              <button type="button">Imprimir etiquetas</button>
            </div>
            <div className={styles.tableMeta}>
              <button type="button">
                Ordem <Icone tipo="sort" />
              </button>
              <span>Total 385</span>
              <span>1/8</span>
              <button className={styles.pageButton} type="button" aria-label="Proxima pagina">
                <Icone tipo="next" />
              </button>
              <select defaultValue="50">
                <option value="50">50/pag.</option>
                <option value="100">100/pag.</option>
              </select>
            </div>
          </header>

          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>
                    <input type="checkbox" aria-label="Selecionar todos" />
                  </th>
                  <th>Pedido</th>
                  <th>Produto</th>
                  <th>Cliente</th>
                  <th>Pagamento</th>
                  <th>Nota</th>
                  <th>Envio</th>
                  <th>Prazo</th>
                  <th>Status</th>
                  <th>Acoes</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((pedido) => (
                  <tr key={pedido.id}>
                    <td>
                      <input type="checkbox" aria-label={`Selecionar ${pedido.id}`} />
                    </td>
                    <td>
                      <div className={styles.orderCell}>
                        <a href="#">{pedido.id}</a>
                        <span>{pedido.shopeeId}</span>
                      </div>
                    </td>
                    <td>
                      <div className={styles.produtoCell}>
                        <div className={`${styles.thumb} ${styles[`thumb${pedido.imagem}`]}`} />
                        <div>
                          <strong>{pedido.produto}</strong>
                          <span>{pedido.descricao}</span>
                          <small>{pedido.quantidade} - {pedido.valor}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className={styles.stackCell}>
                        <strong>{pedido.cliente}</strong>
                        <span>{pedido.local}</span>
                      </div>
                    </td>
                    <td>{pedido.pagamento}</td>
                    <td>{pedido.nota}</td>
                    <td>
                      <div className={styles.stackCell}>
                        <strong>{pedido.envio}</strong>
                        <span>{pedido.rastreio}</span>
                      </div>
                    </td>
                    <td>{pedido.prazo}</td>
                    <td>
                      <span className={styles.status}>{pedido.status}</span>
                    </td>
                    <td>
                      <div className={styles.acoesCell}>
                        <a href="#">{pedido.acao}</a>
                        <button type="button">Mais</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </AppLayout>
  );
}
