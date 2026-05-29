"use client";

import { useState } from "react";
import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Dashboard.module.css";

type ChartPoint = {
  label: string;
  quantidade: number;
  valor: number;
};

type Periodo = "hoje" | "trinta";

const resumo = [
  ["Receita hoje", "R$ 42.860", "+12,4%"],
  ["Pedidos pagos", "384", "71 em fila"],
  ["Lucro estimado", "R$ 11.920", "27,8%"],
  ["Ads / ROAS", "R$ 2.740", "5,3x"],
];

const lojas = ["Todas as Lojas", "Mercado Livre", "Shopee", "Amazon"];

const vendasHoje: ChartPoint[] = [
  { label: "00:00", quantidade: 0, valor: 0 },
  { label: "02:00", quantidade: 28, valor: 25 },
  { label: "04:00", quantidade: 28, valor: 24 },
  { label: "06:00", quantidade: 28, valor: 22 },
  { label: "08:00", quantidade: 0, valor: 0 },
  { label: "10:00", quantidade: 28, valor: 20 },
  { label: "12:00", quantidade: 55, valor: 55 },
  { label: "14:00", quantidade: 28, valor: 54 },
  { label: "16:00", quantidade: 28, valor: 18 },
  { label: "18:00", quantidade: 0, valor: 0 },
  { label: "20:00", quantidade: 0, valor: 0 },
  { label: "22:00", quantidade: 0, valor: 0 },
  { label: "24:00", quantidade: 0, valor: 0 },
];

const vendasTrintaDias: ChartPoint[] = [
  { label: "01", quantidade: 24, valor: 18 },
  { label: "03", quantidade: 35, valor: 30 },
  { label: "05", quantidade: 22, valor: 24 },
  { label: "07", quantidade: 44, valor: 39 },
  { label: "09", quantidade: 31, valor: 28 },
  { label: "11", quantidade: 55, valor: 50 },
  { label: "13", quantidade: 48, valor: 46 },
  { label: "15", quantidade: 41, valor: 44 },
  { label: "17", quantidade: 30, valor: 31 },
  { label: "19", quantidade: 52, valor: 49 },
  { label: "21", quantidade: 38, valor: 37 },
  { label: "23", quantidade: 28, valor: 26 },
  { label: "25", quantidade: 46, valor: 43 },
  { label: "27", quantidade: 50, valor: 47 },
  { label: "29", quantidade: 33, valor: 32 },
];

const salesData = {
  hoje: {
    venda: "R$ 278,79",
    pedidos: "11",
    pontos: vendasHoje,
  },
  trinta: {
    venda: "R$ 86.420,10",
    pedidos: "692",
    pontos: vendasTrintaDias,
  },
};

const tarefas = [
  {
    titulo: "Pedidos",
    descricao: "O que precisa ser separado, emitido, impresso ou enviado.",
    link: "/pedidos",
    itens: [
      ["Para Reservar", "12", "atencao"],
      ["Para Emitir", "18", "ok"],
      ["Para Enviar", "24", "ok"],
      ["Expiram em breve", "8", "atencao"],
      ["Para Imprimir", "9", "ok"],
      ["Retirada", "15", "ok"],
      ["Falha na Retirada", "2", "erro"],
      ["Devolucoes", "6", "atencao"],
    ],
  },
  {
    titulo: "Estoque",
    descricao: "Produtos que podem travar vendas ou precisam de reposicao.",
    link: "/estoque",
    itens: [
      ["Estoque baixo", "17", "atencao"],
      ["Sem estoque", "4", "erro"],
      ["Campeoes para repor", "6", "atencao"],
      ["Produtos parados", "31", "neutro"],
    ],
  },
  {
    titulo: "SAC",
    descricao: "Mensagens, reclamacoes e reembolsos que precisam de resposta.",
    link: "/sac",
    itens: [
      ["Perguntas pendentes", "9", "ok"],
      ["Mensagens nao lidas", "12", "ok"],
      ["Reclamacoes pendentes", "3", "atencao"],
      ["Reembolso pendente", "5", "atencao"],
    ],
  },
];

const avisos = [
  ["Enviar pedidos antes das 16h", "8 pedidos podem atrasar se nao forem postados hoje.", "Alta"],
  ["Produto campeao com estoque baixo", "Kit Laminas 10un tem 42 unidades e giro acelerado.", "Media"],
  ["Campanha com ROAS baixo", "Outlet estoque gastou R$ 380 com retorno abaixo do minimo.", "Media"],
  ["SAC acima do ideal", "3 conversas passaram do SLA recomendado.", "Baixa"],
];

const statusLoja = [
  ["Nota da loja", "4,9/5"],
  ["Envio no prazo", "98,4%"],
  ["Cancelamento", "1,1%"],
  ["Chat respondido", "96%"],
];

