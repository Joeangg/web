import { useEffect, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import { Eye, Code2 } from 'lucide-react';

export function CodeBlock({ code, language = 'markup', allowPreview = false }) {
  const codeRef = useRef(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (codeRef.current && !showPreview) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code, showPreview]);

  if (!code) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-xs text-slate-400">
        <span className="font-mono uppercase tracking-wider">{language === 'markup' ? 'HTML' : language}</span>
        {allowPreview && (
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-emerald-400 hover:bg-slate-700 cursor-pointer"
          >
            {showPreview ? <Code2 className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showPreview ? 'Lihat Kode' : 'Try it Preview'}
          </button>
        )}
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
