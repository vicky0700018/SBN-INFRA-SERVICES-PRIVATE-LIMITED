import React from 'react';
import { Icon } from '../../components/Icons';

export function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#211B63]/15 space-y-4 animate-fade-in">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            <Icon name="trash" className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#171345]">{title}</h3>
            <p className="text-sm text-[#74758A] mt-1 leading-relaxed">{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-[#211B63]/20 text-sm font-semibold text-[#25243A] hover:bg-[#F7F8FC] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminModal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-[#211B63]/15 space-y-5 my-8 animate-fade-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#211B63]/10">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#171345]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#74758A] hover:bg-[#F7F8FC] hover:text-[#171345] cursor-pointer"
            aria-label="Close modal"
          >
            <Icon name="close" className="w-5 h-5" />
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
          title="View"
          aria-label="View item"
          className="p-2 rounded-lg bg-[#F7F8FC] hover:bg-[#211B63] text-[#211B63] hover:text-white transition-colors cursor-pointer"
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
          className="p-2 rounded-lg bg-amber-50 hover:bg-[#B58A38] text-[#B58A38] hover:text-white transition-colors cursor-pointer"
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
          className="p-2 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-colors cursor-pointer"
        >
          <Icon name="trash" className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
