"use client";

import { useState } from "react";
import { Mail, Phone, User } from "lucide-react";
import { AdminProfile, EditProfileResult } from "../SettingsTypes";
import EditProfileModal from "./EditprofileModal";

interface AdminProfileCardProps {
  admin: AdminProfile;
}

export default function AdminProfileCard({ admin }: AdminProfileCardProps) {
  const [profile, setProfile] = useState<AdminProfile>(admin);
  const [modalOpen, setModalOpen] = useState(false);

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  const handleSave = (result: EditProfileResult) => {
    // Merge edited fields back into the profile. Phone isn't in the form,
    // so it's preserved from the existing record.
    setProfile((prev) => ({
      ...prev,
      name: result.profile.name,
      role: result.profile.role,
      email: result.profile.email,
      avatarUrl: result.profile.avatarUrl,
    }));

    // Demo only — no backend yet.
    // When the API is ready, PUT result.profile here, and if
    // result.passwordChange is non-null, send the password update too.
    if (result.passwordChange) {
      console.log("Password change requested");
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full">
      {/* Avatar + Name */}
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center mb-3">
          {profile.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xl font-semibold text-gray-400">
              {initials || <User size={28} />}
            </span>
          )}
        </div>
        <p className="text-base font-semibold text-gray-800">{profile.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">{profile.role}</p>
      </div>

      {/* Contact */}
      <div className="border-t border-gray-100 mt-5 pt-4 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          <Mail size={14} className="text-gray-300 shrink-0" />
          <span className="text-sm text-gray-600">{profile.email}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Phone size={14} className="text-gray-300 shrink-0" />
          <span className="text-sm text-gray-600">{profile.phone}</span>
        </div>
      </div>

      {/* Manage Account */}
      <button
        onClick={() => setModalOpen(true)}
        className="mt-5 w-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium py-2 rounded-lg transition-colors"
      >
        Manage Account
      </button>

      {/* Edit Profile Modal */}
      <EditProfileModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        profile={profile}
        onSave={handleSave}
      />
    </div>
  );
}