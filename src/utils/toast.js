import { toast } from 'react-toastify';

export function showToast(message, type = 'info', opts = {}) {
  const options = { position: 'top-right', autoClose: 4000, ...opts };
  if (type === 'success') return toast.success(message, options);
  if (type === 'error') return toast.error(message, options);
  if (type === 'warning') return toast.warn(message, options);
  return toast.info(message, options);
}

export default showToast;
