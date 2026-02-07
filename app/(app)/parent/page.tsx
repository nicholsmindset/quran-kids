'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import PinGate from '@/components/parent/PinGate';
import WeeklyReport from '@/components/parent/WeeklyReport';
import ItemManager from '@/components/parent/ItemManager';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { LogOut, Download, Trash2, Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function ParentPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState<'dashboard' | 'items' | 'settings'>('dashboard');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const parentSettings = useAppStore((s) => s.parentSettings);
  const updateParentSettings = useAppStore((s) => s.updateParentSettings);
  const profile = useAppStore((s) => s.profile);
  const setProfile = useAppStore((s) => s.setProfile);
  const exportData = useAppStore((s) => s.exportData);
  const resetAllData = useAppStore((s) => s.resetAllData);

  if (!authenticated) {
    return <PinGate onSuccess={() => setAuthenticated(true)} />;
  }

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ibadah-checklist-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    resetAllData();
    setAuthenticated(false);
    setShowResetConfirm(false);
  };

  const sections = [
    { value: 'dashboard', label: 'Dashboard', icon: '📊' },
    { value: 'items', label: 'Items', icon: '📝' },
    { value: 'settings', label: 'Settings', icon: '⚙️' },
  ] as const;

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h1 className="text-2xl font-heading font-bold text-text-primary">
          👨‍👩‍👧 Parent Area
        </h1>
        <button
          onClick={() => setAuthenticated(false)}
          className="p-2 rounded-full hover:bg-gray-100"
          title="Lock"
        >
          <LogOut size={20} className="text-text-secondary" />
        </button>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2 px-4 mb-4">
        {sections.map((s) => (
          <button
            key={s.value}
            onClick={() => setActiveSection(s.value)}
            className={`
              flex-1 py-2.5 rounded-pill font-heading font-semibold text-sm transition-colors
              ${activeSection === s.value
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-text-secondary'
              }
            `}
          >
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      <div className="px-4">
        {activeSection === 'dashboard' && <WeeklyReport />}

        {activeSection === 'items' && <ItemManager />}

        {activeSection === 'settings' && (
          <div className="space-y-4">
            {/* Child profile */}
            <Card>
              <h3 className="font-heading font-bold text-text-primary mb-3">
                Child Profile
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-heading font-semibold text-text-secondary mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={profile?.name || ''}
                    onChange={(e) =>
                      profile && setProfile({ ...profile, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-kid border border-gray-200 focus:border-primary outline-none text-base font-body"
                  />
                </div>
                <div>
                  <label className="block text-sm font-heading font-semibold text-text-secondary mb-1">
                    Avatar
                  </label>
                  <span className="text-3xl">{profile?.avatar}</span>
                </div>
              </div>
            </Card>

            {/* App settings */}
            <Card>
              <h3 className="font-heading font-bold text-text-primary mb-3">
                App Settings
              </h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    {parentSettings.enableSounds ? (
                      <Volume2 size={20} className="text-primary" />
                    ) : (
                      <VolumeX size={20} className="text-text-secondary" />
                    )}
                    <span className="font-body text-text-primary">Sound Effects</span>
                  </div>
                  <button
                    onClick={() =>
                      updateParentSettings({ enableSounds: !parentSettings.enableSounds })
                    }
                    className={`
                      w-12 h-7 rounded-full transition-colors relative
                      ${parentSettings.enableSounds ? 'bg-secondary' : 'bg-gray-300'}
                    `}
                  >
                    <div
                      className={`
                        w-5 h-5 rounded-full bg-white shadow absolute top-1 transition-transform
                        ${parentSettings.enableSounds ? 'translate-x-6' : 'translate-x-1'}
                      `}
                    />
                  </button>
                </label>

                <label className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Sparkles size={20} className={parentSettings.enableAnimations ? 'text-primary' : 'text-text-secondary'} />
                    <span className="font-body text-text-primary">Animations</span>
                  </div>
                  <button
                    onClick={() =>
                      updateParentSettings({ enableAnimations: !parentSettings.enableAnimations })
                    }
                    className={`
                      w-12 h-7 rounded-full transition-colors relative
                      ${parentSettings.enableAnimations ? 'bg-secondary' : 'bg-gray-300'}
                    `}
                  >
                    <div
                      className={`
                        w-5 h-5 rounded-full bg-white shadow absolute top-1 transition-transform
                        ${parentSettings.enableAnimations ? 'translate-x-6' : 'translate-x-1'}
                      `}
                    />
                  </button>
                </label>
              </div>
            </Card>

            {/* Data management */}
            <Card>
              <h3 className="font-heading font-bold text-text-primary mb-3">
                Data Management
              </h3>
              <div className="space-y-3">
                <Button onClick={handleExport} variant="ghost" fullWidth>
                  <Download size={16} className="inline mr-2" />
                  Export Data (JSON)
                </Button>
                <Button
                  onClick={() => setShowResetConfirm(true)}
                  variant="danger"
                  fullWidth
                >
                  <Trash2 size={16} className="inline mr-2" />
                  Reset All Data
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Reset confirmation */}
      <Modal
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        title="Reset All Data?"
      >
        <div className="text-center py-4">
          <p className="text-text-secondary font-body mb-4">
            This will permanently delete all progress, badges, stickers, and settings.
            This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button
              onClick={() => setShowResetConfirm(false)}
              variant="ghost"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button onClick={handleReset} variant="danger" className="flex-1">
              Reset Everything
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
