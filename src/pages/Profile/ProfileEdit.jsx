import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import { showToast } from '../../utils/toast';

export default function ProfileEdit() {
  const { user, updateProfile } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '9876543210',
    },
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    updateProfile({ name: data.name, phone: data.phone });
    showToast.success('Profile details updated successfully!');
  };

  return (
    <div>
      <h2 className="text-xl font-serif font-bold text-primary mb-2">Profile Details</h2>
      <p className="text-xs text-gray-500 mb-6 font-medium">Manage your contact details and default preferences.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1.5">Full Name</label>
          <input
            type="text"
            {...register('name', { required: true })}
            className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email Address</label>
          <input
            type="email"
            {...register('email')}
            disabled
            className="w-full border border-border outline-none px-4 py-2.5 rounded-lg text-sm bg-light-gray cursor-not-allowed text-gray-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1.5">Phone Number</label>
          <input
            type="text"
            {...register('phone')}
            className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary text-xs font-semibold py-2.5 px-6 disabled:opacity-50 cursor-pointer"
        >
          {isSubmitting ? 'Saving Changes...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
