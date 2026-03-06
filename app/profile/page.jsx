import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import RootLayoutContainer from "@/components/layout/RootLayoutContainer";
import prisma from "@/lib/prismadb";
import styles from "./page.module.css";
import Card, { CardContent, CardHeader } from "@/components/ui/Card";
import BadgeIcon from "@/components/ui/BadgeIcon";
import Button from "@/components/ui/Button";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  
  const user = await prisma.user.findUnique({
    where: { id: session?.user?.id },
    include: {
      badges: {
        include: { badge: true },
        orderBy: { unlockedAt: 'desc' }
      },
      progress: {
        include: { training: true },
        where: { completed: true },
        orderBy: { completedAt: 'desc' }
      }
    }
  });

  const allBadges = await prisma.badge.findMany();

  const sidebarItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊' },
    { label: 'Treinamentos', href: '/trainings', icon: '📚' },
    { label: 'Minhas Conquistas', href: '/profile', icon: '🏆', active: true },
    ...(session?.user?.role === 'ADMIN' ? [{ label: 'Painel Admin', href: '/admin', icon: '⚙️' }] : [])
  ];

  return (
    <RootLayoutContainer sidebarItems={sidebarItems} user={session?.user}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.avatarLarge}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className={styles.userInfo}>
            <h1 className={styles.title}>{user?.name}</h1>
            <p className={styles.subtitle}>{user?.email}</p>
            <div className={styles.stats}>
              <span className={styles.statTag}>🏆 {user?.badges.length} Emblemas</span>
              <span className={styles.statTag}>✅ {user?.progress.length} Treinamentos</span>
            </div>
          </div>
        </div>

        <div className={styles.grid}>
          <Card className={styles.mainCard}>
            <CardHeader>
              <h2>Minhas Conquistas</h2>
            </CardHeader>
            <CardContent>
              <div className={styles.badgesGrid}>
                {allBadges.map(badge => {
                  const unlocked = user?.badges.some(ub => ub.badgeId === badge.id);
                  return (
                    <BadgeIcon 
                      key={badge.id}
                      icon={badge.iconUrl}
                      name={badge.name}
                      description={badge.description}
                      unlocked={unlocked}
                    />
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className={styles.sideCard}>
            <CardHeader>
              <h2>Histórico de Aprendizado</h2>
            </CardHeader>
            <CardContent>
              <div className={styles.historyList}>
                {user?.progress.length > 0 ? (
                  user.progress.map(p => (
                    <div key={p.id} className={styles.historyItem}>
                      <div className={styles.historyIcon}>✓</div>
                      <div className={styles.historyText}>
                        <p className={styles.historyTitle}>{p.training.title}</p>
                        <p className={styles.historyDate}>
                          Concluído em: {new Date(p.completedAt).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className={styles.emptyText}>Nenhum treinamento concluído ainda.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </RootLayoutContainer>
  );
}
