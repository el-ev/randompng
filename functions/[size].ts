import wasmInit, { get_png } from './wasm/random_png.js';
// @ts-ignore
import wasmModule from './wasm/random_png_bg.wasm';

let wasmInitialized = false;

export async function onRequest(context: EventContext): Promise<Response> {
  const { params, request } = context;
  const url = new URL(request.url);
  
  const size = parseInt(params.size as string);
  
  if (!size || isNaN(size) || size < 1 || size > 2048) {
    return new Response('Invalid size parameter. Must be between 1 and 2048.', {
      status: 400,
      headers: { 'Content-Type': 'text/plain' }
    });
  }

  try {
    if (!wasmInitialized) {
      await wasmInit(wasmModule);
      wasmInitialized = true;
    }
    
    const pngData = get_png(size, size);
    
    return new Response(new Uint8Array(pngData), {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Content-Disposition': `inline; filename="random-${size}x${size}.png"`
      }
    });
  } catch (error) {
    console.error('Error generating PNG:', error);
    return new Response('Internal server error', { 
      status: 500,
      headers: { 'Content-Type': 'text/plain' }
    });
  }
}
