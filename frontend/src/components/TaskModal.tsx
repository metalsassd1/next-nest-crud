'use client';
import { useState, useEffect } from 'react';
import { Task, Priority, Status } from '@/types/task';

interface Props {
  task:    Task | null;   // null = add mode
  onClose: () => void;
  onSave:  (data: Omit<Task, 'id' | 'createdAt'>) => Promise<void>;
}

const EMPTY = { title: '', description: '', priority: 'medium' as Priority, status: 'todo' as Status };

export default function TaskModal({ task, onClose, onSave }: Props) {
  const [form, setForm]   = useState({ ...EMPTY });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(task ? { title: task.title, description: task.description, priority: task.priority, status: task.status } : { ...EMPTY });
    setError('');
  }, [task]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) { setError('กรุณากรอกชื่องาน'); return; }
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err: any) {
      setError(err.message ?? 'บันทึกไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={s.backdrop} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={s.header}>
          <h2 style={s.title}>{task ? '✏️ แก้ไขงาน' : '➕ เพิ่มงานใหม่'}</h2>
          <button style={s.close} onClick={onClose}>✕</button>
        </div>

        {error && <div style={s.errBox}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={s.field}>
            <label style={s.label}>ชื่องาน *</label>
            <input style={s.input} value={form.title} onChange={set('title')} placeholder="เช่น พัฒนา Login API" />
          </div>

          <div style={s.field}>
            <label style={s.label}>รายละเอียด</label>
            <textarea style={{ ...s.input, height: 72, resize: 'vertical' }} value={form.description} onChange={set('description')} placeholder="อธิบายงานเพิ่มเติม…" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={s.field}>
              <label style={s.label}>ความสำคัญ</label>
              <select style={s.input} value={form.priority} onChange={set('priority')}>
                <option value="low">🟢 ต่ำ</option>
                <option value="medium">🟡 ปานกลาง</option>
                <option value="high">🔴 สูง</option>
              </select>
            </div>
            <div style={s.field}>
              <label style={s.label}>สถานะ</label>
              <select style={s.input} value={form.status} onChange={set('status')}>
                <option value="todo">📋 รอทำ</option>
                <option value="in_progress">⚙️ กำลังทำ</option>
                <option value="done">✅ เสร็จแล้ว</option>
              </select>
            </div>
          </div>

          <div style={s.footer}>
            <button type="button" style={s.btnGhost} onClick={onClose}>ยกเลิก</button>
            <button type="submit" style={s.btnPrimary} disabled={saving}>
              {saving ? 'กำลังบันทึก…' : task ? '✓ บันทึก' : '+ เพิ่ม'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  backdrop:   { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, backdropFilter: 'blur(2px)' },
  modal:      { background: '#fff', borderRadius: 14, padding: '1.5rem', width: 460, maxWidth: '95vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' },
  header:     { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' },
  title:      { fontSize: 17, fontWeight: 600, margin: 0 },
  close:      { border: 'none', background: 'none', fontSize: 18, cursor: 'pointer', color: '#64748b', borderRadius: 6, padding: '2px 8px' },
  errBox:     { background: '#fef2f2', color: '#dc2626', borderRadius: 8, padding: '9px 12px', marginBottom: 14, fontSize: 13 },
  field:      { marginBottom: 14 },
  label:      { display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 5 },
  input:      { width: '100%', padding: '9px 11px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, fontFamily: 'inherit', background: '#f8fafc', boxSizing: 'border-box' },
  footer:     { display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: '1.25rem' },
  btnGhost:   { padding: '9px 18px', border: '1.5px solid #e2e8f0', background: '#f8fafc', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' },
  btnPrimary: { padding: '9px 18px', border: 'none', background: '#6366f1', color: '#fff', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' },
};
