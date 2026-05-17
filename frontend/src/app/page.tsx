'use client';
import { useEffect, useState, useCallback } from 'react';
import { Task, Priority, Status, TaskFilters } from '@/types/task';
import { api } from '@/lib/api';
import TaskModal from '@/components/TaskModal';

// ── badge configs ────────────────────────────────────────────────────────────
const PRIORITY_CFG: Record<Priority, { label: string; color: string; bg: string }> = {
  high:   { label: '🔴 สูง',       color: '#dc2626', bg: '#fef2f2' },
  medium: { label: '🟡 ปานกลาง',  color: '#d97706', bg: '#fffbeb' },
  low:    { label: '🟢 ต่ำ',       color: '#16a34a', bg: '#f0fdf4' },
};
const STATUS_CFG: Record<Status, { label: string; color: string; bg: string }> = {
  todo:        { label: '📋 รอทำ',       color: '#64748b', bg: '#f1f5f9' },
  in_progress: { label: '⚙️ กำลังทำ',   color: '#2563eb', bg: '#eff6ff' },
  done:        { label: '✅ เสร็จแล้ว', color: '#16a34a', bg: '#f0fdf4' },
};

function Badge({ cfg }: { cfg: { label: string; color: string; bg: string } }) {
  return (
    <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 600, color: cfg.color, background: cfg.bg }}>
      {cfg.label}
    </span>
  );
}

