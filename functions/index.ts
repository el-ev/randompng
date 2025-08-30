export async function onRequest(): Promise<Response> {
    return new Response('I\'m a teapot', {
        status: 418,
    });
}
