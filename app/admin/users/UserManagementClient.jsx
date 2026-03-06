"use client";

import { useState } from "react";
import Card, { CardContent } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import styles from "./page.module.css";
import { updateUserRole, deleteUser } from "@/actions/users";

export default function UserManagementClient({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  const [loading, setLoading] = useState(false);

  const handleRoleChange = async (id, newRole) => {
    if (confirm(`Tem certeza que deseja alterar a permissão deste usuário para ${newRole}?`)) {
      setLoading(true);
      const res = await updateUserRole(id, newRole);
      if (res.success) {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, role: newRole } : u));
      } else {
        alert(res.error);
      }
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("ATENÇÃO: Tem certeza que deseja excluir este usuário? Todo o progresso dele será apagado.")) {
      setLoading(true);
      const res = await deleteUser(id);
      if (res.success) {
        setUsers(prev => prev.filter(u => u.id !== id));
      } else {
        alert(res.error);
      }
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <h1 className={styles.title}>Gerenciar Usuários</h1>
          <p className={styles.subtitle}>Supervisione, altere permissões ou remova contas da plataforma.</p>
        </div>
      </div>

      <Card className={styles.tableCard}>
        <div className={styles.tableResponsive}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Nome / Email</th>
                <th>Permissão</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td className={styles.cellTitle}>
                    {u.name || "Sem Nome"}
                    <div className={styles.metaData}>
                      <span className={styles.metaText}>{u.email}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.badgeStatus} ${u.role === 'ADMIN' ? styles.published : styles.draft}`}>
                      {u.role === 'ADMIN' ? 'Administrador' : 'Aluno'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionsBox}>
                      {u.role === 'USER' ? (
                        <Button variant="ghost" onClick={() => handleRoleChange(u.id, 'ADMIN')} disabled={loading} className={styles.actionBtn}>
                          Tornar Admin
                        </Button>
                      ) : (
                        <Button variant="ghost" onClick={() => handleRoleChange(u.id, 'USER')} disabled={loading} className={styles.actionBtn}>
                          Rebaixar p/ Aluno
                        </Button>
                      )}
                      
                      <Button variant="danger" onClick={() => handleDelete(u.id)} disabled={loading} className={styles.actionBtn}>
                        Excluir Conta
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="3" className={styles.emptyTable}>Nenhum usuário encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
