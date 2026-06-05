import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getProfile, updateProfile } from '../services/profileService';
import { User, Mail, Shield, Calendar, Edit2, Check, X, Loader2 } from 'lucide-react';

const ProfileCard = () => {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editName, setEditName] = useState('');
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        setProfile(res.data);
        setEditName(res.data.name || '');
      } catch (e) {
        // Fall back to auth context user
        if (authUser) {
          setProfile(authUser);
          setEditName(authUser.name || '');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [authUser]);

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      const res = await updateProfile({ fullName: editName });
      setProfile(res.data);
      setEditing(false);
      // Update localStorage user
      const stored = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({ ...stored, name: res.data.name }));
    } catch (e) {
      setSaveError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditName(profile?.name || '');
    setEditing(false);
    setSaveError(null);
  };

  if (loading) {
    return (
      <div className="glass-card p-10 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  const initials = (profile?.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="glass-card overflow-hidden">
      {/* Banner */}
      <div className="h-32 bg-gradient-to-r from-primary-500 via-purple-500 to-blue-600 relative">
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')]" />
      </div>

      <div className="px-6 pb-6 relative">
        {/* Avatar + Edit button row */}
        <div className="flex justify-between items-end -mt-12 mb-6">
          <div className="h-24 w-24 rounded-full bg-white dark:bg-dark-surface p-1 shadow-lg ring-4 ring-white dark:ring-dark-surface">
            <div className="h-full w-full rounded-full bg-gradient-to-br from-primary-400 to-blue-500 flex items-center justify-center text-2xl font-bold text-white">
              {initials}
            </div>
          </div>
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-2 btn-secondary text-sm"
            >
              <Edit2 className="h-4 w-4" />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 dark:border-dark-border text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition-colors hover:bg-gray-50 dark:hover:bg-dark-bg"
              >
                <X className="h-4 w-4" />
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Name & email */}
        <div className="mb-6">
          {editing ? (
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Display Name</label>
              <input
                value={editName}
                onChange={e => setEditName(e.target.value)}
                className="w-full max-w-sm rounded-lg border border-gray-300 dark:border-dark-border bg-gray-50 dark:bg-dark-bg px-3 py-2 text-gray-900 dark:text-white text-lg font-bold focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Your full name"
              />
              {saveError && <p className="text-xs text-red-500 mt-1">{saveError}</p>}
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{profile?.name || 'User'}</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5">{profile?.email}</p>
            </>
          )}
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-gray-100 dark:border-dark-border pt-6">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex-shrink-0">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Email</p>
              <p className="mt-0.5 text-sm font-semibold text-gray-900 dark:text-white break-all">{profile?.email || '—'}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex-shrink-0">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Role</p>
              <p className="mt-0.5 text-sm font-semibold text-gray-900 dark:text-white capitalize">
                {profile?.role?.toLowerCase() || 'User'}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 flex-shrink-0">
              <Calendar className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Member Since</p>
              <p className="mt-0.5 text-sm font-semibold text-gray-900 dark:text-white">
                {profile?.createdAt
                  ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                  : 'Today'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
