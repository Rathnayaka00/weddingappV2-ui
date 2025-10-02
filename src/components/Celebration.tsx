import { useState, useRef } from 'react';
import { Image as ImageIcon, MessageSquare, Mail, CheckCircle } from 'lucide-react';
import { leaveMessage } from '../services/messageService';

const Celebration = () => {
  const [activeTab, setActiveTab] = useState<'photos' | 'message'>('photos');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [photoCaption, setPhotoCaption] = useState<string>('');
  const [messageText, setMessageText] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [isMessageSent, setIsMessageSent] = useState<boolean>(false);
  const [isPhotoUploaded, setIsPhotoUploaded] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const isPrimaryDisabled = activeTab === 'message'
    ? (isSending || !name.trim() || !messageText.trim() || (!!email && emailError !== null))
    : (isSending || !name.trim() || !selectedFile || (!!email && emailError !== null));
  

  return (
    <section id="share" className="py-12 md:py-20 bg-gradient-to-b from-amber-50 to-amber-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <div className="w-10 h-10 mx-auto mb-4 rounded-full bg-white shadow flex items-center justify-center text-[#b18339]">
            <span className="inline-block">❤</span>
          </div>
          <h2 className="font-dancing text-4xl md:text-5xl text-[#b18339] mb-2">Hasini &amp; Sachin</h2>
          <p className="text-gray-600">Share your love and memories</p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-amber-100 overflow-hidden">
          {/* Tabs */}
          <div className="grid grid-cols-2">
            <button
              className={`flex items-center justify-center gap-2 py-3 font-medium ${activeTab === 'photos' ? 'bg-gradient-to-r from-[#d1a56b] to-[#b18339] text-white' : 'text-amber-900 bg-amber-50'}`}
              onClick={() => { if (!isSending) setActiveTab('photos'); }}
              disabled={isSending}
            >
              <ImageIcon size={18} /> Upload Photos
            </button>
            <button
              className={`flex items-center justify-center gap-2 py-3 font-medium ${activeTab === 'message' ? 'bg-gradient-to-r from-[#d1a56b] to-[#b18339] text-white' : 'text-amber-900 bg-amber-50'}`}
              onClick={() => { if (!isSending) setActiveTab('message'); }}
              disabled={isSending}
            >
              <MessageSquare size={18} /> Leave a Message
            </button>
          </div>

          <div className="p-6 md:p-8">
            {activeTab === 'message' && isMessageSent && (
              <div className="text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <CheckCircle className="text-emerald-600" size={36} />
                </div>
                <h3 className="text-2xl font-semibold text-amber-900">Thank you!</h3>
                <p className="text-amber-800 mt-1">We received your message.</p>
              </div>
            )}

            {activeTab === 'photos' && isPhotoUploaded && (
              <div className="text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <CheckCircle className="text-emerald-600" size={36} />
                </div>
                <h3 className="text-2xl font-semibold text-amber-900">Thank you!</h3>
                <p className="text-amber-800 mt-1">Your memory has been added.</p>
              </div>
            )}

            {!((activeTab === 'message' && isMessageSent) || (activeTab === 'photos' && isPhotoUploaded)) && (
            <>
            {/* Name / Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
                <input
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Email (optional)</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => {
                      const value = e.target.value;
                      setEmail(value);
                      if (!value) {
                        setEmailError(null);
                      } else {
                        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                        setEmailError(pattern.test(value) ? null : 'Please enter a valid email');
                      }
                    }}
                  />
                </div>
              </div>
            </div>
            {emailError && (
              <p className="-mt-4 mb-4 text-xs text-red-700">{emailError}</p>
            )}

            {/* Content area */}
            {activeTab === 'photos' ? (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Share a Special Moment *</label>
                  <div
                    className="border-2 border-dashed border-amber-300 rounded-xl bg-amber-50/50 p-10 text-center text-amber-600 cursor-pointer select-none"
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    aria-label="Upload a photo"
                  >
                    <ImageIcon size={36} className="mx-auto mb-3" />
                    <p className="font-medium">Click to upload a photo</p>
                    <p className="text-xs text-amber-700/80">or drag and drop</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                  onChange={(e) => {
                      const file = e.target.files && e.target.files[0];
                      setSelectedFile(file || null);
                      setSelectedFileName(file ? file.name : null);
                    }}
                  />
                  {selectedFileName && (
                    <p className="mt-2 text-xs text-gray-600">Selected: {selectedFileName}</p>
                  )}
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Add a Message (optional)</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Write a short note about this photo..."
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message *</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Write your wishes..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                />
              </div>
            )}

            {sendError && (
              <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{sendError}</div>
            )}
            {/* No inline success text per requirement */}

            <button
              className={isPrimaryDisabled
                ? "w-full py-4 rounded-xl font-semibold text-white bg-gray-400 cursor-not-allowed opacity-90"
                : "w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#9f7433] to-[#b18339] hover:from-[#b18339] hover:to-[#8d652d] shadow"}
              onClick={(e) => {
                e.preventDefault();
                if (activeTab === 'photos') {
                  if (isSending) return;
                  // If no file chosen, open picker; else upload
                  if (!selectedFile) {
                    fileInputRef.current?.click();
                    return;
                  }
                  // Validate email if provided
                  if (email && emailError) {
                    return;
                  }
                  setIsSending(true);
                  setSendError(null);
                  import('../services/photoService').then(({ uploadImage }) =>
                    uploadImage({ name: name.trim() || 'Guest', email: email.trim() || undefined, message: photoCaption.trim() || undefined, file: selectedFile })
                  ).then(() => {
                    setSelectedFile(null);
                    setSelectedFileName(null);
                    setPhotoCaption('');
                    setIsPhotoUploaded(true);
                  }).catch((err) => {
                    const msg = err?.response?.data?.detail || err?.message || 'Failed to upload image';
                    setSendError(msg);
                  }).finally(() => setIsSending(false));
                  return;
                }
                // Send message flow
                if (!name.trim() || !messageText.trim() || isSending) {
                  return;
                }
                if (email && emailError) {
                  return;
                }
                setIsSending(true);
                setSendError(null);
                leaveMessage({ name: name.trim(), email: email.trim() || undefined, message: messageText.trim() })
                  .then(() => {
                    setIsMessageSent(true);
                    setName('');
                    setEmail('');
                    setMessageText('');
                  })
                  .catch((err) => {
                    const msg = err?.response?.data?.detail || err?.message || 'Failed to send message';
                    setSendError(msg);
                  })
                  .finally(() => setIsSending(false));
              }}
              disabled={isPrimaryDisabled}
            >
              {activeTab === 'photos' ? (isSending ? 'Adding Your Memory...' : (selectedFile ? 'Upload Memory' : 'Share a Memory')) : (isSending ? 'Sending Blessing...' : 'Leave a Blessing')}
            </button>

            </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Celebration;


