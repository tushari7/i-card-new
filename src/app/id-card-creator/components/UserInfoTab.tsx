'use client';
import React, { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { Upload, User, Building2, Phone, QrCode, Barcode, AlertCircle } from 'lucide-react';
import { useIDCard } from '@/context/IDCardContext';
import toast from 'react-hot-toast';

export interface UserFormData {
  fullName: string;
  employeeId: string;
  designation: string;
  department: string;
  organization: string;
  phone: string;
  email: string;
  bloodGroup: string;
  address: string;
  dateOfBirth: string;
  joiningDate: string;
  validTill: string;
  emergencyContact: string;
  qrValue: string;
  barcodeValue: string;
  photoUrl: string;
  logoUrl: string;
}

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function UserInfoTab() {
  const { currentUser, setCurrentUser } = useIDCard();
  const photoRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);

  const {
    register, handleSubmit, setValue, watch, formState: { errors, isDirty },
  } = useForm<UserFormData>({
    defaultValues: currentUser || {
      fullName: 'Priya Sharma',
      employeeId: 'EMP-2024-0142',
      designation: 'Senior Software Engineer',
      department: 'Engineering',
      organization: 'Nexus Technologies Pvt. Ltd.',
      phone: '+91 98765 43210',
      email: 'priya.sharma@nexustech.in',
      bloodGroup: 'B+',
      address: '42, Koramangala 5th Block, Bengaluru - 560095',
      dateOfBirth: '1994-03-15',
      joiningDate: '2022-07-01',
      validTill: '2026-12-31',
      emergencyContact: '+91 99887 76655',
      qrValue: 'EMP-2024-0142',
      barcodeValue: '20240142',
      photoUrl: '',
      logoUrl: '',
    },
  });

  const photoUrl = watch('photoUrl');
  const logoUrl = watch('logoUrl');
  const joiningDate = watch('joiningDate');
  const validTill = watch('validTill');

  const validateFileSize = (file: File): boolean => {
    if (file.size > MAX_FILE_SIZE) {
      toast.error('File size must be less than 5MB');
      return false;
    }
    return true;
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!validateFileSize(file)) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const result = ev.target?.result as string;
        if (result) {
          setValue('photoUrl', result, { shouldDirty: true });
          toast.success('Photo uploaded successfully');
        }
      } catch (error) {
        console.error('Error reading photo file:', error);
        toast.error('Failed to upload photo');
      }
    };
    reader.onerror = () => {
      console.error('FileReader error');
      toast.error('Error reading file');
    };
    reader.readAsDataURL(file);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!validateFileSize(file)) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const result = ev.target?.result as string;
        if (result) {
          setValue('logoUrl', result, { shouldDirty: true });
          toast.success('Logo uploaded successfully');
        }
      } catch (error) {
        console.error('Error reading logo file:', error);
        toast.error('Failed to upload logo');
      }
    };
    reader.onerror = () => {
      console.error('FileReader error');
      toast.error('Error reading file');
    };
    reader.readAsDataURL(file);
  };

  const validateDateRange = (): boolean => {
    if (joiningDate && validTill && joiningDate > validTill) {
      toast.error('Joining date must be before Valid Till date');
      return false;
    }
    return true;
  };

  const onSubmit = (data: UserFormData) => {
    if (!validateDateRange()) {
      return;
    }
    setCurrentUser(data);
    toast.success('User info saved to preview!');
  };

  const handleAddToUsersList = () => {
    if (!validateDateRange()) {
      return;
    }
    const tab = document.querySelector('[data-tab="users"]') as HTMLElement;
    if (tab) {
      tab.click();
      toast.success('User added to list!');
    } else {
      toast.error('Unable to switch to users tab');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground mb-1">User Information</h2>
        <p className="text-sm text-muted-foreground">Fill in the details to populate your ID card. Changes reflect in the live preview.</p>
      </div>

      {isDirty && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm">
          <AlertCircle size={16} />
          Unsaved changes — click Save to update the preview.
        </div>
      )}

      {/* Photo & Logo Upload */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Upload size={15} className="text-primary" />
          Photos & Branding
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {/* Profile Photo */}
          <div>
            <label className="label-text">Profile Photo</label>
            <div
              className="relative w-full aspect-square max-w-[120px] rounded-2xl border-2 border-dashed border-border hover:border-primary cursor-pointer overflow-hidden bg-muted/50 flex items-center justify-center transition-colors"
              onClick={() => photoRef.current?.click()}
            >
              {photoUrl ? (
                <img src={photoUrl} alt="Profile photo preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-3">
                  <User size={24} className="text-muted-foreground mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Click to upload</p>
                </div>
              )}
            </div>
            <input
              ref={photoRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
            <p className="helper-text">JPG, PNG up to 5MB</p>
          </div>

          {/* Company Logo */}
          <div>
            <label className="label-text">Company Logo</label>
            <div
              className="relative w-full aspect-square max-w-[120px] rounded-2xl border-2 border-dashed border-border hover:border-primary cursor-pointer overflow-hidden bg-muted/50 flex items-center justify-center transition-colors"
              onClick={() => logoRef.current?.click()}
            >
              {logoUrl ? (
                <img src={logoUrl} alt="Company logo preview" className="w-full h-full object-contain p-2" />
              ) : (
                <div className="text-center p-3">
                  <Building2 size={24} className="text-muted-foreground mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Click to upload</p>
                </div>
              )}
            </div>
            <input
              ref={logoRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoUpload}
            />
            <p className="helper-text">PNG with transparency preferred</p>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <User size={15} className="text-primary" />
          Personal Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="label-text">Full Name *</label>
            <input
              {...register('fullName', { required: 'Full name is required' })}
              className="input-field"
              placeholder="e.g. Priya Sharma"
            />
            {errors.fullName && <p className="error-text">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="label-text">Date of Birth</label>
            <input type="date" {...register('dateOfBirth')} className="input-field" />
          </div>

          <div>
            <label className="label-text">Blood Group</label>
            <select {...register('bloodGroup')} className="input-field">
              <option value="">Select blood group</option>
              {bloodGroups.map((bg) => (
                <option key={`bg-${bg}`} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="label-text">Address</label>
            <textarea
              {...register('address')}
              rows={2}
              className="input-field resize-none"
              placeholder="Full address"
            />
          </div>
        </div>
      </div>

      {/* Work Info */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Building2 size={15} className="text-primary" />
          Work / Organization Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Employee / Student ID *</label>
            <input
              {...register('employeeId', { required: 'ID is required' })}
              className="input-field font-mono"
              placeholder="EMP-2024-0001"
            />
            {errors.employeeId && <p className="error-text">{errors.employeeId.message}</p>}
          </div>

          <div>
            <label className="label-text">Designation / Class *</label>
            <input
              {...register('designation', { required: 'Designation is required' })}
              className="input-field"
              placeholder="e.g. Software Engineer / Class 10A"
            />
            {errors.designation && <p className="error-text">{errors.designation.message}</p>}
          </div>

          <div>
            <label className="label-text">Department</label>
            <input {...register('department')} className="input-field" placeholder="e.g. Engineering" />
          </div>

          <div>
            <label className="label-text">Company / Organization *</label>
            <input
              {...register('organization', { required: 'Organization is required' })}
              className="input-field"
              placeholder="e.g. Nexus Technologies"
            />
            {errors.organization && <p className="error-text">{errors.organization.message}</p>}
          </div>

          <div>
            <label className="label-text">Joining Date</label>
            <input type="date" {...register('joiningDate')} className="input-field" />
          </div>

          <div>
            <label className="label-text">Valid Till</label>
            <input type="date" {...register('validTill')} className="input-field" />
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Phone size={15} className="text-primary" />
          Contact Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Phone Number</label>
            <input
              {...register('phone', {
                pattern: { value: /^[+\d\s-]{7,15}$/, message: 'Enter a valid phone number' },
              })}
              className="input-field"
              placeholder="+91 98765 43210"
            />
            {errors.phone && <p className="error-text">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="label-text">Email Address</label>
            <input
              type="email"
              {...register('email', {
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              })}
              className="input-field"
              placeholder="name@company.com"
            />
            {errors.email && <p className="error-text">{errors.email.message}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="label-text">Emergency Contact</label>
            <input {...register('emergencyContact')} className="input-field" placeholder="+91 99887 76655" />
            <p className="helper-text">Printed on back side of the card</p>
          </div>
        </div>
      </div>

      {/* QR & Barcode */}
      <div className="card-base p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <QrCode size={15} className="text-primary" />
          QR Code & Barcode
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">QR Code Value</label>
            <input
              {...register('qrValue')}
              className="input-field font-mono"
              placeholder="Employee ID or URL"
            />
            <p className="helper-text">Leave blank to hide QR code</p>
          </div>
          <div>
            <label className="label-text">Barcode Value</label>
            <input
              {...register('barcodeValue')}
              className="input-field font-mono"
              placeholder="Numeric or alphanumeric"
            />
            <p className="helper-text">Leave blank to hide barcode</p>
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pb-6">
        <button type="submit" className="btn-primary flex-1">
          Update Preview
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleAddToUsersList}
        >
          Add to Users List
        </button>
      </div>
    </form>
  );
}
