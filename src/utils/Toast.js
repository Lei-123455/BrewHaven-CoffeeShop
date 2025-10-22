import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Call this in forms: showToast('Success!', 'success');
export const showToast = (message, type = 'success') => {
  toast[type](message, { position: 'top-right', autoClose: 4000 });
};