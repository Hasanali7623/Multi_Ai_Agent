import React, { useState } from 'react';
import ProfileCard from '../components/ProfileCard';
import { Key, Bell, Lock, Shield, ChevronRight, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const ToggleSwitch = ({ enabled, onChange }) => (
  <button
    onClick={() => onChange(!enabled)}
    className={`relative w-11 h-6 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-[#111318] ${
      enabled ? 'bg-primary-500 shadow-md shadow-primary-500/30' : 'bg-gray-200 dark:bg-white/10'
    }`}
  >
    <span
      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
        enabled ? 'translate-x-5' : 'translate-x-0'
      }`}
    />
  </button>
);

const SectionCard = ({ title, icon, iconBg, children }) => (
  <div className="bg-white dark:bg-[#111318] rounded-3xl border border-gray-100 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.1)] overflow-hidden">
    <div className="px-6 py-5 border-b border-gray-100 dark:border-white/5 flex items-center gap-3">
      <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
      <h2 className="text-[15px] font-bold text-gray-900 dark:text-white">{title}</h2>
    </div>
    <div className="p-5 space-y-3">{children}</div>
  </div>
);

const Profile = () => {
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    taskReminders: true,
    marketingEmails: false,
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwState, setPwState] = useState({ loading: false, error: null, success: false });
  const [showPwForm, setShowPwForm] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwState({ loading: false, error: 'New passwords do not match.', success: false });
      return;
    }
    if (pwForm.newPassword.length < 6) {
      setPwState({ loading: false, error: 'Password must be at least 6 characters.', success: false });
      return;
    }
    setPwState({ loading: true, error: null, success: false });
    try {
      await api.put('/profile/password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwState({ loading: false, error: null, success: true });
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => {
        setShowPwForm(false);
        setPwState({ loading: false, error: null, success: false });
      }, 2000);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to change password. Please check your current password.';
      setPwState({ loading: false, error: msg, success: false });
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">My Profile</h1>
        <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">Manage your account information and preferences.</p>
      </div>

      {/* Profile Card (existing component) */}
      <ProfileCard />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* ── Security Settings ── */}
        <SectionCard
          title="Security Settings"
          icon={<Key className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />}
          iconBg="bg-blue-50 dark:bg-blue-500/10"
        >
          {/* Change Password accordion */}
          <div className="rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden">
            <button
              onClick={() => { setShowPwForm(!showPwForm); setPwState({ loading: false, error: null, success: false }); }}
              className="w-full flex items-center justify-between px-4 py-3.5 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                  <Lock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-[14px] font-semibold text-gray-700 dark:text-gray-200">Change Password</span>
              </div>
              <ChevronRight className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${showPwForm ? 'rotate-90' : ''}`} />
            </button>

            {showPwForm && (
              <form onSubmit={handlePasswordChange} className="px-4 pb-4 pt-3 space-y-3 border-t border-gray-100 dark:border-white/10 bg-white dark:bg-black/10">
                {['currentPassword', 'newPassword', 'confirmPassword'].map((field) => (
                  <div key={field}>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                      {field.replace(/([A-Z])/g, ' $1').trim()}
                    </label>
                    <input
                      type="password"
                      value={pwForm[field]}
                      onChange={e => setPwForm(prev => ({ ...prev, [field]: e.target.value }))}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20 text-gray-900 dark:text-white text-[14px] focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all placeholder:text-gray-400"
                      placeholder="••••••••"
                    />
                  </div>
                ))}
                {pwState.error && (
                  <p className="text-[12px] text-red-500 flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center font-bold text-[10px]">!</span>
                    {pwState.error}
                  </p>
                )}
                {pwState.success && (
                  <div className="flex items-center gap-2 text-[12px] text-green-600 dark:text-green-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Password changed successfully!
                  </div>
                )}
                <button
                  type="submit"
                  disabled={pwState.loading}
                  className="w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-[13px] font-bold transition-colors disabled:opacity-60"
                >
                  {pwState.loading ? 'Saving…' : 'Update Password'}
                </button>
              </form>
            )}
          </div>

          {/* 2FA */}
          <div className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
            <div className="h-8 w-8 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
              <Shield className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <span className="text-[14px] font-semibold text-gray-700 dark:text-gray-200 flex-1">Two-Factor Authentication</span>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400 font-bold">Soon</span>
          </div>
        </SectionCard>

        {/* ── Notification Preferences ── */}
        <SectionCard
          title="Notification Preferences"
          icon={<Bell className="h-4.5 w-4.5 text-amber-500" />}
          iconBg="bg-amber-50 dark:bg-amber-500/10"
        >
          {[
            { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive activity updates via email' },
            { key: 'taskReminders', label: 'Task Reminders', desc: 'Get reminders for upcoming tasks' },
            { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Promotional offers and news' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
              <div>
                <p className="text-[14px] font-semibold text-gray-900 dark:text-white">{label}</p>
                <p className="text-[12px] text-gray-400 dark:text-gray-500 mt-0.5">{desc}</p>
              </div>
              <ToggleSwitch
                enabled={notifications[key]}
                onChange={(val) => setNotifications(prev => ({ ...prev, [key]: val }))}
              />
            </div>
          ))}
        </SectionCard>
      </div>
    </div>
  );
};

export default Profile;
