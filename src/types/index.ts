export interface Language {
  code: string;
  name: string;
  flag: string;
}

export interface TranslationResponse {
  responseData: {
    translatedText: string;
    match: number;
  };
  responseStatus: number;
  responderId: string;
  exception_code: number | null;
  matches: Array<{
    id: string;
    segment: string;
    translation: string;
    quality: string;
  }>;
}