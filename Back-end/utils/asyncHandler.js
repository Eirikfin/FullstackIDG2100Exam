// wrapper to avoid repeating try-catch block
// by passing in a function and calling next when catching an error
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
  
export default asyncHandler;