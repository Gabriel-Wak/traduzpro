import { useState } from 'react';
import {
  ArrowLeftRight,
  Copy,
  Volume2,
  VolumeX,
  Loader2,
  X,
  CheckCircle,
} from 'lucide-react';
import { translateText, speakText, stopSpeaking } from '../services/translationService';
import { languages } from '../utils/languages';

const MAX_CHARS = 5000;

export function TranslatorCard() {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('pt');
  const [targetLang, setTargetLang] = useState('en');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState<'source' | 'target' | null>(null);

  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      setError('Digite um texto para traduzir');
      return;
    }

    if (sourceLang === targetLang) {
      setError('Selecione idiomas diferentes');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await translateText(sourceText, sourceLang, targetLang);
      setTranslatedText(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao traduzir');
      setTranslatedText('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleCopy = async (text: string, type: 'source' | 'target') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      setError('Erro ao copiar texto');
    }
  };

  const handleSpeak = (text: string, lang: string) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      speakText(text, lang);
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 3000);
    }
  };

  const handleClear = () => {
    setSourceText('');
    setTranslatedText('');
    setError('');
    stopSpeaking();
    setIsSpeaking(false);
  };

  const charCount = sourceText.length;
  const charPercentage = (charCount / MAX_CHARS) * 100;

  return (
    <section id="translator" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-gray-950 rounded-lg border border-yellow-500/20 shadow-lg p-4 sm:p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-950/40 border border-red-500/40 rounded-md text-red-400 text-sm flex items-center justify-between">
              <span>{error}</span>
              <button
                onClick={() => setError('')}
                className="text-red-400 hover:text-red-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                  className="px-3 py-2 bg-black border border-yellow-500/30 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all text-sm"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>

                <div className="flex gap-2">
                  {sourceText && (
                    <>
                      <button
                        onClick={() => handleSpeak(sourceText, sourceLang)}
                        className="p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-all text-sm"
                        title="Ouvir texto"
                      >
                        {isSpeaking ? (
                          <VolumeX className="w-4 h-4 text-yellow-400" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-gray-400" />
                        )}
                      </button>

                      <button
                        onClick={() => handleCopy(sourceText, 'source')}
                        className="p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-all text-sm"
                        title="Copiar texto"
                      >
                        {copied === 'source' ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="relative">
                <textarea
                  value={sourceText}
                  onChange={(e) => {
                    if (e.target.value.length <= MAX_CHARS) {
                      setSourceText(e.target.value);
                      setError('');
                    }
                  }}
                  placeholder="Digite o texto que deseja traduzir..."
                  className="w-full h-40 p-3 bg-black border border-yellow-500/30 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all resize-none text-sm"
                />
                <div className="absolute bottom-2 right-2 text-xs">
                  <span
                    className={`font-medium ${
                      charPercentage > 90
                        ? 'text-red-400'
                        : charPercentage > 70
                        ? 'text-yellow-400'
                        : 'text-gray-400'
                    }`}
                  >
                    {charCount}/{MAX_CHARS}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="px-3 py-2 bg-black border border-yellow-500/30 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all text-sm"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>

                <div className="flex gap-2">
                  {translatedText && (
                    <>
                      <button
                        onClick={() => handleSpeak(translatedText, targetLang)}
                        className="p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-all text-sm"
                        title="Ouvir tradução"
                      >
                        {isSpeaking ? (
                          <VolumeX className="w-4 h-4 text-yellow-400" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-gray-400" />
                        )}
                      </button>

                      <button
                        onClick={() => handleCopy(translatedText, 'target')}
                        className="p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-all text-sm"
                        title="Copiar tradução"
                      >
                        {copied === 'target' ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="relative">
                <textarea
                  value={translatedText}
                  readOnly
                  placeholder="A tradução aparecerá aqui..."
                  className="w-full h-40 p-3 bg-gray-950 border border-yellow-500/30 rounded-md text-white placeholder-gray-500 focus:outline-none resize-none text-sm"
                />
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900/60 rounded-md">
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 className="w-6 h-6 text-yellow-400 animate-spin" />
                      <span className="text-xs text-gray-300 font-medium">
                        Traduzindo...
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 mt-6">
            <button
              onClick={handleSwapLanguages}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-md font-medium transition-colors duration-300 text-sm"
              title="Inverter idiomas"
            >
              <ArrowLeftRight className="w-4 h-4" />
              Inverter
            </button>

            <button
              onClick={handleTranslate}
              disabled={isLoading || !sourceText.trim()}
              className="flex items-center justify-center gap-2 px-8 py-2.5 bg-yellow-400 text-black rounded-md font-semibold hover:bg-yellow-300 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Traduzindo...
                </>
              ) : (
                'Traduzir'
              )}
            </button>

            {sourceText && (
              <button
                onClick={handleClear}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md font-medium transition-colors duration-300 text-sm"
              >
                <X className="w-4 h-4" />
                Limpar
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
