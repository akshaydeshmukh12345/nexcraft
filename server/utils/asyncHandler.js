// Wrap async Express handlers so rejected promises reach Express error middleware.
export default function asyncHandler(handler) {
  return function wrappedHandler(req, res, next) {
    return Promise.resolve(handler(req, res, next)).catch(next);
  };
}
