interface ImportMetaEnv {
  /** 'production' ativa as travas de produção (guard). Qualquer outro valor = ambiente de desenvolvimento/preview. */
  readonly PUBLIC_ENV?: 'production' | 'preview' | 'development';
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
