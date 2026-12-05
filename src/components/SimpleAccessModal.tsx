import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  Key,
  ShieldCheck,
  ChefHat,
  Trash2,
  Copy,
  Check,
  UserPlus,
  Share2,
  LogOut,
  AlertCircle,
  Code2
} from 'lucide-react';

export interface SimpleAccessUser {
  id: string;
  identifier: string; // Gmail or Passcode (e.g. ur777048@gmail.com or 1234)
  role: 'developer' | 'owner' | 'chef' | 'manager';
  name: string;
}

interface SimpleAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: SimpleAccessUser | null;
  onLogin: (user: SimpleAccessUser) => void;
  onLogout: () => void;
  authorizedUsers: SimpleAccessUser[];
  onAddUser: (user: SimpleAccessUser) => void;
  onRemoveUser: (id: string) => void;
}

export const SimpleAccessModal: React.FC<SimpleAccessModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout,
  authorizedUsers,
  onAddUser,
  onRemoveUser,
}) => {
  // Login input
  const [loginInput, setLoginInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // New person input
  const [newIdentifier, setNewIdentifier] = useState('');
  const [newRole, setNewRole] = useState<'developer' | 'owner' | 'chef' | 'manager'>('chef');
  const [newName, setNewName] = useState('');

  // Copy feedback
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const appShareUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ais-pre-ehqfp5f7xqdmf3pa2j7zi6-859038079017.asia-southeast1.run.app';

  const formatRoleLabel = (role: SimpleAccessUser['role']) => {
    switch (role) {
      case 'developer':
        return '🛠️ Developer';
      case 'owner':
        return '👑 Restaurant Owner';
      case 'chef':
        return '👨‍🍳 Head Chef';
      case 'manager':
        return '📋 Floor Manager';
      default:
        return 'Staff';
    }
  };

  // Handle simple login
  const handleAttemptLogin = (valueToTest?: string) => {
    const val = (valueToTest || loginInput).trim().toLowerCase();
    if (!val) {
      setLoginError('Please enter your Gmail or Passcode.');
      return;
    }

    // Check if entered value matches any authorized user's identifier
    const matched = authorizedUsers.find(
      (u) => u.identifier.trim().toLowerCase() === val
    );

    if (matched) {
      setLoginError(null);
      if (matched.identifier.trim().toLowerCase() === 'ur777048@gmail.com') {
        onLogin({ ...matched, role: 'developer', name: 'Developer' });
      } else {
        onLogin(matched);
      }
      setLoginInput('');
    } else {
      setLoginError(`"${val}" is not authorized. Try ur777048@gmail.com or passcode 1234.`);
    }
  };

  // Handle adding new person
  const handleAddNewUser = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = newIdentifier.trim().toLowerCase();
    if (!cleanId) return;

    const user: SimpleAccessUser = {
      id: `usr-${Date.now()}`,
      identifier: cleanId,
      role: newRole,
      name: newName.trim() || (cleanId.includes('@') ? cleanId.split('@')[0] : `Staff ${cleanId}`),
    };

    onAddUser(user);
    setNewIdentifier('');
    setNewName('');
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(appShareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-lg bg-[#140e0a] border border-amber-900/40 rounded-2xl overflow-hidden shadow-2xl text-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-800 bg-stone-950/70 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-serif">Staff & Team Access</h3>
              <p className="text-xs text-stone-400">Developer, Owner, and Kitchen Staff Portal.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-850 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* 1. Current Status Bar */}
          {currentUser ? (
            <div className="p-4 rounded-xl bg-stone-950 border border-amber-500/30 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <p className="text-xs text-stone-300">
                    Logged in as{' '}
                    <strong className="text-white">
                      {currentUser.identifier.toLowerCase() === 'ur777048@gmail.com'
                        ? 'Developer'
                        : currentUser.name}
                    </strong>
                  </p>
                  <p className="text-[11px] font-mono text-amber-400">
                    Role:{' '}
                    {currentUser.identifier.toLowerCase() === 'ur777048@gmail.com'
                      ? '🛠️ Developer'
                      : formatRoleLabel(currentUser.role)}{' '}
                    ({currentUser.identifier})
                  </p>
                </div>
              </div>

              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-850 text-red-400 border border-stone-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          ) : (
            /* 2. Simple Login Form */
            <div className="space-y-3 p-4 rounded-xl bg-stone-950 border border-stone-800">
              <label className="block text-xs font-semibold text-white">
                Enter Gmail or Passcode ID:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => {
                    setLoginInput(e.target.value);
                    if (loginError) setLoginError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAttemptLogin();
                  }}
                  placeholder="e.g. ur777048@gmail.com or 1234"
                  className="flex-1 px-3.5 py-2.5 bg-stone-900 border border-stone-800 rounded-lg text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 font-mono"
                />
                <button
                  onClick={() => handleAttemptLogin()}
                  className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition-all shadow-md shrink-0"
                >
                  Log In
                </button>
              </div>

              {loginError && (
                <div className="flex items-center gap-2 text-xs text-red-300 pt-1">
                  <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Quick 1-click test buttons */}
              <div className="pt-2 flex flex-wrap gap-1.5 text-xs">
                <span className="text-[11px] text-stone-400 w-full">Quick 1-tap testing:</span>
                <button
                  type="button"
                  onClick={() => handleAttemptLogin('ur777048@gmail.com')}
                  className="px-2.5 py-1 rounded bg-stone-900 hover:bg-stone-850 border border-stone-800 text-amber-300 text-[11px] flex items-center gap-1"
                >
                  <span>🛠️ Login as Developer (ur777048@gmail.com)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAttemptLogin('owner@tandooriwala.com')}
                  className="px-2.5 py-1 rounded bg-stone-900 hover:bg-stone-850 border border-stone-800 text-stone-300 text-[11px] flex items-center gap-1"
                >
                  <span>👑 Owner</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAttemptLogin('1234')}
                  className="px-2.5 py-1 rounded bg-stone-900 hover:bg-stone-850 border border-stone-800 text-stone-300 text-[11px] flex items-center gap-1"
                >
                  <span>👨‍🍳 Chef (1234)</span>
                </button>
              </div>
            </div>
          )}

          {/* 3. Give Access to Another Person (Simple Add) */}
          <div className="space-y-3 pt-2 border-t border-stone-800">
            <div className="flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-amber-400" />
              <h4 className="text-sm font-bold text-white">Give Access to Someone</h4>
            </div>

            <form onSubmit={handleAddNewUser} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={newIdentifier}
                  onChange={(e) => setNewIdentifier(e.target.value)}
                  placeholder="Their Gmail or Passcode (e.g. chef55 or alex@gmail.com)"
                  className="px-3 py-2 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 font-mono"
                />

                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Person's Name (e.g. Owner Vikram or Chef Ali)"
                  className="px-3 py-2 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as any)}
                  className="flex-1 px-3 py-2 bg-stone-950 border border-stone-800 rounded-lg text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="owner">Role: Restaurant Owner (Proprietor)</option>
                  <option value="chef">Role: Head Chef (Kitchen Orders)</option>
                  <option value="manager">Role: Floor Manager (Reservations)</option>
                  <option value="developer">Role: Developer / Engineering</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-white font-semibold text-xs rounded-lg transition-colors shrink-0"
                >
                  Add Person
                </button>
              </div>
            </form>
          </div>

          {/* 4. Who Has Access List */}
          <div className="space-y-2 pt-2 border-t border-stone-800">
            <span className="text-xs font-semibold text-stone-400 block">
              People With Access ({authorizedUsers.length}):
            </span>
            <div className="space-y-1.5">
              {authorizedUsers.map((u) => (
                <div
                  key={u.id}
                  className="p-2.5 rounded-lg bg-stone-950 border border-stone-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-semibold text-white">
                      {u.identifier.toLowerCase() === 'ur777048@gmail.com' ? 'Developer' : u.name}
                    </span>
                    <span className="text-[11px] font-mono text-amber-400 ml-2">
                      [{u.identifier}]
                    </span>
                    <span className="text-[10px] text-stone-400 ml-2">
                      ({u.identifier.toLowerCase() === 'ur777048@gmail.com' ? '🛠️ Developer' : formatRoleLabel(u.role)})
                    </span>
                  </div>

                  {u.identifier !== 'ur777048@gmail.com' && (
                    <button
                      onClick={() => onRemoveUser(u.id)}
                      className="p-1 text-stone-500 hover:text-red-400 transition-colors"
                      title="Remove access"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 5. Simple Share Website Link */}
          <div className="pt-2 border-t border-stone-800 flex items-center justify-between gap-3 text-xs">
            <span className="text-stone-400">Share Public Restaurant Link:</span>
            <button
              onClick={copyShareLink}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-850 text-amber-300 border border-stone-800 rounded-lg font-medium transition-colors"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied Link!' : 'Copy Website Link'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
