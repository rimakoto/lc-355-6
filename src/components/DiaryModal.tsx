import { useState, useEffect } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import { Quote, DiaryEntry } from '@/types';
import { useQuoteStore } from '@/store/useQuoteStore';

interface DiaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  quote: Quote | null;
}

export default function DiaryModal({ isOpen, onClose, quote }: DiaryModalProps) {
  const { addDiaryEntry, updateDiaryEntry, deleteDiaryEntry, getDiaryByQuoteId } = useQuoteStore();
  const [content, setContent] = useState('');
  const [existingDiary, setExistingDiary] = useState<DiaryEntry | undefined>(undefined);

  useEffect(() => {
    if (isOpen && quote) {
      const diary = getDiaryByQuoteId(quote.id);
      setExistingDiary(diary);
      setContent(diary?.content || '');
    }
  }, [isOpen, quote, getDiaryByQuoteId]);

  if (!isOpen || !quote) return null;

  const handleSave = () => {
    if (!content.trim()) return;

    if (existingDiary) {
      updateDiaryEntry(existingDiary.id, content.trim());
    } else {
      addDiaryEntry(quote.id, content.trim());
    }
    onClose();
  };

  const handleDelete = () => {
    if (existingDiary && window.confirm('确定要删除这篇日记吗？')) {
      deleteDiaryEntry(existingDiary.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-slideUp">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">
            {existingDiary ? '编辑感想' : '写点什么'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5">
          <div className="mb-4 p-4 bg-amber-50 rounded-xl border border-amber-100">
            <p className="text-gray-700 italic leading-relaxed">"{quote.text}"</p>
            <p className="text-right text-sm text-gray-500 mt-2">— {quote.author}</p>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-2 block">你的感想</span>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="看到这句话，你想到了什么？"
                className="w-full h-40 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all text-gray-700 leading-relaxed"
                autoFocus
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between p-5 border-t border-gray-100 bg-gray-50">
          {existingDiary ? (
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 px-4 py-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
              <span>删除</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              disabled={!content.trim()}
              className="flex items-center gap-2 px-5 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={18} />
              <span>{existingDiary ? '保存修改' : '保存'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
