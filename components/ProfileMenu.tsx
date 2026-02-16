import React, { useState, useEffect, useRef } from 'react';
import * as ReactDOM from 'react-dom';
import { UserProfile } from '../types';
import { LogOut, User, Edit2, X, Check } from 'lucide-react';

interface ProfileMenuProps {
  user: UserProfile;
  onLogout: () => void;
  onUpdateProfile: (updatedProfile: Partial<UserProfile>) => void;
}

const AVATAR_OPTIONS = ['🧑‍💻', '👩‍💻', '🥷', '🦸', '🤖', '👽', '🦊', '🐯', '🦁', '🦄', '💀', '👾'];

const DROPDOWN_Z = 9998;
const MODAL_OVERLAY_Z = 10000;
const MODAL_Z = 10001;

export const ProfileMenu: React.FC<ProfileMenuProps> = ({ user, onLogout, onUpdateProfile }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState(user.username);
  const [editAvatar, setEditAvatar] = useState(user.avatar);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [dropdownRect, setDropdownRect] = useState({ top: 0, right: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setEditName(user.username);
    setEditAvatar(user.avatar);
  }, [user.username, user.avatar]);

  useEffect(() => {
    if (showEditModal) {
      setEditName(user.username);
      setEditAvatar(user.avatar);
    }
  }, [showEditModal, user.username, user.avatar]);

  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownRect({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      });
    }
  }, [isOpen]);

  const openDropdown = () => setIsOpen(true);
  const closeDropdown = () => {
    setIsOpen(false);
    setShowLogoutConfirm(false);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowEditModal(true);
    closeDropdown();
  };

  const handleLogoutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (showLogoutConfirm) {
      onLogout();
      closeDropdown();
    } else {
      setShowLogoutConfirm(true);
    }
  };

  const handleSaveProfile = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onUpdateProfile({ username: editName, avatar: editAvatar });
    setShowEditModal(false);
    closeDropdown();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (e.target === e.currentTarget) closeDropdown();
  };

  const dropdownContent = isOpen && (
    <>
      <div
        role="presentation"
        style={{ zIndex: DROPDOWN_Z }}
        className="fixed inset-0"
        onClick={handleBackdropClick}
      />
      <div
        style={{
          position: 'fixed',
          top: dropdownRect.top,
          right: dropdownRect.right,
          zIndex: DROPDOWN_Z + 1,
        }}
        className="w-56 rounded-2xl bg-slate-800/98 border border-slate-600/50 shadow-2xl shadow-black/50 backdrop-blur-xl overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
        role="menu"
      >
        <div className="p-4 border-b border-slate-700/80">
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
            Signed in as
          </p>
          <p className="text-sm font-semibold text-white truncate mt-0.5">{user.email}</p>
        </div>
        <div className="p-2">
          <button
            type="button"
            role="menuitem"
            onClick={handleEditClick}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-700/80 hover:text-white flex items-center gap-3 transition-colors focus:outline-none focus:bg-slate-700/80"
          >
            <Edit2 className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden />
            Edit Profile
          </button>
          {showLogoutConfirm ? (
            <div className="px-4 py-3 space-y-2">
              <p className="text-xs text-slate-400">Log out of this device?</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setShowLogoutConfirm(false); }}
                  className="flex-1 py-2 rounded-lg text-xs font-medium bg-slate-700 text-slate-300 hover:bg-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="flex-1 py-2 rounded-lg text-xs font-medium bg-red-600/90 text-white hover:bg-red-500"
                >
                  Yes, log out
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              role="menuitem"
              onClick={handleLogoutClick}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 flex items-center gap-3 transition-colors focus:outline-none focus:bg-red-500/10"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden />
              Logout
            </button>
          )}
        </div>
      </div>
    </>
  );

  const modalContent = showEditModal && (
    <div
      style={{ zIndex: MODAL_OVERLAY_Z }}
      className="fixed inset-0 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && setShowEditModal(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
    >
      <div
        style={{ zIndex: MODAL_Z }}
        className="bg-slate-900 border border-slate-600/50 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-700/80">
          <h2 id="edit-profile-title" className="text-xl font-bold text-white">
            Edit Profile
          </h2>
          <button
            type="button"
            onClick={() => setShowEditModal(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Avatar</label>
            <div className="grid grid-cols-6 gap-2">
              {AVATAR_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setEditAvatar(emoji)}
                  className={`
                    w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all
                    ${editAvatar === emoji
                      ? 'bg-indigo-600 border-2 border-indigo-400 shadow-lg shadow-indigo-500/30 scale-105'
                      : 'bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-600'
                    }
                  `}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full bg-slate-800/80 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50"
                placeholder="Your name"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={handleSaveProfile}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            <Check className="w-5 h-5" /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={openDropdown}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex items-center gap-2 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-600/50 rounded-full py-1.5 pl-3 pr-2 transition-all duration-200 shadow-lg hover:border-indigo-500/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
      >
        <span className="text-sm font-semibold text-white hidden md:block max-w-[120px] truncate">
          {user.username}
        </span>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg ring-2 ring-white/10 shrink-0">
          {user.avatar || '🧑‍💻'}
        </div>
      </button>

      {typeof document !== 'undefined' && dropdownContent && ReactDOM.createPortal(dropdownContent, document.body)}
      {typeof document !== 'undefined' && modalContent && ReactDOM.createPortal(modalContent, document.body)}
    </div>
  );
};
