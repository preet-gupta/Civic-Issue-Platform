import { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { validateImageFile } from '../../utils/validators';

export default function ImageUploader({
  previewUrl,
  onChange,
  onError,
  label = 'Upload issue photo (optional)',
  helperText = 'JPG, PNG or WEBP · max 5 MB',
}) {
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      if (onError) onError(err);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result, file);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-800">{label}</label>

      {previewUrl ? (
        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <img
            src={previewUrl}
            alt="Selected preview"
            className="h-52 w-full object-cover"
          />
          <button
            type="button"
            onClick={() => {
              onChange('', null);
              if (inputRef.current) inputRef.current.value = '';
            }}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs hover:bg-slate-900"
          >
            <X className="h-3.5 w-3.5" />
            Remove
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-9 text-center transition hover:border-brand-400 hover:bg-brand-50/40"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-700 shadow-xs">
            <ImagePlus className="h-5 w-5" />
          </span>
          <span className="mt-3 text-sm font-semibold text-slate-800">
            Click to choose a photo
          </span>
          <span className="mt-1 text-xs text-slate-500">{helperText}</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
