"use client";

import { useState } from "react";
import Card, { CardContent } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import styles from "./page.module.css";
import { createTraining, deleteTraining, updateTraining } from "@/actions/trainings";

export default function CourseManagementClient({ initialTrainings, categories }) {
  const [trainings, setTrainings] = useState(initialTrainings);
  
  // Form State
  const [formMode, setFormMode] = useState(null); // 'create' | 'edit' | null
  const [editingCourse, setEditingCourse] = useState(null);
  const [loading, setLoading] = useState(false);

  const openCreateForm = () => {
    setEditingCourse(null);
    setFormMode('create');
  };

  const openEditForm = (course) => {
    setEditingCourse(course);
    setFormMode('edit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeForm = () => {
    setFormMode(null);
    setEditingCourse(null);
  };

  const handleDelete = async (id) => {
    if (confirm("Tem certeza que deseja excluir este treinamento? Isso afetará os alunos em andamento.")) {
      setLoading(true);
      const res = await deleteTraining(id);
      if (res.success) {
        setTrainings(prev => prev.filter(t => t.id !== id));
      } else {
        alert(res.error);
      }
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    const videoFile = formData.get('videoFile');
    
    if (videoFile && videoFile.size > 0) {
      const uploadData = new FormData();
      uploadData.append('file', videoFile);
      
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: uploadData
        });
        
        if (!res.ok) throw new Error('Falha no upload');
        const data = await res.json();
        
        formData.delete('videoFile');
        formData.set('videoUrl', data.url);
      } catch (err) {
        alert("Erro no upload do arquivo. Tente novamente.");
        setLoading(false);
        return;
      }
    } else {
      formData.delete('videoFile'); // Strip it since we don't want Next Turbopack streaming an empty file to SA
    }

    let res;
    if (formMode === 'edit' && editingCourse) {
      res = await updateTraining(editingCourse.id, formData);
    } else {
      res = await createTraining(formData);
    }
    
    if (res.success) {
      window.location.reload(); 
    } else {
      alert(res.error);
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <h1 className={styles.title}>Gerenciar Treinamentos</h1>
          <p className={styles.subtitle}>Adicione, edite ou remova cursos da plataforma.</p>
        </div>
        {!formMode ? (
          <Button onClick={openCreateForm} variant="primary">
            + Novo Treinamento
          </Button>
        ) : (
          <Button onClick={closeForm} variant="secondary">
            Cancelar Operação
          </Button>
        )}
      </div>

      {formMode && (
        <Card className={styles.formCard}>
          <CardContent>
            <form onSubmit={handleSubmit} className={styles.form}>
              <h2 className={styles.formTitle}>
                {formMode === 'edit' ? `Editar: ${editingCourse.title}` : 'Cadastrar Novo Treinamento'}
              </h2>
              <p className={styles.formSubtitle}>Preencha as informações básicas. Suporta embed de links ou upload direto (MP4).</p>
              
              <div className={styles.formGrid}>
                <Input name="title" label="Título do Curso" defaultValue={editingCourse?.title || ""} required />
                
                <div className={styles.inputGroup}>
                   <label className={styles.label}>Categoria</label>
                   <select name="categoryId" className={styles.select} required defaultValue={editingCourse?.categoryId || categories[0]?.id}>
                     {categories.map(c => (
                       <option key={c.id} value={c.id}>{c.name}</option>
                     ))}
                   </select>
                </div>
                
                <div className={styles.inputGroup}>
                   <label className={styles.label}>Nível</label>
                   <select name="level" className={styles.select} required defaultValue={editingCourse?.level || "BEGINNER"}>
                     <option value="BEGINNER">Iniciante</option>
                     <option value="INTERMEDIATE">Intermediário</option>
                     <option value="ADVANCED">Avançado</option>
                   </select>
                </div>

                <Input name="estimatedTime" label="Tempo Estimado (min)" type="number" defaultValue={editingCourse?.estimatedTime || ""} required />
                
                <div className={styles.fullWidth}>
                  <div className={styles.mediaUploadGroup}>
                    <Input name="videoUrl" label="Opção 1: URL do Vídeo (Embed)" defaultValue={editingCourse?.videoUrl || ""} placeholder="https://www.youtube.com/embed/..." />
                    <div className={styles.uploadDivisor}>OU</div>
                    <div className={styles.inputGroup}>
                      <label className={styles.label}>Opção 2: Fazer Upload do Arquivo de Vídeo (MP4)</label>
                      <input type="file" name="videoFile" accept="video/mp4,video/x-m4v,video/*" className={styles.fileInput} />
                      {editingCourse && formMode === 'edit' && editingCourse.videoUrl?.startsWith('/uploads/') && (
                         <small className={styles.helperText}>Atenção: Ao selecionar um novo arquivo, o vídeo atual será substituído.</small>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles.fullWidth}>
                  <Input name="shortDesc" label="Descrição Curta" defaultValue={editingCourse?.shortDesc || ""} placeholder="Aparece no card de listagem" required />
                </div>

                <div className={styles.fullWidth}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Descrição Completa</label>
                    <textarea name="longDesc" className={styles.textarea} rows="4" defaultValue={editingCourse?.longDesc || ""} required></textarea>
                  </div>
                </div>

                <div className={styles.inputGroup}>
                   <label className={styles.label}>Status</label>
                   <select name="status" className={styles.select} required defaultValue={editingCourse?.status || "PUBLISHED"}>
                     <option value="PUBLISHED">Publicado</option>
                     <option value="DRAFT">Rascunho</option>
                   </select>
                </div>
              </div>
              
              <div className={styles.formActions}>
                <Button type="button" variant="ghost" onClick={closeForm}>Cancelar</Button>
                <Button type="submit" variant="primary" disabled={loading}>
                  {loading ? "Salvando..." : (formMode === 'edit' ? "Atualizar Treinamento" : "Salvar Novo Treinamento")}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card className={styles.tableCard}>
        <div className={styles.tableResponsive}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoria</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {trainings.map(t => (
                <tr key={t.id}>
                  <td className={styles.cellTitle}>
                    {t.title}
                    <div className={styles.metaData}>
                      <span className={styles.metaBadge}>{t.level}</span>
                      <span className={styles.metaText}>{t.estimatedTime} min</span>
                    </div>
                  </td>
                  <td>{t.category?.name || '-'}</td>
                  <td>
                    <span className={`${styles.badgeStatus} ${t.status === 'PUBLISHED' ? styles.published : styles.draft}`}>
                      {t.status === 'PUBLISHED' ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionsBox}>
                      <Button variant="ghost" onClick={() => openEditForm(t)} disabled={loading} className={styles.actionBtn}>Editar</Button>
                      <Button variant="danger" onClick={() => handleDelete(t.id)} disabled={loading} className={styles.actionBtn}>Excluir</Button>
                    </div>
                  </td>
                </tr>
              ))}
              {trainings.length === 0 && (
                <tr>
                  <td colSpan="4" className={styles.emptyTable}>Nenhum treinamento encontrado.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
