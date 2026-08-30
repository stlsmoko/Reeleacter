declare module "*.css" {
  const content: any;
  export default content;
}

declare module "ffmpeg-expo" {
  export class FFmpegError extends Error {
    output: string;
  }

  export interface FFmpegProgress {
    time: number;
    [key: string]: any;
  }

  export interface FFmpegLog {
    message: string;
    level?: string;
    [key: string]: any;
  }

  export interface FFmpegExecuteOptions {
    onProgress?: (progress: FFmpegProgress) => void;
    onLog?: (log: FFmpegLog) => void;
    logLevel?: string;
  }

  export function execute(args: string[], options?: FFmpegExecuteOptions): Promise<any>;

  export class FFmpegSession {
    static execute(args: string[], options?: FFmpegExecuteOptions): Promise<any>;
  }

  const ffmpeg: {
    execute: typeof execute;
    FFmpegError: typeof FFmpegError;
    FFmpegSession: typeof FFmpegSession;
  };

  export default ffmpeg;
}

declare module "reel-importer" {
  export interface DownloadedVideo {
    uri: string;
    fileName?: string;
    durationMs?: number;
    width?: number;
    height?: number;
  }

  export interface ReelImporterModule {
    downloadPublicVideo(url: string): Promise<DownloadedVideo>;
  }

  const ReelImporter: ReelImporterModule;
  export default ReelImporter;
}

declare module "ruhend-scraper" {
  const content: any;
  export default content;
}

declare module "instagram-url-direct" {
  const content: any;
  export default content;
}

declare module "@tobyg74/tiktok-api-dl" {
  const content: any;
  export default content;
}

declare module "btch-downloader" {
  const content: any;
  export default content;
}

