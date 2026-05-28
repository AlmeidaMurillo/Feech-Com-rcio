import { AppLayout } from "../../components/AppLayout/AppLayout";
import styles from "./Dashboard.module.css";

export default function DashboardPage() {
  return (
    <AppLayout>
      <main className={styles.screen}>
        <h1>Dashboard</h1>
      </main>
    </AppLayout>
  );
}
