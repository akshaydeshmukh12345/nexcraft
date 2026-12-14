export function shouldClearAdminSession(httpStatus) {
  return httpStatus === 401;
}
