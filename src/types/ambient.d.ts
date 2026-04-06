declare module "geopattern" {
  interface PatternOptions {
    baseColor?: string
  }

  export function generate(string: string, options?: PatternOptions): {
    toDataUrl: () => string
  }
}
