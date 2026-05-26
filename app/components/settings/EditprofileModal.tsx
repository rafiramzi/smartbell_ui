"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Save, User } from "lucide-react";
import {
  AdminProfile,
  AVATAR_ACCEPT,
  AVATAR_MAX_MB,
  EditProfileResult,
} from "../SettingsTypes";
import { cn } from "@/lib/utils";
import Modal from "../Modal";

interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  profile: AdminProfile;
  onSave: (result: EditProfileResult) => void;
}

const AVATAR_MAX_BYTES = AVATAR_MAX_MB * 1024 * 1024;
const MIN_PASSWORD = 8;

// Small section label used for the three groups in the form.
function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
      {children}
    </p>
  );
}

export default function EditProfileModal({
  open,
  onClose,
  profile,
  onSave,
}: EditProfileModalProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  // Profile fields.
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role);
  const [email, setEmail] = useState(profile.email);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  // Password fields.
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Reset everything whenever the modal opens.
  useEffect(() => {
    if (!open) return;
    setName(profile.name);
    setRole(profile.role);
    setEmail(profile.email);
    setAvatarUrl(profile.avatarUrl);
    setAvatarError(null);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }, [open, profile]);

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  const handleAvatarFile = (file: File | undefined) => {
    if (!file) return;
    const okType = AVATAR_ACCEPT.split(",").some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );
    if (!okType) {
      setAvatarError("Use a JPG or PNG image.");
      return;
    }
    if (file.size > AVATAR_MAX_BYTES) {
      setAvatarError(`Image is too large. Max ${AVATAR_MAX_MB}MB.`);
      return;
    }
    setAvatarError(null);
    // Local preview only — real upload happens on save via the API.
    setAvatarUrl(URL.createObjectURL(file));
  };

  // --- Password validation ---
  // The password section is optional; it's only "in use" once any field is touched.
  const passwordTouched =
    currentPassword !== "" || newPassword !== "" || confirmPassword !== "";

  let passwordError: string | null = null;
  if (passwordTouched) {
    if (!currentPassword) {
      passwordError = "Enter your current password.";
    } else if (newPassword.length < MIN_PASSWORD) {
      passwordError = `New password must be at least ${MIN_PASSWORD} characters.`;
    } else if (newPassword !== confirmPassword) {
      passwordError = "New passwords do not match.";
    }
  }

  const canSave = name.trim() !== "" && email.trim() !== "" && !passwordError;

  const handleSave = () => {
    if (!canSave) return;
    onSave({
      profile: {
        name: name.trim(),
        role: role.trim(),
        email: email.trim(),
        avatarUrl,
      },
      passwordChange: passwordTouched
        ? { currentPassword, newPassword }
        : null,
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit Profile"
      footer={
        <>
          <button
            onClick={onClose}
            className="text-sm font-medium text-gray-500 hover:text-gray-700 px-3 py-2 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={cn(
              "flex items-center gap-2 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors",
              canSave
                ? "bg-[#C0001D] hover:bg-[#a0001a]"
                : "bg-gray-300 cursor-not-allowed"
            )}
          >
            <Save size={14} />
            Save Changes
          </button>
        </>
      }
    >
      {/* ---- Profile Picture ---- */}
      <SectionLabel>Profile Picture</SectionLabel>
      <div className="flex items-center gap-4 mt-3 mb-6">
        <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center shrink-0">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xl font-semibold text-gray-400">
              {initials || <User size={26} />}
            </span>
          )}
        </div>
        <div>
          <p className="text-sm text-gray-700">
            Upload a new avatar. Larger images will be resized.
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            Maximum file size {AVATAR_MAX_MB}MB. Format: JPG, PNG.
          </p>
          <div className="flex items-center gap-4 mt-2.5">
            <button
              onClick={() => fileRef.current?.click()}
              className="border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium py-1.5 px-3 rounded-lg transition-colors"
            >
              Change Photo
            </button>
            {avatarUrl && (
              <button
                onClick={() => setAvatarUrl("")}
                className="text-sm font-medium text-[#C0001D] hover:text-[#a0001a] transition-colors"
              >
                Remove
              </button>
            )}
          </div>
          {avatarError && (
            <p className="text-xs text-[#C0001D] mt-1.5">{avatarError}</p>
          )}
          <input
            ref={fileRef}
            type="file"
            accept={AVATAR_ACCEPT}
            className="hidden"
            onChange={(e) => handleAvatarFile(e.target.files?.[0])}
          />
        </div>
      </div>

      {/* ---- Personal Information ---- */}
      <div className="border-t border-gray-100 pt-4">
        <SectionLabel>Personal Information</SectionLabel>
        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">
              Title / Role
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">
            Email Address
          </label>
          <div className="relative">
            <Mail
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50/60 pl-9 pr-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
            />
          </div>
        </div>
      </div>

      {/* ---- Update Password ---- */}
      <div className="border-t border-gray-100 pt-4 mt-6">
        <SectionLabel>Update Password</SectionLabel>
        <div className="rounded-lg bg-gray-50/70 border border-gray-100 p-4 mt-3">
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">
            Current Password
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
          />

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
              />
            </div>
          </div>

          {passwordError ? (
            <p className="text-xs text-[#C0001D] mt-2">{passwordError}</p>
          ) : (
            <p className="text-xs text-gray-400 mt-2">
              Minimum {MIN_PASSWORD} characters.
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}