import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import RootLayoutContainer from "@/components/layout/RootLayoutContainer";
import prisma from "@/lib/prismadb";
import Link from "next/link";
import Card, { CardContent } from "@/components/ui/Card";
import styles from "./page.module.css";
import ProgressBar from "@/components/ui/ProgressBar";

export default async function TrainingsPage() {
  const session = await getServerSession(authOptions);
  
  const user = await prisma.user.findUnique({
    where: { id: session?.user?.id },
    include: {
      progress: true
    }
  });

  const categories = await prisma.category.findMany({
    include: {
      trainings: {
        where: { status: 'PUBLISHED' },
        orderBy: { order: 'asc' }
      }
    }
  });

  const sidebarItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊' },
    { label: 'Treinamentos', href: '/trainings', icon: '📚', active: true },
    { label: 'Minhas Conquistas', href: '/profile', icon: '🏆' },
    ...(session?.user?.role === 'ADMIN' ? [{ label: 'Painel Admin', href: '/admin', icon: '⚙️' }] : [])
  ];

  return (
    <RootLayoutContainer sidebarItems={sidebarItems} user={session?.user}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Catálogo de Treinamentos</h1>
          <p className={styles.subtitle}>Explore os caminhos de aprendizagem em RPA disponíveis.</p>
        </div>

        {categories.map(category => category.trainings.length > 0 && (
          <section key={category.id} className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>{category.name}</h2>
            
            <div className={styles.grid}>
              {category.trainings.map(training => {
                const progress = user?.progress.find(p => p.trainingId === training.id);
                const isCompleted = progress?.completed;
                const isStarted = !!progress;

                return (
                  <Link href={`/trainings/${training.id}`} key={training.id}>
                    <Card hoverable className={styles.trainingCard}>
                      <div className={styles.imagePlaceholder}>
                        ▶️
                      </div>
                      <CardContent className={styles.cardContent}>
                        <div className={styles.badges}>
                          <span className={styles.levelBadge}>{training.level}</span>
                          {isCompleted && <span className={styles.statusBadgeCompleted}>Concluído</span>}
                          {isStarted && !isCompleted && <span className={styles.statusBadgeProgress}>Em andamento</span>}
                        </div>
                        <h3 className={styles.courseTitle}>{training.title}</h3>
                        <p className={styles.courseDesc}>{training.shortDesc}</p>
                        
                        <div className={styles.footer}>
                          <span className={styles.timeInfo}>⏱️ {training.estimatedTime} min</span>
                          {isStarted && !isCompleted && (
                            <div className={styles.progressWrapper}>
                              <ProgressBar progress={50} />
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </RootLayoutContainer>
  );
}
