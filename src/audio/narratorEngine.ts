type NarratorStatus = 'idle' | 'loading' | 'speaking' | 'error';

type StatusListener = (status: NarratorStatus, errorMsg: string | null) => void;

class NarratorEngine {
  private audioEl: HTMLAudioElement | null = null;
  private clientCache = new Map<string, string>();
  private abortController: AbortController | null = null;
  private status: NarratorStatus = 'idle';
  private errorMsg: string | null = null;
  private listeners = new Set<StatusListener>();
  private muted = false;

  public subscribe(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener(this.status, this.errorMsg);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setStatus(status: NarratorStatus, errorMsg: string | null = null): void {
    this.status = status;
    this.errorMsg = errorMsg;
    this.listeners.forEach((fn) => fn(status, errorMsg));
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stop();
    }
  }

  public stop(): void {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    if (this.status !== 'idle') {
      this.setStatus('idle', null);
    }
  }

  public async speak(text: string, style?: string): Promise<void> {
    if (this.muted) return;
    const clean = text.trim();
    if (!clean) return;

    this.stop();

    const cacheKey = `${style ?? ''}::${clean}`;
    const cachedUrl = this.clientCache.get(cacheKey);
    if (cachedUrl) {
      this.playUrl(cachedUrl);
      return;
    }

    const controller = new AbortController();
    this.abortController = controller;
    this.setStatus('loading', null);

    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean, style }),
        signal: controller.signal,
      });

      const payload = (await resp.json()) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
      };

      if (!resp.ok || !payload.audioBase64) {
        const msg =
          payload.error || 'Gagal memuat suara penyiar. Periksa konfigurasi API key.';
        this.setStatus('error', msg);
        return;
      }

      if (controller.signal.aborted) return;

      const dataUrl = `data:${payload.mimeType || 'audio/wav'};base64,${payload.audioBase64}`;
      if (this.clientCache.size >= 40) {
        const firstKey = this.clientCache.keys().next().value;
        if (firstKey) this.clientCache.delete(firstKey);
      }
      this.clientCache.set(cacheKey, dataUrl);
      this.playUrl(dataUrl);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      this.setStatus(
        'error',
        'Tidak dapat terhubung ke layanan suara penyiar.',
      );
    }
  }

  private playUrl(src: string): void {
    if (this.muted) return;
    const audio = new Audio(src);
    this.audioEl = audio;
    this.setStatus('speaking', null);

    audio.onended = () => {
      if (this.audioEl === audio) {
        this.audioEl = null;
        this.setStatus('idle', null);
      }
    };
    audio.onerror = () => {
      if (this.audioEl === audio) {
        this.audioEl = null;
        this.setStatus('error', 'Gagal memutar audio penyiar.');
      }
    };
    audio.play().catch(() => {
      this.setStatus('error', 'Pemutaran audio diblokir oleh peramban. Klik tombol suara lagi.');
    });
  }
}

export const narratorEngine = new NarratorEngine();
