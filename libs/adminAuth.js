export function verifyAdminRequest(request) {
  const session = request.cookies.get('admin_session')?.value;
  return session === '1';
}


