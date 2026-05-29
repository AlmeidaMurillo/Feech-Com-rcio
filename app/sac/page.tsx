import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Sac.module.css";

export default function SacPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <section className={styles.header}>
          <span>Atendimento</span>
          <h1>SAC</h1>
          <p>Mensagens, chamados, trocas, devolucoes e atendimento ao cliente.</p>
        </section>
      </main>
    </AppLayout>
  );
}
