import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Compras.module.css";

export default function ComprasPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}>
          <span>Operacao</span>
          <h1>Compras</h1>
          <p>Pedidos de compra, reposicao e fornecedores da operacao.</p>
        </section>
      </main>
    </AppLayout>
  );
}
