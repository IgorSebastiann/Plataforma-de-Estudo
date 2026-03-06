import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import RootLayoutContainer from "@/components/layout/RootLayoutContainer";
import styles from "./page.module.css";
import prisma from "@/lib/prismadb";
import Link from "next/link";
import Card, { CardContent, CardHeader } from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import BadgeIcon from "@/components/ui/BadgeIcon";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  
  // Dashboard data fetching
  const user = await prisma.user.findUnique({
    where: { id: session?.user?.id },
    include: {
      progress: {
        include: { training: true }
      },
      badges: {
        include: { badge: true }
      }
    }
  });

  const availableTrainings = await prisma.training.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { order: 'asc' },
    take: 3
  });

  const sidebarItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊', active: true },
    { label: 'Treinamentos', href: '/trainings', icon: '📚' },
    { label: 'Minhas Conquistas', href: '/profile', icon: '🏆' },
    ...(session?.user?.role === 'ADMIN' ? [{ label: 'Painel Admin', href: '/admin', icon: '⚙️' }] : [])
  ];

  return (
    <RootLayoutContainer sidebarItems={sidebarItems} user={session?.user}>
      <div className={styles.dashboard}>
        <div className={styles.welcomeSection}>
          <h1 className={styles.title}>Olá, {user?.name.split(' ')[0]} 👋</h1>
          <p className={styles.subtitle}>Pronto para continuar seu aprendizado em RPA?</p>
        </div>

        <div className={styles.grid}>
          {/* Main Column */}
          <div className={styles.mainCol}>
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2>Continuar Aprendendo</h2>
                <Link href="/trainings" className={styles.viewAll}>Ver Todos</Link>
              </div>
              
              <div className={styles.cardsList}>
                {user?.progress.length > 0 ? (
                  user.progress.filter(p => !p.completed).map(p => (
                    <Card key={p.id} hoverable className={styles.trainingCard}>
                      <CardContent>
                        <div className={styles.trainingInfo}>
                          <span className={styles.levelBadge}>{p.training.level}</span>
                          <h3>{p.training.title}</h3>
                          <ProgressBar progress={50} showLabel className={styles.progress} />
                        </div>
                        <Link href={`/trainings/${p.training.id}`} className={styles.continueBtn}>
                          Continuar
                        </Link>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className={styles.emptyState}>
                    Você ainda não iniciou nenhum treinamento. 
                    <br/>Escolha um abaixo para começar!
                  </div>
                )}
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2>Trilhas Recomendadas</h2>
              </div>
              
              <div className={styles.cardsGrid}>
                {availableTrainings.map(training => (
                  <Link href={`/trainings/${training.id}`} key={training.id}>
                    <Card hoverable className={styles.recommendedCard}>
                      <div className={styles.cardImagePlaceholder}>
                        ▶️
                      </div>
                      <CardContent className={styles.recommendedContent}>
                        <span className={styles.levelBadge}>{training.level}</span>
                        <h3>{training.title}</h3>
                        <p>{training.shortDesc}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Column */}
          <div className={styles.sideCol}>
            <Card className={styles.statsCard}>
              <CardHeader>
                <h3>Seu Resumo</h3>
              </CardHeader>
              <CardContent className={styles.statsContent}>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>{user?.progress.filter(p => p.completed).length || 0}</span>
                  <span className={styles.statLabel}>Treinamentos Concluídos</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>{user?.badges.length || 0}</span>
                  <span className={styles.statLabel}>Emblemas Conquistados</span>
                </div>
              </CardContent>
            </Card>

            <Card className={styles.badgesCard}>
              <CardHeader className={styles.sectionHeader}>
                <h3>Últimas Conquistas</h3>
                <Link href="/profile" className={styles.viewAll}>Ver Perfil</Link>
              </CardHeader>
              <CardContent className={styles.badgesContent}>
                {user?.badges.length > 0 ? (
                  user.badges.slice(0, 4).map(b => (
                    <BadgeIcon 
                      key={b.id} 
                      icon={b.badge.iconUrl} 
                      name={b.badge.name} 
                      unlocked={true} 
                    />
                  ))
                ) : (
                  <p className={styles.emptyBadges}>Complete treinamentos para ganhar seu primeiro emblema!</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RootLayoutContainer>
  );
}
