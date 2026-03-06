import styles from './Card.module.css';

export default function Card({ children, className = '', hoverable = false, ...props }) {
  const cardClass = `${styles.card} ${hoverable ? styles.hoverable : ''} ${className}`.trim();

  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`${styles.header} ${className}`.trim()}>{children}</div>;
}

export function CardContent({ children, className = '' }) {
  return <div className={`${styles.content} ${className}`.trim()}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return <div className={`${styles.footer} ${className}`.trim()}>{children}</div>;
}
