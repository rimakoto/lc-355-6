import { useState } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { useQuoteStore } from '@/store/useQuoteStore';

interface SelfQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SelfQuoteModal({ isOpen, onClose }: SelfQuoteModalProps) {
  const { addCustomQuote } = useQuoteStore();
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (!text.trim()) return;

    addCustomQuote(text.trim(), author.trim() || '自己');
    setText('');
    setAuthor('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-slideUp">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-amber-500" />
            <h3 className="text-lg font-semibold text-gray-800">写给自己的一句话</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5">
          <div className="mb-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100">
            <p className="text-sm text-gray-600 leading-relaxed">
              💌 写一句鼓励自己的话存入本地名言库，未来某一天随机抽到时，就像收到过去的自己寄来的一封信。
            </p>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-2 block">想对自己说什么？</span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="例如：今天也要好好吃饭，好好睡觉，好好爱自己。"
                className="w-full h-28 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all text-gray-700 leading-relaxed"
                autoFocus
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-2 block">署名（选填）</span>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="默认为「自己」"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all text-gray-700"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-100 bg-gray-50">
          <button
            onClick={onClose}
            className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            disabled={!text.trim()}
            className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            <Send size={18} />
            <span>存入名言库</span>
          </button>
        </div>
      </div>
    </div>
  );
}