export default function HomePage() {
  const [tasks,      setTasks]      = useState<Task[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');
  const [filters,    setFilters]    = useState<TaskFilters>({ search: '', status: '', priority: '' });
  const [modal,      setModal]      = useState<'add' | Task | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadTasks = useCallback(async (f: TaskFilters) => {
    setLoading(true); setError('');
    try   { setTasks(await api.getTasks(f)); }
    catch { setError('ไม่สามารถโหลดข้อมูลได้ กรุณาตรวจสอบ NestJS server'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadTasks(filters); }, []);   // eslint-disable-line

  // debounced search
  useEffect(() => {
    const t = setTimeout(() => loadTasks(filters), 300);
    return () => clearTimeout(t);
  }, [filters]);   // eslint-disable-line

  const setFilter = (k: keyof TaskFilters) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFilters(f => ({ ...f, [k]: e.target.value }));

  async function handleSave(data: Omit<Task, 'id' | 'createdAt'>) {
    if (modal === 'add') await api.createTask(data);
    else if (modal)      await api.updateTask((modal as Task).id, data);
    loadTasks(filters);
  }

  async function handleDelete(task: Task) {
    if (!confirm(`ลบงาน "${task.title}" ใช่ไหม?`)) return;
    setDeletingId(task.id);
    try   { await api.deleteTask(task.id); loadTasks(filters); }
    catch { alert('ลบไม่สำเร็จ'); }
    finally { setDeletingId(null); }
  }

  const counts = {
    total:       tasks.length,
    todo:        tasks.filter(t => t.status === 'todo').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    done:        tasks.filter(t => t.status === 'done').length,
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Topbar */}
      <header style={s.topbar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>📝</span>
          <span style={{ fontWeight: 700, fontSize: 17 }}>Task Manager</span>
          <span style={{ fontSize: 12, color: '#94a3b8', marginLeft: 4 }}>Next.js + NestJS</span>
        </div>
        <button style={s.btnPrimary} onClick={() => setModal('add')}>+ เพิ่มงาน</button>
      </header>

      <main style={{ flex: 1, padding: '1.75rem 2rem', maxWidth: 960, margin: '0 auto', width: '100%' }}>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.5rem' }}>
          {([
            { label: 'ทั้งหมด',    count: counts.total,       color: '#6366f1', bg: '#eef2ff' },
            { label: 'รอทำ',       count: counts.todo,        color: '#64748b', bg: '#f1f5f9' },
            { label: 'กำลังทำ',   count: counts.in_progress, color: '#2563eb', bg: '#eff6ff' },
            { label: 'เสร็จแล้ว', count: counts.done,        color: '#16a34a', bg: '#f0fdf4' },
          ] as const).map(c => (
            <div key={c.label} style={{ ...s.statCard, background: c.bg, borderColor: c.color + '30' }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: c.color }}>{c.count}</div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{c.label}</div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div style={s.toolbar}>
          <div style={{ flex: 1, position: 'relative' }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', fontSize: 15 }}>🔍</span>
            <input style={{ ...s.input, paddingLeft: 34, width: '100%' }} placeholder="ค้นหางาน…" value={filters.search} onChange={setFilter('search')} />
          </div>
          <select style={s.input} value={filters.status} onChange={setFilter('status')}>
            <option value="">ทุกสถานะ</option>
            <option value="todo">📋 รอทำ</option>
            <option value="in_progress">⚙️ กำลังทำ</option>
            <option value="done">✅ เสร็จแล้ว</option>
          </select>
          <select style={s.input} value={filters.priority} onChange={setFilter('priority')}>
            <option value="">ทุกความสำคัญ</option>
            <option value="high">🔴 สูง</option>
            <option value="medium">🟡 ปานกลาง</option>
            <option value="low">🟢 ต่ำ</option>
          </select>
        </div>

        {/* Error */}
        {error && <div style={s.errBanner}>{error}</div>}

        {/* Table Card */}
        <div style={s.card}>
          <div style={{ overflowX: 'auto' }}>
            <table style={s.table}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  {['#', 'งาน', 'ความสำคัญ', 'สถานะ', 'วันที่สร้าง', 'จัดการ'].map(h => (
                    <th key={h} style={{ ...s.th, textAlign: h === 'จัดการ' ? 'right' : 'left' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan={6} style={s.tdCenter}>
                    <div style={s.spinner} />
                    <span style={{ color: '#64748b' }}>กำลังโหลด…</span>
                  </td></tr>
                )}
                {!loading && tasks.length === 0 && (
                  <tr><td colSpan={6} style={s.tdCenter}>
                    <div style={{ fontSize: 32, marginBottom: 8 }}>📭</div>
                    <div style={{ color: '#64748b' }}>ไม่พบงาน</div>
                  </td></tr>
                )}
                {!loading && tasks.map((task, i) => (
                  <tr key={task.id} style={s.row}>
                    <td style={{ ...s.td, color: '#94a3b8', width: 40 }}>{i + 1}</td>
                    <td style={s.td}>
                      <div style={{ fontWeight: 600, marginBottom: 2 }}>{task.title}</div>
                      {task.description && <div style={{ fontSize: 12, color: '#64748b' }}>{task.description}</div>}
                    </td>
                    <td style={s.td}><Badge cfg={PRIORITY_CFG[task.priority]} /></td>
                    <td style={s.td}><Badge cfg={STATUS_CFG[task.status]} /></td>
                    <td style={{ ...s.td, fontSize: 12, color: '#94a3b8', whiteSpace: 'nowrap' }}>
                      {new Date(task.createdAt).toLocaleDateString('th-TH')}
                    </td>
                    <td style={{ ...s.td, textAlign: 'right' }}>
                      <button style={s.btnEdit} onClick={() => setModal(task)}>แก้ไข</button>
                      <button
                        style={{ ...s.btnDel, opacity: deletingId === task.id ? 0.5 : 1 }}
                        disabled={deletingId === task.id}
                        onClick={() => handleDelete(task)}
                      >
                        {deletingId === task.id ? '…' : 'ลบ'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal */}
      {modal !== null && (
        <TaskModal
          task={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  topbar:     { background: '#fff', borderBottom: '1px solid #e2e8f0', padding: '0 2rem', height: 58, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' },
  btnPrimary: { padding: '9px 18px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 9, fontWeight: 600, fontSize: 14, cursor: 'pointer' },
  statCard:   { background: '#fff', borderRadius: 10, padding: '1rem 1.25rem', border: '1.5px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' },
  toolbar:    { display: 'flex', gap: 10, marginBottom: '1.25rem', flexWrap: 'wrap' as const },
  input:      { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, background: '#fff', color: '#0f172a' },
  errBanner:  { background: '#fef2f2', color: '#dc2626', borderRadius: 9, padding: '10px 14px', marginBottom: '1rem', fontSize: 13 },
  card:       { background: '#fff', borderRadius: 10, border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', overflow: 'hidden' },
  table:      { width: '100%', borderCollapse: 'collapse' as const, fontSize: 14 },
  th:         { padding: '11px 14px', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '0.06em', borderBottom: '1px solid #e2e8f0' },
  row:        { borderBottom: '1px solid #f1f5f9' },
  td:         { padding: '12px 14px', verticalAlign: 'middle' as const },
  tdCenter:   { textAlign: 'center' as const, padding: '3rem' },
  btnEdit:    { padding: '5px 13px', background: '#eff6ff', color: '#2563eb', border: 'none', borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: 'pointer', marginRight: 6 },
  btnDel:     { padding: '5px 13px', background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: 'pointer' },
  spinner:    { width: 24, height: 24, border: '3px solid #e2e8f0', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.7s linear infinite', margin: '0 auto 10px' },
};
