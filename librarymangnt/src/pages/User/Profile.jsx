import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  User,
  Lock,
  LogOut,
  Save,
  Loader2,
  Eye,
  EyeOff,
  Mail,
  Shield,
} from "lucide-react";
import api from "../../services/api.js";
import LogoutPopUp from "../../components/ui/LogoutPopUp.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { setUser, logoutUser } from "../../redux/slices/authSlice.js";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const [fullname, setFullname] = useState(user?.fullname || "");
  const [username] = useState(user?.username || "");
  const [email] = useState(user?.email || "");
  const [gender] = useState(user?.gender || "");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [preview, setPreview] = useState(user?.profilephoto || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [showLogoutPopUp, setShowLogoutPopUp] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      const formData = new FormData();
      formData.append("fullname", fullname);
      formData.append("username", username);
      formData.append("email", email);
      formData.append("gender", gender);
      if (profilePhoto) formData.append("profilePhoto", profilePhoto);

      const res = await api.put("/update", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      dispatch(setUser(res.data.data));
      setProfilePhoto(null);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Profile update failed");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      toast.warning("New password should be at least 6 characters.");
      return;
    }
    try {
      setSavingPassword(true);
      const res = await api.put("/change-password", {
        oldPassword,
        newPassword,
      });
      toast.success(res.data.message || "Password updated successfully!");
      setOldPassword("");
      setNewPassword("");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to change password");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.log("Error during logout:", error.response?.data?.error || "Unknown error");
    } finally {
      setShowLogoutPopUp(false);
      dispatch(logoutUser());
      toast.success("Signed out successfully");
      navigate("/login");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 animate-fade-up">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
          Account Settings
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
          Your Profile
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile Summary Card */}
        <aside className="lg:col-span-4 bg-white border border-[#E7E2D9] rounded-3xl p-7 text-center shadow-2xs">
          <div className="relative inline-block mb-4">
            <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-[#F3F0EA] bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center text-4xl font-bold text-white shadow-md">
              {preview ? (
                <img
                  src={preview}
                  alt={fullname || "Avatar"}
                  className="w-full h-full object-cover"
                />
              ) : (
                (fullname || username || "U").charAt(0).toUpperCase()
              )}
            </div>
            <label
              htmlFor="profileUpload"
              title="Change photo"
              className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#14181F] hover:bg-indigo-700 text-white flex items-center justify-center shadow-lg cursor-pointer transition-colors ring-2 ring-white"
            >
              <Camera size={16} />
            </label>
            <input
              id="profileUpload"
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          <h2 className="font-display text-2xl font-semibold text-[#14181F]">
            {fullname || username}
          </h2>
          <p className="text-sm text-[#6B7280] mt-0.5 inline-flex items-center gap-1.5">
            <Mail size={13} />
            {email}
          </p>

          <div className="flex items-center justify-center gap-2 mt-4">
            <StatusBadge variant="indigo">
              <Shield size={12} />
              <span className="capitalize">{user?.role || "Reader"}</span>
            </StatusBadge>
            {gender && (
              <StatusBadge variant="neutral">
                <span className="capitalize">{gender}</span>
              </StatusBadge>
            )}
          </div>

          {profilePhoto && (
            <p className="text-xs text-amber-700 bg-amber-50 rounded-xl px-3 py-2 mt-4">
              New photo selected — click “Save Changes” to apply.
            </p>
          )}

          <button
            type="button"
            onClick={() => setShowLogoutPopUp(true)}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </aside>

        {/* Forms Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Personal Info */}
          <form
            onSubmit={handleUpdateProfile}
            className="bg-white border border-[#E7E2D9] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-5"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#F0ECE4]">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                <User size={18} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#14181F]">
                  Personal Information
                </h3>
                <p className="text-xs text-[#858E9E]">
                  Update your display name and profile avatar
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  readOnly
                  className="w-full h-11 px-4 rounded-xl bg-[#F3F0EA] border border-[#E7E2D9] text-sm text-[#858E9E] cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                readOnly
                className="w-full h-11 px-4 rounded-xl bg-[#F3F0EA] border border-[#E7E2D9] text-sm text-[#858E9E] cursor-not-allowed"
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors disabled:opacity-60 cursor-pointer"
              >
                {savingProfile ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Save size={16} />
                )}
                Save Changes
              </button>
            </div>
          </form>

          {/* Password Card */}
          <form
            onSubmit={handleChangePassword}
            className="bg-white border border-[#E7E2D9] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-5"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-[#F0ECE4]">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Lock size={18} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#14181F]">
                  Security & Password
                </h3>
                <p className="text-xs text-[#858E9E]">
                  Choose a strong password you don’t use elsewhere
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showOld ? "text" : "password"}
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full h-11 pl-4 pr-10 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowOld((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#858E9E] hover:text-[#14181F] cursor-pointer"
                  >
                    {showOld ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full h-11 pl-4 pr-10 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#858E9E] hover:text-[#14181F] cursor-pointer"
                  >
                    {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={savingPassword}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors disabled:opacity-60 cursor-pointer"
              >
                {savingPassword && <Loader2 size={16} className="animate-spin" />}
                Update Password
              </button>
            </div>
          </form>
        </div>
      </div>

      {showLogoutPopUp && (
        <LogoutPopUp
          onConfirm={handleLogout}
          onCancel={() => setShowLogoutPopUp(false)}
        />
      )}
    </div>
  );
};

export default Profile;
