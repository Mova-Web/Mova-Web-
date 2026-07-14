import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { updateProfile, changePassword } from '../api/users.api';

const Account = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    country: user?.country || '',
  });
  const [pwd, setPwd] = useState({ currentPassword: '', newPassword: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile(profile);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSavingPwd(true);
    try {
      await changePassword(pwd);
      toast.success('Password changed');
      setPwd({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not change password');
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="container-page py-14 max-w-2xl">
      <Helmet><title>My Account — Aldine & Co.</title></Helmet>
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="eyebrow mb-2">Account</p>
          <h1 className="font-display text-4xl">Hello, {user?.firstName}</h1>
        </div>
        <button onClick={logout} className="btn-outline">Sign Out</button>
      </div>

      <Link to="/account/orders" className="block border border-hairline p-6 hover:border-brass transition-colors mb-12">
        <span className="font-display text-lg">View Order History →</span>
      </Link>

      <form onSubmit={handleProfileSubmit} className="space-y-4 mb-14">
        <h2 className="eyebrow mb-2">Profile</h2>
        <div className="grid grid-cols-2 gap-4">
          <input className="input-field" placeholder="First name" value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} />
          <input className="input-field" placeholder="Last name" value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} />
        </div>
        <input className="input-field" placeholder="Phone" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
        <input className="input-field" placeholder="Address" value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
        <div className="grid grid-cols-2 gap-4">
          <input className="input-field" placeholder="City" value={profile.city} onChange={(e) => setProfile({ ...profile, city: e.target.value })} />
          <input className="input-field" placeholder="Country" value={profile.country} onChange={(e) => setProfile({ ...profile, country: e.target.value })} />
        </div>
        <button disabled={savingProfile} className="btn-primary">{savingProfile ? 'Saving…' : 'Save Profile'}</button>
      </form>

      <form onSubmit={handlePasswordSubmit} className="space-y-4">
        <h2 className="eyebrow mb-2">Change Password</h2>
        <input type="password" required className="input-field" placeholder="Current password" value={pwd.currentPassword} onChange={(e) => setPwd({ ...pwd, currentPassword: e.target.value })} />
        <input type="password" required className="input-field" placeholder="New password" value={pwd.newPassword} onChange={(e) => setPwd({ ...pwd, newPassword: e.target.value })} />
        <button disabled={savingPwd} className="btn-outline">{savingPwd ? 'Updating…' : 'Change Password'}</button>
      </form>
    </div>
  );
};

export default Account;
