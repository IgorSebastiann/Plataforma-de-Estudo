"use client";

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';
import Card, { CardContent, CardHeader } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError('E-mail ou senha incorretos.');
      } else {
        router.push('/dashboard');
        router.refresh(); // Refresh to update server components with new session
      }
    } catch (err) {
      setError('Ocorreu um erro ao tentar fazer login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card className={styles.loginCard}>
        <CardHeader className={styles.header}>
          <div className={styles.logo}>🤖</div>
          <h1 className={styles.title}>RPATraining</h1>
          <p className={styles.subtitle}>Acesso Corporativo</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.errorAlert}>{error}</div>}
            
            <Input
              id="email"
              type="email"
              label="E-mail Corporativo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.nome@empresa.com"
              required
            />
            
            <Input
              id="password"
              type="password"
              label="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            
            <Button 
              type="submit" 
              variant="primary" 
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Entrando...' : 'Entrar na Plataforma'}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {/* Visual background elements */}
      <div className={styles.bgCircle1}></div>
      <div className={styles.bgCircle2}></div>
    </div>
  );
}
