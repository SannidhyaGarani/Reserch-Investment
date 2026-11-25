import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Phone, MapPin, Calendar, 
  CreditCard, FileText, Upload, CheckCircle2, 
  Loader2, ArrowRight, ShieldCheck, Lock, AlertCircle 
} from 'lucide-react';
import PageHero from '../Components/PageHero';
import { db } from '../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const KYC = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    mobile: '',
    email: '',
    address: '',
    dob: '',
    panNumber: '',
  });
  
  const [files, setFiles] = useState({
    panUpload: null,
    aadharFront: null,
    aadharBack: null,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [activeField, setActiveField] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const uploadToCloudinary = async (file) => {
    if (!file) return null;
    const data = new FormData();
    data.append('file', file);
    data.append('upload_preset', 'uglykgfd');
    data.append('cloud_name', 'duzwys877');

    try {
      const resp = await fetch(`https://api.cloudinary.com/v1_1/duzwys877/image/upload`, {
        method: 'POST',
        body: data,
      });
      const res = await resp.json();
      return res.secure_url;
    } catch (err) {
      console.error("Cloudinary upload failed:", err);
      throw err;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const [panUrl, aadharFrontUrl, aadharBackUrl] = await Promise.all([
        uploadToCloudinary(files.panUpload),
        uploadToCloudinary(files.aadharFront),
        uploadToCloudinary(files.aadharBack)
      ]);

      await addDoc(collection(db, "kyc"), {
        ...formData,
        panUrl,
        aadharFrontUrl,
        aadharBackUrl,
        status: 'pending',
        timestamp: serverTimestamp()
      });

      setSuccess(true);
      setFormData({
        fullName: '',
        fatherName: '',
        mobile: '',
        email: '',
        address: '',
        dob: '',
        panNumber: '',
      });
      setFiles({
        panUpload: null,
        aadharFront: null,
        aadharBack: null,
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error("KYC submission error:", error);
      setErrorMessage("KYC Submission failed. Please check your internet connection or documents and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = (name) => `
    w-full px-5 py-3.5 rounded-xl bg-white/[0.03] border text-white text-sm outline-none transition-all duration-300 font-medium placeholder:text-slate-600
    ${activeField === name 
      ? 'border-cyan-400 bg-white/[0.06] shadow-[0_0_15px_rgba(6,182,212,0.25)]' 
      : 'border-white/[0.08] hover:border-white/20'}
  `;

  return (
    <main id="main-content" className="bg-[#050814] min-h-screen text-slate-100 pb-24">
      <PageHero 
        title="Client KYC & Agreement Portal" 
        subtitle="Mandatory Statutory Onboarding under SEBI Guidelines"
        backgroundImage="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0b1224]/90 rounded-[2.5rem] border border-white/10 p-8 sm:p-12 backdrop-blur-2xl shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-white/[0.08] pb-6">
            <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-cyan-400">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">Identity Verification Details</h2>
              <p className="text-slate-400 font-mono text-xs uppercase tracking-wider mt-0.5">SEBI Mandated Due Diligence Form</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-fullName" className="text-[11px] font-mono uppercase text-slate-300 font-bold block">
                  Full Name (As Per PAN Card) *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    id="kyc-fullName"
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    onFocus={() => setActiveField('fullName')}
                    onBlur={() => setActiveField(null)}
                    required
                    placeholder="e.g. Vikram Sharma"
                    className={`${inputClasses('fullName')} pl-11`}
                  />
                </div>
              </div>

              {/* Father Name */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-fatherName" className="text-[11px] font-mono uppercase text-slate-300 font-bold block">
                  Father's Name *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    id="kyc-fatherName"
                    type="text" 
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleInputChange}
                    onFocus={() => setActiveField('fatherName')}
                    onBlur={() => setActiveField(null)}
                    required
                    placeholder="e.g. Rajesh Sharma"
                    className={`${inputClasses('fatherName')} pl-11`}
                  />
                </div>
              </div>

              {/* Mobile */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-mobile" className="text-[11px] font-mono uppercase text-slate-300 font-bold block">
                  Mobile Number (For Advisory SMS) *
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    id="kyc-mobile"
                    type="tel" 
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    onFocus={() => setActiveField('mobile')}
                    onBlur={() => setActiveField(null)}
                    required
                    placeholder="+91 98765 43210"
                    className={`${inputClasses('mobile')} pl-11`}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-email" className="text-[11px] font-mono uppercase text-slate-300 font-bold block">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    id="kyc-email"
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => setActiveField('email')}
                    onBlur={() => setActiveField(null)}
                    required
                    placeholder="name@email.com"
                    className={`${inputClasses('email')} pl-11`}
                  />
                </div>
              </div>

              {/* DOB */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-dob" className="text-[11px] font-mono uppercase text-slate-300 font-bold block">
                  Date of Birth *
                </label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    id="kyc-dob"
                    type="date" 
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    onFocus={() => setActiveField('dob')}
                    onBlur={() => setActiveField(null)}
                    required
                    className={`${inputClasses('dob')} pl-11`}
                  />
                </div>
              </div>

              {/* PAN Number */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-panNumber" className="text-[11px] font-mono uppercase text-slate-300 font-bold block">
                  PAN Card Number *
                </label>
                <div className="relative">
                  <CreditCard size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    id="kyc-panNumber"
                    type="text" 
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleInputChange}
                    onFocus={() => setActiveField('panNumber')}
                    onBlur={() => setActiveField(null)}
                    required
                    placeholder="ABCDE1234F"
                    className={`${inputClasses('panNumber')} pl-11 uppercase font-mono`}
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <label htmlFor="kyc-address" className="text-[11px] font-mono uppercase text-slate-300 font-bold block">
                Residential Address (As Per Aadhaar) *
              </label>
              <div className="relative">
                <MapPin size={16} className="absolute left-4 top-4 text-slate-500" />
                <textarea 
                  id="kyc-address"
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleInputChange}
                  onFocus={() => setActiveField('address')}
                  onBlur={() => setActiveField(null)}
                  required
                  placeholder="Enter your complete residential address with PIN code..."
                  className={`${inputClasses('address')} pl-11 resize-none`}
                ></textarea>
              </div>
            </div>

            {/* Document Uploads */}
            <div className="pt-6 border-t border-white/[0.08] space-y-4">
              <div className="flex items-center gap-3">
                <Upload size={20} className="text-cyan-400" />
                <h3 className="text-lg font-bold text-white">Document Verification Uploads</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* PAN Upload */}
                <div className="space-y-2">
                  <label htmlFor="pan-upload" className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                    PAN Card Image *
                  </label>
                  <label 
                    htmlFor="pan-upload"
                    className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-cyan-400 hover:bg-white/[0.03] transition-all"
                  >
                    <input 
                      type="file" 
                      name="panUpload"
                      onChange={handleFileChange}
                      accept="image/*"
                      required
                      className="hidden" 
                      id="pan-upload"
                    />
                    {files.panUpload ? (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <CheckCircle2 size={24} className="text-emerald-400" />
                        <span className="text-[10px] font-mono text-slate-300 truncate max-w-[140px]">{files.panUpload.name}</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <Upload size={22} className="text-slate-500" />
                        <span className="text-[10px] font-mono text-slate-400 uppercase">Upload PAN</span>
                      </div>
                    )}
                  </label>
                </div>

                {/* Aadhaar Front */}
                <div className="space-y-2">
                  <label htmlFor="aadhar-front" className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                    Aadhaar Front *
                  </label>
                  <label 
                    htmlFor="aadhar-front"
                    className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-cyan-400 hover:bg-white/[0.03] transition-all"
                  >
                    <input 
                      type="file" 
                      name="aadharFront"
                      onChange={handleFileChange}
                      accept="image/*"
                      required
                      className="hidden" 
                      id="aadhar-front"
                    />
                    {files.aadharFront ? (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <CheckCircle2 size={24} className="text-emerald-400" />
                        <span className="text-[10px] font-mono text-slate-300 truncate max-w-[140px]">{files.aadharFront.name}</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <Upload size={22} className="text-slate-500" />
                        <span className="text-[10px] font-mono text-slate-400 uppercase">Aadhaar Front</span>
                      </div>
                    )}
                  </label>
                </div>

                {/* Aadhaar Back */}
                <div className="space-y-2">
                  <label htmlFor="aadhar-back" className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                    Aadhaar Back *
                  </label>
                  <label 
                    htmlFor="aadhar-back"
                    className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-cyan-400 hover:bg-white/[0.03] transition-all"
                  >
                    <input 
                      type="file" 
                      name="aadharBack"
                      onChange={handleFileChange}
                      accept="image/*"
                      required
                      className="hidden" 
                      id="aadhar-back"
                    />
                    {files.aadharBack ? (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <CheckCircle2 size={24} className="text-emerald-400" />
                        <span className="text-[10px] font-mono text-slate-300 truncate max-w-[140px]">{files.aadharBack.name}</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-center">
                        <Upload size={22} className="text-slate-500" />
                        <span className="text-[10px] font-mono text-slate-400 uppercase">Aadhaar Back</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-6">
              {errorMessage && (
                <div role="alert" className="mb-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-600/30 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    <span>UPLOADING & GENERATING STATUTORY AGREEMENT...</span>
                  </>
                ) : (
                  <>
                    <FileText size={16} />
                    <span>SUBMIT KYC & GENERATE AGREEMENT</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <AnimatePresence>
                {success && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono rounded-xl flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} />
                    <span>KYC documents submitted successfully! Your advisory desk activation is underway.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>

          <p className="text-center mt-8 text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center justify-center gap-2">
            <Lock size={12} className="text-emerald-400" />
            <span>256-Bit SSL Encrypted Statutory Transmission</span>
          </p>
        </motion.div>
      </div>
    </main>
  );
};

export default KYC;
