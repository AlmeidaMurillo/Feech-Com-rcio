import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Estoque.module.css";

export default function EstoquePage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}>
          <span>Catalogo</span>
          <h1>Estoque</h1>
          <p>Controle de saldo, reserva, reposicao e movimentacoes.</p>
        </section>
      </main>
    </AppLayout>
  );
}
