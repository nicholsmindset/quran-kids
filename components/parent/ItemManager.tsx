'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { CATEGORY_INFO, MAX_ACTIVE_ITEMS } from '@/lib/constants';
import { ChecklistCategory } from '@/types';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';

const EMOJI_OPTIONS = ['✨', '🌟', '📝', '💪', '🎯', '🤲', '📿', '🕌', '📖', '❤️', '🌙', '☀️'];

export default function ItemManager() {
  const checklistItems = useAppStore((s) => s.checklistItems);
  const toggleItemActive = useAppStore((s) => s.toggleItemActive);
  const addCustomItem = useAppStore((s) => s.addCustomItem);
  const removeCustomItem = useAppStore((s) => s.removeCustomItem);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newCategory, setNewCategory] = useState<ChecklistCategory>('custom');
  const [newIcon, setNewIcon] = useState('✨');

  const activeCount = checklistItems.filter(i => i.isActive).length;

  const handleAdd = () => {
    if (!newLabel.trim()) return;
    addCustomItem({
      label: newLabel.trim(),
      category: newCategory,
      icon: newIcon,
    });
    setNewLabel('');
    setNewCategory('custom');
    setNewIcon('✨');
    setShowAddModal(false);
  };

  const categories = Array.from(new Set(checklistItems.map(i => i.category)));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-text-primary">
          Checklist Items ({activeCount}/{MAX_ACTIVE_ITEMS})
        </h3>
        <Button
          onClick={() => setShowAddModal(true)}
          size="sm"
          disabled={activeCount >= MAX_ACTIVE_ITEMS}
        >
          <Plus size={16} className="inline mr-1" />
          Add Item
        </Button>
      </div>

      {categories.map((cat) => {
        const items = checklistItems.filter(i => i.category === cat);
        const info = CATEGORY_INFO[cat] || { label: cat, icon: '📋' };
        return (
          <Card key={cat}>
            <h4 className="font-heading font-semibold text-text-primary mb-2">
              {info.icon} {info.label}
            </h4>
            <div className="space-y-2">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="flex items-center justify-between py-2 px-3 rounded-kid bg-gray-50"
                >
                  <div className="flex items-center gap-2">
                    <span>{item.icon}</span>
                    <span className={`text-sm font-body ${item.isActive ? 'text-text-primary' : 'text-text-secondary line-through'}`}>
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleItemActive(item.id)}
                      className="p-1.5 rounded-full hover:bg-gray-200"
                      aria-label={item.isActive ? `Hide ${item.label}` : `Show ${item.label}`}
                    >
                      {item.isActive ? (
                        <Eye size={16} className="text-secondary" />
                      ) : (
                        <EyeOff size={16} className="text-text-secondary" />
                      )}
                    </button>
                    {!item.isDefault && (
                      <button
                        onClick={() => removeCustomItem(item.id)}
                        aria-label={`Remove ${item.label}`}
                        className="p-1.5 rounded-full hover:bg-red-50"
                      >
                        <Trash2 size={16} className="text-danger" />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        );
      })}

      {/* Add Item Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Custom Item">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-heading font-semibold text-text-primary mb-1">
              Item Name
            </label>
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="e.g., Read Islamic story"
              className="w-full px-4 py-3 rounded-kid border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-base font-body"
              maxLength={50}
            />
          </div>

          <div>
            <label className="block text-sm font-heading font-semibold text-text-primary mb-1">
              Category
            </label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as ChecklistCategory)}
              className="w-full px-4 py-3 rounded-kid border border-gray-200 focus:border-primary outline-none text-base font-body"
            >
              {Object.entries(CATEGORY_INFO).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.icon} {info.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-heading font-semibold text-text-primary mb-1">
              Icon
            </label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => setNewIcon(emoji)}
                  className={`
                    w-10 h-10 rounded-kid flex items-center justify-center text-xl
                    ${newIcon === emoji ? 'bg-primary/10 ring-2 ring-primary' : 'bg-gray-50 hover:bg-gray-100'}
                  `}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleAdd} fullWidth disabled={!newLabel.trim()}>
            Add Item
          </Button>
        </div>
      </Modal>
    </div>
  );
}
