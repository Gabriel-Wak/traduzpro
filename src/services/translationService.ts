import { TranslationResponse } from '../types';

const API_URL = 'https://api.mymemory.translated.net/get';

export const translateText = async (
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> => {
  if (!text.trim()) {
    throw new Error('Digite um texto para traduzir');
  }

  try {
    const response = await fetch(
      `${API_URL}?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`
    );

    if (!response.ok) {
      throw new Error('Erro ao conectar com o serviço de tradução');
    }

    const data: TranslationResponse = await response.json();

    if (data.responseData?.translatedText) {
      return data.responseData.translatedText;
    }

    throw new Error('Não foi possível traduzir o texto');
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Erro inesperado ao traduzir');
  }
};

export const speakText = (text: string, lang: string): void => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  }
};

export const stopSpeaking = (): void => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};