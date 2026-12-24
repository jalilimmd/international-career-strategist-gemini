import React, { useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { WORKSTREAM_META } from '../data/seedBacklog';
import type { BacklogTask, TaskPriority, TaskStatus, WorkstreamCode } from '../types';
import { toPersianDigits } from '../utils/analytics';

interface BacklogViewProps {
  tasks: BacklogTask[];
  onUpdateTask: (id: string, patch: Partial<BacklogTask>) => void;
  onAddTask: (task: BacklogTask) => void;
  onDeleteTask: (id: string) => void;
}

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'انجام‌نشده',
  in_progress: 'در جریان',
  blocked: 'مسدود',
  done: 'انجام‌شده',
};

const STATUS_STYLES: Record<TaskStatus, string> = {
  todo: 'text-slate-700 bg-slate-100 border-slate-200 dark:text-slate-200 dark:bg-slate-800 dark:border-slate-700',
  in_progress: 'text-amber-800 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950/50 dark:border-amber-800',
  blocked: 'text-red-800 bg-red-50 border-red-200 dark:text-red-300 dark:bg-red-950/50 dark:border-red-800',
  done: 'text-emerald-800 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/50 dark:border-emerald-800',
};

export function BacklogView({ tasks, onUpdateTask, onAddTask, onDeleteTask }: BacklogViewProps) {
  const [query, setQuery] = useState('');
  const [wsFilter, setWsFilter] = useState<string>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [sprintFilter, setSprintFilter] = useState<string>('ALL');
  const [mode, setMode] = useState<'table' | 'kanban'>('table');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newWs, setNewWs] = useState<WorkstreamCode>('F');
  const [newPriority, setNewPriority] = useState<TaskPriority>('P1');
  const [newDuration, setNewDuration] = useState(45);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      if (wsFilter !== 'ALL' && t.workstream !== wsFilter) return false;
      if (priorityFilter !== 'ALL' && t.priority !== priorityFilter) return false;
      if (statusFilter !== 'ALL' && t.status !== statusFilter) return false;
      if (sprintFilter === '1' && t.sprintWeek !== 1) return false;
      if (sprintFilter === '2' && t.sprintWeek !== 2) return false;
      if (sprintFilter === 'recurring' && !t.recurring) return false;
      if (q) {
        const hay = `${t.code} ${t.title} ${t.description} ${t.output} ${t.note ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tasks, query, wsFilter, priorityFilter, statusFilter, sprintFilter]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const id = `CUSTOM-${Date.now()}`;
    onAddTask({
      id,
      code: `${WORKSTREAM_META[newWs].short}-جدید`,
      workstream: newWs,
      title: newTitle.trim(),
      description: newDesc.trim() || 'کار اضافه‌شده توسط کاربر',
      priority: newPriority,
      durationMinutes: Number(newDuration) || 30,
      prerequisite: 'ندارد',
      output: 'یادداشت / خروجی دلخواه',
      doneCriteria: 'تکمیل و ثبت نتیجه',
      status: 'todo',
    });
    setNewTitle('');
    setNewDesc('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-5">
      {/* Controls Bar */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جست‌وجو در عنوان، کد، خروجی یا یادداشت..."
              className="w-full pr-9 pl-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setMode('table')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  mode === 'table' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                نمای جدول
              </button>
              <button
                type="button"
                onClick={() => setMode('kanban')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  mode === 'kanban' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                نمای کانبان
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowAdd((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              افزودن کار جدید
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <select
            aria-label="فیلتر محور"
            value={wsFilter}
            onChange={(e) => setWsFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          >
            <option value="ALL">همه محورها (A تا PM)</option>
            {(Object.keys(WORKSTREAM_META) as WorkstreamCode[]).map((code) => (
              <option key={code} value={code}>
                {code}: {WORKSTREAM_META[code].short}
              </option>
            ))}
          </select>

          <select
            aria-label="فیلتر اولویت"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          >
            <option value="ALL">همه اولویت‌ها</option>
            <option value="P0">فوری (P0)</option>
            <option value="P1">مهم (P1)</option>
            <option value="P2">متوسط (P2)</option>
            <option value="P3">اختیاری (P3)</option>
          </select>

          <select
            aria-label="فیلتر وضعیت"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          >
            <option value="ALL">همه وضعیت‌ها</option>
            <option value="todo">انجام‌نشده</option>
            <option value="in_progress">در جریان</option>
            <option value="blocked">مسدود</option>
            <option value="done">انجام‌شده</option>
          </select>

          <select
            aria-label="فیلتر اسپرینت"
            value={sprintFilter}
            onChange={(e) => setSprintFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          >
            <option value="ALL">همه زمان‌ها</option>
            <option value="1">اسپرینت هفته ۱</option>
            <option value="2">اسپرینت هفته ۲</option>
            <option value="recurring">کارهای تکرارشونده</option>
          </select>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          نمایش {toPersianDigits(filtered.length)} از {toPersianDigits(tasks.length)} کار
        </div>
      </section>

      {/* Add Task Form */}
      {showAdd && (
        <form onSubmit={handleCreate} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">ثبت کار جدید در بک‌لاگ</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="عنوان کار *"
              className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
            <select
              value={newWs}
              onChange={(e) => setNewWs(e.target.value as WorkstreamCode)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            >
              {(Object.keys(WORKSTREAM_META) as WorkstreamCode[]).map((code) => (
                <option key={code} value={code}>
                  {code}: {WORKSTREAM_META[code].short}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as TaskPriority)}
                className="px-2 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              >
                <option value="P0">P0</option>
                <option value="P1">P1</option>
                <option value="P2">P2</option>
                <option value="P3">P3</option>
              </select>
              <input
                type="number"
                min={5}
                max={360}
                value={newDuration}
                onChange={(e) => setNewDuration(Number(e.target.value))}
                placeholder="دقیقه"
                className="px-2 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
              />
            </div>
          </div>
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="توضیح یا خروجی مورد انتظار (اختیاری)"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 text-white"
            >
              ذخیره در بک‌لاگ
            </button>
          </div>
        </form>
      )}

      {/* Table Mode */}
      {mode === 'table' ? (
        <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              هیچ کاری با فیلترهای انتخابی مطابقت ندارد.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4 whitespace-nowrap">کد / محور</th>
                    <th className="py-3 px-4 min-w-[260px]">عنوان و توضیح</th>
                    <th className="py-3 px-4 whitespace-nowrap">اولویت</th>
                    <th className="py-3 px-4 whitespace-nowrap">زمان</th>
                    <th className="py-3 px-4 whitespace-nowrap">وضعیت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                  {filtered.map((task) => {
                    const isOpen = expandedId === task.id;
                    return (
                      <React.Fragment key={task.id}>
                        <tr className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors">
                          <td className="py-3 px-4 align-top whitespace-nowrap">
                            <div className="text-xs font-medium text-slate-900 dark:text-slate-100">{task.code}</div>
                            <div className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                              {task.workstream} · {WORKSTREAM_META[task.workstream].short}
                            </div>
                          </td>
                          <td className="py-3 px-4 align-top">
                            <button
                              type="button"
                              onClick={() => setExpandedId(isOpen ? null : task.id)}
                              className="text-right font-medium text-slate-900 dark:text-white hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
                            >
                              {task.title}
                            </button>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                              {task.description}
                            </p>
                            {task.note && (
                              <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                                یادداشت: {task.note}
                              </p>
                            )}
                          </td>
                          <td className="py-3 px-4 align-top whitespace-nowrap">
                            <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
                              {task.priority}
                            </span>
                            {task.sprintWeek && (
                              <div className="text-[11px] text-teal-700 dark:text-teal-400">
                                هفته {toPersianDigits(task.sprintWeek)}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4 align-top whitespace-nowrap text-xs tabular-nums text-slate-600 dark:text-slate-300">
                            {toPersianDigits(task.durationMinutes)} دقیقه
                          </td>
                          <td className="py-3 px-4 align-top whitespace-nowrap">
                            <select
                              aria-label={`وضعیت ${task.title}`}
                              value={task.status}
                              onChange={(e) => onUpdateTask(task.id, { status: e.target.value as TaskStatus })}
                              className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-600 ${STATUS_STYLES[task.status]}`}
                            >
                              <option value="todo">انجام‌نشده</option>
                              <option value="in_progress">در جریان</option>
                              <option value="blocked">مسدود</option>
                              <option value="done">انجام‌شده</option>
                            </select>
                          </td>
                        </tr>
                        {isOpen && (
                          <tr className="bg-slate-50/80 dark:bg-slate-900/50">
                            <td colSpan={5} className="px-6 py-4 space-y-3 text-xs">
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-600 dark:text-slate-300">
                                <div><strong className="text-slate-900 dark:text-white">پیش‌نیاز:</strong> {task.prerequisite}</div>
                                <div><strong className="text-slate-900 dark:text-white">خروجی:</strong> {task.output}</div>
                                <div><strong className="text-slate-900 dark:text-white">معیار پایان:</strong> {task.doneCriteria}</div>
                              </div>
                              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                                <input
                                  type="text"
                                  value={task.note ?? ''}
                                  onChange={(e) => onUpdateTask(task.id, { note: e.target.value })}
                                  placeholder="افزودن یادداشت شخصی یا لینک خروجی..."
                                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                                />
                                {task.id.startsWith('CUSTOM-') && (
                                  <button
                                    type="button"
                                    onClick={() => onDeleteTask(task.id)}
                                    className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    حذف کار
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        /* Kanban Mode */
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {(['todo', 'in_progress', 'blocked', 'done'] as TaskStatus[]).map((status) => {
            const colTasks = filtered.filter((t) => t.status === status);
            return (
              <div
                key={status}
                className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {STATUS_LABELS[status]}
                  </span>
                  <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {toPersianDigits(colTasks.length)}
                  </span>
                </div>
                <div className="p-3 space-y-2.5 max-h-[68vh] overflow-y-auto">
                  {colTasks.length === 0 ? (
                    <div className="text-xs text-slate-400 text-center py-6">خالی</div>
                  ) : (
                    colTasks.map((task) => (
                      <div
                        key={task.id}
                        className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-2"
                      >
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span>{task.code}</span>
                          <span className="font-mono">{task.priority}</span>
                        </div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                          {task.title}
                        </div>
                        <select
                          aria-label={`تغییر وضعیت ${task.title}`}
                          value={task.status}
                          onChange={(e) => onUpdateTask(task.id, { status: e.target.value as TaskStatus })}
                          className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11px]"
                        >
                          <option value="todo">انجام‌نشده</option>
                          <option value="in_progress">در جریان</option>
                          <option value="blocked">مسدود</option>
                          <option value="done">انجام‌شده</option>
                        </select>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
