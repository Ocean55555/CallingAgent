declare module "kokoro-js" {
  export class KokoroTTS {
    static from_pretrained(
      model: string,
      options?: { dtype?: "fp32" | "fp16" | "q8" | "q4" | "q4f16" }
    ): Promise<KokoroTTS>;
    generate(
      text: string,
      options?: { voice?: string }
    ): Promise<{ save(filePath: string): Promise<void> }>;
  }
}
