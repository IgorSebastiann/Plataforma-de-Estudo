"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Card, { CardContent, CardHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import styles from './page.module.css';

export default function TrainingPlayerClient({ training, isCompleted }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const handleComplete = async () => {
    setLoading(true);
    
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ trainingId: training.id }),
      });
      
      if (res.ok) {
        router.refresh(); // Refresh server state to show completed badges/status
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Video Section */}
      <section className={styles.videoSection}>
        <div className={styles.videoContainer}>
          {training.videoUrl ? (
            <iframe 
              src={training.videoUrl} 
              allowFullScreen
              className={styles.videoFrame}
            ></iframe>
          ) : (
            <div className={styles.videoPlaceholder}>
              <span className={styles.playIcon}>▶️</span>
              <p>O vídeo deste treinamento não está disponível ou foi simulado.</p>
            </div>
          )}
        </div>
      </section>

      {/* Details Section */}
      <section className={styles.detailsSection}>
        <div className={styles.headerRow}>
          <div>
            <span className={styles.levelBadge}>{training.level}</span>
            <h1 className={styles.title}>{training.title}</h1>
            <div className={styles.meta}>
              <span>⏱️ {training.estimatedTime} min</span>
              {training.category && <span>📁 {training.category.name}</span>}
              {isCompleted && <span className={styles.completedBadge}>✓ Concluído</span>}
            </div>
          </div>
          
          <div className={styles.actionBlock}>
             <Button 
                variant={isCompleted ? "secondary" : "primary"}
                onClick={handleComplete}
                disabled={isCompleted || loading}
             >
               {loading ? 'Processando...' : isCompleted ? 'Treinamento Concluído' : 'Marcar como Concluído'}
             </Button>
          </div>
        </div>

        <div className={styles.contentGrid}>
          <Card className={styles.descriptionCard}>
            <CardHeader><h3>Sobre este treinamento</h3></CardHeader>
            <CardContent>
              <div className={styles.longDesc}>
                {training.longDesc?.split('\n').map((paragraph, i) => (
                   <p key={i}>{paragraph}</p>
                )) || <p>{training.shortDesc}</p>}
              </div>
            </CardContent>
          </Card>
          
          <Card className={styles.materialsCard}>
            <CardHeader><h3>Materiais Complementares</h3></CardHeader>
            <CardContent className={styles.materialsList}>
              <div className={styles.materialItem}>
                <span>📄</span>
                <a href="#">Guia_de_Referencia_UiPath.pdf</a>
              </div>
              <div className={styles.materialItem}>
                <span>🔗</span>
                <a href="#">Documentação Oficial</a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
