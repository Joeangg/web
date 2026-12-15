import { useEffect, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-markup';
import { Check, Copy, Eye, Code2 } from 'lucide-react';

export function CodeBlock({ code, language = 'java', allowPreview = false }) {
  const codeRef = useRef(null);
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (codeRef.current && !showPreview) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language, showPreview]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (!code) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-slate-950/60 backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/60 px-4 py-2 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${language === 'java' ? 'bg-red-500' : 'bg-sky-400'}`}
          />
          {language === 'markup' ? 'HTML' : language}
        </span>

        <div className="flex items-center gap-1.5">
          {allowPreview && (
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="btn-tactile cursor-pointer rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-emerald-400 hover:bg-slate-700"
            >
              <span className="inline-flex items-center gap-1.5">
                {showPreview ? <Code2 className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showPreview ? 'Lihat Kode' : 'Try it Preview'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Salin kode"
            className="btn-tactile cursor-pointer rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <span className="inline-flex items-center gap-1.5">
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? 'Tersalin!' : 'Salin'}
            </span>
          </button>
        </div>
      </div>
      {showPreview ? (
        <iframe
          title="HTML Live Preview"
          srcDoc={code}
          sandbox=""
          className="h-44 w-full bg-white"
        />
      ) : (
        <pre className={`language-${language} p-4 overflow-x-auto`}>
          <code ref={codeRef} className={`language-${language}`}>
            {code}
          </code>
        </pre>
      )}
    </div>
  );
}
