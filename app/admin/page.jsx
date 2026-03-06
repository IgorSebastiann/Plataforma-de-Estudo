import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import RootLayoutContainer from "@/components/layout/RootLayoutContainer";
import prisma from "@/lib/prismadb";
import styles from "./page.module.css";
import Card, { CardContent } from "@/components/ui/Card";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  // Aggregation Metrics
  const totalUsers = await prisma.user.count({
    where: { role: 'USER' }
  });

  const totalTrainings = await prisma.training.count();
  
  const totalProgresses = await prisma.userProgress.count();
  const completedProgresses = await prisma.userProgress.count({
    where: { completed: true }
  });

  const avgCompletion = totalProgresses > 0 
    ? Math.round((completedProgresses / totalProgresses) * 100) 
    : 0;

  const recentTrainings = await prisma.training.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
    include: { category: true }
  });

  const sidebarItems = [
    { label: 'Voltar ao App', href: '/dashboard', icon: '⬅️' },
    { label: 'Dashboard Admin', href: '/admin', icon: '📊', active: true },
    { label: 'Gerenciar Cursos', href: '/admin/courses', icon: '📚' },
    { label: 'Gerenciar Usuários', href: '/admin/users', icon: '👥' }
  ];

  return (
    <RootLayoutContainer sidebarItems={sidebarItems} user={session?.user}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Painel Administrativo</h1>
          <p className={styles.subtitle}>Visão geral da Plataforma RPA</p>
        </div>

        <div className={styles.statsGrid}>
          <Card className={styles.statCard}>
            <CardContent className={styles.statContent}>
              <div className={styles.statIcon}>👥</div>
              <div className={styles.statData}>
                <h3>Total de Alunos</h3>
                <p className={styles.statValue}>{totalUsers}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className={styles.statCard}>
            <CardContent className={styles.statContent}>
              <div className={styles.statIcon}>📚</div>
              <div className={styles.statData}>
                <h3>Treinamentos Cadastrados</h3>
                <p className={styles.statValue}>{totalTrainings}</p>
              </div>
            </CardContent>
          </Card>

          <Card className={styles.statCard}>
            <CardContent className={styles.statContent}>
              <div className={styles.statIcon}>📈</div>
              <div className={styles.statData}>
                <h3>Taxa de Conclusão</h3>
                <p className={styles.statValue}>{avgCompletion}%</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Treinamentos Recentes</h2>
            <Link href="/admin/courses">
              <Button variant="secondary">Gerenciar Todos</Button>
            </Link>
          </div>
          
          <Card className={styles.tableCard}>
            <div className={styles.tableResponsive}>
              <table className={styles.table}>
                <thead>
                  <tr>
                     <th>Título</th>
                     <th>Categoria</th>
                     <th>Nível</th>
                     <th>Status</th>
                     <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTrainings.map(t => (
                    <tr key={t.id}>
                      <td className={styles.cellTitle}>{t.title}</td>
                      <td>{t.category?.name || '-'}</td>
                      <td><span className={styles.badgeLevel}>{t.level}</span></td>
                      <td>
                        <span className={`${styles.badgeStatus} ${t.status === 'PUBLISHED' ? styles.published : styles.draft}`}>
                          {t.status === 'PUBLISHED' ? 'Publicado' : 'Rascunho'}
                        </span>
                      </td>
                      <td>
                        <Button variant="ghost" className={styles.actionBtn}>Editar</Button>
                      </td>
                    </tr>
                  ))}
                  {recentTrainings.length === 0 && (
                    <tr>
                      <td colSpan="5" className={styles.emptyTable}>Nenhum treinamento cadastrado ainda.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </section>
      </div>
    </RootLayoutContainer>
  );
}
