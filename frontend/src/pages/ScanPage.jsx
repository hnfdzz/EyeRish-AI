import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Loader2, CheckCircle, Eye } from 'lucide-react';
import UploadDropzone from '../components/UploadDropzone';
import ResultCard from '../components/ResultCard';
import SplitWords from '../components/SplitWords';
import { analyzeFundusImage } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

export default function ScanPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState('');
  const scanRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.scan-scroll-item').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, scanRef);

    return () => ctx.revert();
  }, [result]);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setApiError('');
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setResult(null);
    setApiError('');
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setIsAnalyzing(true);
    setApiError('');

    try {
      const data = await analyzeFundusImage(selectedFile);
      setResult(data);
    } catch (err) {
      setApiError(err.message || 'Terjadi kesalahan saat menganalisis gambar.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const currentStep = result ? 3 : isAnalyzing ? 2 : 1;

  return (
    <div ref={scanRef} className="mx-auto max-w-4xl px-6 pt-12">
      <div className="text-center">
        <SplitWords
          as="h1"
          text="Retinal Fundus Screening"
          stagger={0.07}
          className="font-serif-editorial text-4xl sm:text-5xl text-[#0f2924]"
        />
        <SplitWords
          as="p"
          text="Upload a clear fundus photograph to estimate Diabetic Retinopathy severity."
          delay={0.2}
          stagger={0.025}
          className="mt-2 text-sm text-teal-950/70"
        />

        <div className="scan-scroll-item mt-8 inline-flex items-center gap-3 sm:gap-6 rounded-full bg-white/75 border border-white px-5 py-2.5 text-xs shadow-xs">
          <div className={`flex items-center gap-1.5 font-semibold ${currentStep >= 1 ? 'text-[#0f2924]' : 'text-teal-900/40'}`}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-900 text-white text-[10px]">01</span>
            Upload
          </div>
          <span className="text-teal-900/25">—</span>
          <div className={`flex items-center gap-1.5 font-semibold ${currentStep >= 2 ? 'text-[#0f2924]' : 'text-teal-900/40'}`}>
            <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${currentStep >= 2 ? 'bg-teal-900 text-white' : 'bg-teal-900/10 text-teal-900'}`}>02</span>
            Analyse
          </div>
          <span className="text-teal-900/25">—</span>
          <div className={`flex items-center gap-1.5 font-semibold ${currentStep >= 3 ? 'text-[#0f2924]' : 'text-teal-900/40'}`}>
            <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${currentStep >= 3 ? 'bg-teal-900 text-white' : 'bg-teal-900/10 text-teal-900'}`}>03</span>
            Read Result
          </div>
        </div>
      </div>

      <div className="scan-scroll-item mt-8">
        <UploadDropzone
          selectedFile={selectedFile}
          previewUrl={previewUrl}
          onFileSelect={handleFileSelect}
          onClear={handleClear}
          disabled={isAnalyzing}
        />

        {apiError && (
          <div className="mt-4 rounded-2xl bg-rose-50 border border-rose-200 p-4 text-xs sm:text-sm text-rose-700 text-center">
            {apiError}
          </div>
        )}

        {selectedFile && !result && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0f2924] px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-teal-950/15 hover:bg-teal-900 disabled:opacity-60 transition-all cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing Fundus Image...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Analyze Fundus Image
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {result && (
        <div className="scan-scroll-item">
          <ResultCard result={result} onReset={handleClear} />
        </div>
      )}

      {!result && (
        <div className="scan-scroll-item mt-10 rounded-3xl bg-white/60 border border-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0f2924]">
            <Eye className="h-4 w-4 text-teal-700" />
            <SplitWords as="span" text="Tips for a good scan" stagger={0.05} />
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-teal-950/75">
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <SplitWords
                as="span"
                text="Use a centered retinal fundus photograph with clear optic disc and macula visibility."
                stagger={0.015}
              />
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <SplitWords
                as="span"
                text="Avoid heavily blurred, underexposed, or overexposed flash artifacts."
                stagger={0.015}
              />
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <SplitWords
                as="span"
                text="Do not upload external selfie eye photos; the model expects fundus camera imagery."
                stagger={0.015}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}