import toast from 'react-hot-toast';

// Success toast
export const showSuccess = (message) => {
    toast.success(message, {
        duration: 3000,
        position: 'top-right',
        style: {
            background: '#10b981',
            color: '#fff',
            fontWeight: 'bold',
            borderRadius: '16px',
            padding: '16px 24px',
        },
    });
};

// Error toast
export const showError = (message) => {
    toast.error(message, {
        duration: 4000,
        position: 'top-right',
        style: {
            background: '#ef4444',
            color: '#fff',
            fontWeight: 'bold',
            borderRadius: '16px',
            padding: '16px 24px',
        },
    });
};

// Info toast
export const showInfo = (message) => {
    toast(message, {
        duration: 3000,
        position: 'top-right',
        icon: 'ℹ️',
        style: {
            background: '#6366f1',
            color: '#fff',
            fontWeight: 'bold',
            borderRadius: '16px',
            padding: '16px 24px',
        },
    });
};

// Loading toast
export const showLoading = (message) => {
    return toast.loading(message, {
        position: 'top-right',
        style: {
            background: '#f59e0b',
            color: '#fff',
            fontWeight: 'bold',
            borderRadius: '16px',
            padding: '16px 24px',
        },
    });
};

// Dismiss toast
export const dismissToast = (toastId) => {
    toast.dismiss(toastId);
};

// Promise toast for async operations
export const showPromise = (promise, messages) => {
    return toast.promise(
        promise,
        {
            loading: messages.loading || 'Loading...',
            success: messages.success || 'Success!',
            error: messages.error || 'Error occurred',
        },
        {
            position: 'top-right',
            style: {
                fontWeight: 'bold',
                borderRadius: '16px',
                padding: '16px 24px',
            },
        }
    );
};

export default toast;