const chart = {
  width: 760,
  height: 260,
  left: 42,
  right: 714,
  top: 18,
  bottom: 212,
  max: 60,
};

function scaleY(value: number) {
  return chart.bottom - (value / chart.max) * (chart.bottom - chart.top);
}

function getX(index: number, total: number) {
  return chart.left + (index / Math.max(total - 1, 1)) * (chart.right - chart.left);
}

function getLinePath(points: ChartPoint[]) {
  return points
    .map((point, index) => {
      const x = getX(index, points.length);
      const y = scaleY(point.valor);
      if (index === 0) return `M ${x} ${y}`;

      const previousX = getX(index - 1, points.length);
      const previousY = scaleY(points[index - 1].valor);
      const distance = x - previousX;
      return `C ${previousX + distance * 0.5} ${previousY}, ${x - distance * 0.5} ${y}, ${x} ${y}`;
    })
    .join(" ");
}

function formatTooltipValue(value: number, periodo: Periodo) {
  if (periodo === "hoje") return `R$ ${value.toFixed(2).replace(".", ",")}`;
  return `R$ ${(value * 1000).toLocaleString("pt-BR")}`;
}

export default function DashboardPage() {
  const [lojaAtiva, setLojaAtiva] = useState(lojas[0]);
  const [periodo, setPeriodo] = useState<Periodo>("hoje");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dados = salesData[periodo];
  const linePath = getLinePath(dados.pontos);
  const activePoint = activeIndex === null ? null : dados.pontos[activeIndex];
  const activeX = activeIndex === null ? 0 : getX(activeIndex, dados.pontos.length);
  const activeY = activePoint ? scaleY(activePoint.valor) : 0;
  const tooltipX = Math.min(Math.max(activeX - 70, chart.left), chart.right - 140);
  const tooltipY = Math.max(activeY - 78, chart.top + 4);

  return (
    <AppLayout>
      <main className={styles.screen}>
        <div className={styles.inner}>
          <section className={styles.notice}>
            <span aria-hidden="true">!</span>
            <p>Verifique seus pedidos criticos antes do horario de coleta da Shopee.</p>
            <a href="/pedidos">Ver agora</a>
          </section>

          <section className={styles.salesCard}>
            <header className={styles.salesTabs}>
              <nav aria-label="Filtro de loja">
                {lojas.map((loja) => (
                  <button
                    className={loja === lojaAtiva ? styles.tabAtiva : ""}
                    type="button"
                    onClick={() => setLojaAtiva(loja)}
                    key={loja}
                  >
                    {loja}
                  </button>
                ))}
              </nav>
              <a href="/dashboard">Mais</a>
            </header>

            <div className={styles.salesSummary}>
              <div>
                <strong>{dados.venda}</strong>
                <span>Valor de vendas validas</span>
              </div>
              <div>
                <strong>{dados.pedidos}</strong>
                <span>Pedidos validos</span>
              </div>
              <div className={styles.salesActions}>
                <button className={periodo === "hoje" ? styles.actionActive : ""} type="button" onClick={() => setPeriodo("hoje")}>
                  Vendas de hoje
                </button>
                <button className={periodo === "trinta" ? styles.actionActive : ""} type="button" onClick={() => setPeriodo("trinta")}>
                  Ultimos 30 dias
                </button>
              </div>
            </div>

            <div className={styles.chart} aria-label={`Grafico de vendas - ${lojaAtiva}`}>
              <svg className={styles.chartSvg} viewBox={`0 0 ${chart.width} ${chart.height}`} role="img" onPointerLeave={() => setActiveIndex(null)}>
                {[50, 40, 30, 20, 10, 0].map((tick) => {
                  const y = scaleY(tick);
                  return (
                    <g key={tick}>
                      <line className={styles.gridLine} x1={chart.left} x2={chart.right} y1={y} y2={y} />
                      <text className={styles.axisText} x={chart.left - 10} y={y + 4} textAnchor="end">{tick}</text>
                    </g>
                  );
                })}

                {[2, 1.5, 1, 0.5, 0].map((tick) => {
                  const y = chart.top + ((2 - tick) / 2) * (chart.bottom - chart.top);
                  return (
                    <text className={styles.axisText} x={chart.right + 12} y={y + 4} key={tick}>
                      {tick}
                    </text>
                  );
                })}

                <line className={styles.axisLine} x1={chart.left} x2={chart.right} y1={chart.bottom} y2={chart.bottom} />

                {dados.pontos.map((ponto, index) => {
                  const x = getX(index, dados.pontos.length);
                  const barHeight = chart.bottom - scaleY(ponto.quantidade);
                  return (
                    <g key={`${ponto.label}-${index}`}>
                      <rect className={styles.chartBar} x={x - 7} y={scaleY(ponto.quantidade)} width="14" height={barHeight} rx="1" />
                      <text className={styles.axisText} x={x} y={chart.bottom + 20} textAnchor="middle">{ponto.label}</text>
                    </g>
                  );
                })}

                <path className={styles.chartLine} d={linePath} />

                {dados.pontos.map((ponto, index) => {
                  const x = getX(index, dados.pontos.length);
                  return (
                    <rect
                      className={styles.hoverZone}
                      x={x - 22}
                      y={chart.top}
                      width="44"
                      height={chart.bottom - chart.top}
                      key={`hover-${ponto.label}`}
                      onPointerEnter={() => setActiveIndex(index)}
                      onPointerMove={() => setActiveIndex(index)}
                    />
                  );
                })}

                {activePoint ? (
                  <g className={styles.tooltipLayer}>
                    <line className={styles.hoverLine} x1={activeX} x2={activeX} y1={chart.top} y2={chart.bottom} />
                    <circle className={styles.hoverDot} cx={activeX} cy={activeY} r="4.5" />
                    <g transform={`translate(${tooltipX} ${tooltipY})`}>
                      <rect className={styles.tooltipBox} width="140" height="64" rx="7" />
                      <text className={styles.tooltipTitle} x="10" y="18">{activePoint.label}</text>
                      <text className={styles.tooltipText} x="10" y="38">Vendas: {formatTooltipValue(activePoint.valor, periodo)}</text>
                      <text className={styles.tooltipText} x="10" y="54">Pedidos: {activePoint.quantidade}</text>
                    </g>
                  </g>
                ) : null}
              </svg>
            </div>

            <div className={styles.legenda}>
              <span><i className={styles.lineLegend} />Valor total de vendas (R$)</span>
              <span><i className={styles.barLegend} />Quantidade de vendas</span>
            </div>
          </section>

          <section className={styles.layout}>
            <div className={styles.mainColumn}>
              <section className={styles.resumoGrid} aria-label="Resumo da loja">
                {resumo.map(([titulo, valor, detalhe]) => (
                  <article className={styles.resumoCard} key={titulo}>
                    <span>{titulo}</span>
                    <strong>{valor}</strong>
                    <small>{detalhe}</small>
                  </article>
                ))}
              </section>

              <section className={styles.card}>
                <header className={styles.cardHeader}>
                  <div>
                    <span>Hoje</span>
                    <h1>Tarefas</h1>
                    <p>Comece pelos itens com ponto amarelo ou vermelho. Os verdes estao dentro do fluxo normal.</p>
                  </div>
                  <a href="/pedidos">Abrir pedidos</a>
                </header>

                <div className={styles.tarefas}>
                  {tarefas.map((grupo) => (
                    <section className={styles.grupo} key={grupo.titulo}>
                      <header className={styles.grupoHeader}>
                        <div>
                          <h2>{grupo.titulo}</h2>
                          <p>{grupo.descricao}</p>
                        </div>
                        <a href={grupo.link}>Abrir</a>
                      </header>
                      <div className={styles.tarefaGrid}>
                        {grupo.itens.map(([titulo, total, status]) => (
                          <article className={styles.tarefa} key={titulo}>
                            <strong>{total}</strong>
                            <span>
                              <i className={styles[status]} aria-hidden="true" />
                              {titulo}
                            </span>
                          </article>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </section>

              <section className={styles.card}>
                <header className={styles.cardHeader}>
                  <div>
                    <span>Operacao</span>
                    <h2>Avisos importantes</h2>
                  </div>
                  <a href="/ia-insights">Mais</a>
                </header>

                <div className={styles.avisos}>
                  {avisos.map(([titulo, texto, prioridade]) => (
                    <article className={styles.aviso} key={titulo}>
                      <div>
                        <strong>{titulo}</strong>
                        <span>{texto}</span>
                      </div>
                      <b>{prioridade}</b>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside className={styles.sideColumn}>
              <section className={styles.sideCard}>
                <header>
                  <strong>Saude da loja</strong>
                  <a href="/dashboard">Detalhes</a>
                </header>
                <div className={styles.statusGrid}>
                  {statusLoja.map(([titulo, valor]) => (
                    <div key={titulo}>
                      <span>{titulo}</span>
                      <strong>{valor}</strong>
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.sideCard}>
                <header>
                  <strong>Proxima acao</strong>
                  <span>Prioridade</span>
                </header>
                <p>Emitir notas dos pedidos pagos e imprimir etiquetas antes da coleta.</p>
                <a href="/pedidos">Resolver agora</a>
              </section>
            </aside>
          </section>
        </div>
      </main>
    </AppLayout>
  );
}
