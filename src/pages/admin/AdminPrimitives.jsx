import React, { useEffect } from 'react';
import { Icon } from '../../components/Icons';

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[90] bg-[#0F213B]/65 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-lift border border-slate-200 space-y-5 animate-fade-in"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
            <Icon name="trash" className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F213B]">{title}</h3>
            <p className="text-sm text-[#64748B] mt-1 leading-relaxed">{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full border border-slate-200 text-sm font-bold text-[#1E293B] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminModal({ open, title, onClose, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] bg-[#0F213B]/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-lift border border-slate-200 space-y-5 my-8 animate-fade-in max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0F213B]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-full border border-slate-200 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F213B] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <Icon name="close" className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ActionButtons({ onView, onEdit, onDelete }) {
  return (
    <div className="inline-flex items-center gap-1.5">
      {onView && (
        <button
          type="button"
          onClick={onView}
          title="View details"
          aria-label="View item"
          className="h-8 w-8 rounded-full bg-slate-100 hover:bg-[#152C4E] text-[#152C4E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <Icon name="eye" className="w-4 h-4" />
        </button>
      )}
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          title="Edit"
          aria-label="Edit item"
          className="h-8 w-8 rounded-full bg-amber-50 hover:bg-[#C59B3D] text-[#B58A38] hover:text-[#0F213B] flex items-center justify-center transition-colors cursor-pointer"
        >
          <Icon name="pencil" className="w-4 h-4" />
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          title="Delete"
          aria-label="Delete item"
          className="h-8 w-8 rounded-full bg-red-50 hover:bg-red-600 text-red-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <Icon name="trash" className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
