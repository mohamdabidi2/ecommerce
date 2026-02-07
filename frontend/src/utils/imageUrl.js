/**
 * Formats image URLs by prepending the backend host for relative paths.
 * @param {string} path - The image path or full URL.
 * @returns {string} - The formatted image URL.
 */
export const getImageUrl = (path) => {
    if (!path) return 'https://images.unsplash.com/photo-1594434533760-0321015f8231?q=80&w=500'; // Modern placeholder

    // If it's already a full URL, return as is
    if (path.startsWith('http') || path.startsWith('https') || path.startsWith('data:')) {
        return path;
    }

    // Prepend backend host (localhost:5000 in development)
    const baseUrl = 'http://localhost:5000';

    // Ensure the path starts with a slash
    const formattedPath = path.startsWith('/') ? path : `/${path}`;

    return `${baseUrl}${formattedPath}`;
};
