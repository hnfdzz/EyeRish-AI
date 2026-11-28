import { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X, ShieldAlert, Loader2 } from 'lucide-react';
import { validateRetinalFundusImage } from '../utils/validateFundus';

export default function UploadDropzone({ selectedFile, previewUrl, onFileSelect, onClear, disabled }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const validateAndPassFile = async (file) => {
    setErrorMsg('');
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Format file tidak didukung. Harap unggah gambar JPG atau PNG.');
      return;
    }

    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setErrorMsg('Ukuran file melebihi batas maksimal 10 MB.');
      return;
    }

    setIsValidating(true);
    const check = await validateRetinalFundusImage(file);
    setIsValidating(false);

    if (!check.valid) {
      setErrorMsg(check.reason);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    onFileSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled || isValidating) return;
    const file = e.dataTransfer.files?.[0];
    validateAndPassFile(file);
  };

  return (
    <div className="w-full">
      {!previewUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled && !isValidating) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !disabled && !isValidating && fileInputRef.current?.click()}
          className={`group relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-10 sm:p-14 text-center transition-all cursor-pointer ${
            isDragging
              ? 'border-teal-600 bg-teal-50/80 scale-[1.01]'
              : 'border-teal-900/20 bg-white/60 hover:border-teal-600/60 hover:bg-white/90'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg"
            className="hidden"
            onChange={(e) => validateAndPassFile(e.target.files?.[0])}
          />

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-900/5 text-teal-800 group-hover:bg-teal-700 group-hover:text-white transition-colors">
            {isValidating ? (
              <Loader2 className="h-7 w-7 animate-spin text-teal-700" />
            ) : (
              <UploadCloud className="h-7 w-7" />
            )}
          </div>

          <p className="mt-4 font-serif-editorial text-2xl text-[#0f2924]">
            {isValidating ? 'Verifying retinal fundus image...' : 'Drop your retinal fundus photo here'}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-teal-900/60">
            or click to browse files from your device (JPG, PNG • Max 10 MB • Fundus imagery only)
          </p>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl border border-teal-900/15 bg-white/80 p-4 shadow-sm">
          <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#071916] max-h-80">
            <img
              src={previewUrl}
              alt="Fundus Preview"
              className="max-h-80 w-auto object-contain"
            />
            {!disabled && (
              <button
                onClick={onClear}
                title="Remove image"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-rose-600 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between px-1 text-xs text-teal-950/75">
            <div className="flex items-center gap-2 truncate">
              <ImageIcon className="h-4 w-4 text-teal-700 shrink-0" />
              <span className="truncate font-medium">{selectedFile?.name}</span>
            </div>
            <span className="shrink-0 text-teal-900/50">
              {(selectedFile?.size / (1024 * 1024)).toFixed(2)} MB
            </span>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="mt-4 flex items-start gap-3 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3.5 text-xs sm:text-sm text-rose-800 shadow-xs">
          <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-rose-900">Invalid Fundus Image Rejected</p>
            <p className="mt-0.5 leading-relaxed">{errorMsg}</p>
          </div>
        </div>
      )}
    </div>
  );
}