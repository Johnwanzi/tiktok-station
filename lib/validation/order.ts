export function validateOrderQuery(params: URLSearchParams): { valid: true; session_id: string } | { valid: false; error: string } {
  const sessionId = params.get('session_id');

  if (!sessionId || typeof sessionId !== 'string') {
    return { valid: false, error: 'session_id query parameter is required' };
  }

  if (sessionId.length < 10) {
    return { valid: false, error: 'Invalid session_id format' };
  }

  return { valid: true, session_id: sessionId };
}
