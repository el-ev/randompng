declare module "*.wasm" {
  const wasmModule: WebAssembly.Module;
  export default wasmModule;
}

interface EventContext {
  request: Request;
  params: Record<string, string>;
  env: any;
  waitUntil: (promise: Promise<any>) => void;
}
