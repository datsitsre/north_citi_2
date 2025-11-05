// assets/js/config.js
// Configuration and Constants - Updated with Real API Path

const CONFIG = {
    // API Base URLs - Updated to use your server
    API_BASE_URL: 'http://10.30.252.49',
    API_BASE: 'http://10.30.252.49/northcity/api',
    PUBLIC_API: 'http://10.30.252.49/northcity/api/public',
    AUTH_API: 'http://10.30.252.49/northcity/api/auth',
    CONTRIBUTOR_API: 'http://10.30.252.49/northcity/api/contributor',

    // Auth Configuration
    AUTH: {
        TOKEN_KEY: 'northcity_auth_token',
        USER_KEY: 'northcity_user_data',
        REMEMBER_KEY: 'northcity_remember_token',
        TOKEN_EXPIRY: 3600000, // 1 hour in milliseconds
    },

    // Pagination
    PAGINATION: {
        NEWS_PER_PAGE: 12,
        EVENTS_PER_PAGE: 9,
        COMMENTS_PER_PAGE: 20,
    },

    // File Upload
    UPLOAD: {
        MAX_SIZE: 5242880, // 5MB in bytes
        ALLOWED_IMAGES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
        ALLOWED_VIDEOS: ['video/mp4', 'video/webm', 'video/ogg'],
    },

    // App Settings
    APP: {
        NAME: 'NorthCity',
        VERSION: '1.0.0',
        DEFAULT_LOCALE: 'en',
        TIMEZONE: 'UTC',
    },

    // Feature Flags
    FEATURES: {
        OAUTH_ENABLED: true,
        TWO_FACTOR_ENABLED: true,
        COMMENTS_ENABLED: true,
        NOTIFICATIONS_ENABLED: true,
        DARK_MODE_ENABLED: false,
    },

    // Cache Settings
    CACHE: {
        ENABLED: true,
        TTL: 300000, // 5 minutes
        KEYS: {
            FEATURED_NEWS: 'featured_news',
            UPCOMING_EVENTS: 'upcoming_events',
            CATEGORIES: 'categories',
            TRENDING_TAGS: 'trending_tags',
        },
    },

    // Error Messages
    ERRORS: {
        NETWORK: 'Network error. Please check your connection.',
        UNAUTHORIZED: 'Please login to continue.',
        FORBIDDEN: 'You do not have permission to perform this action.',
        NOT_FOUND: 'The requested resource was not found.',
        SERVER_ERROR: 'Server error. Please try again later.',
        VALIDATION: 'Please check your input and try again.',
    },

    // Success Messages
    SUCCESS: {
        LOGIN: 'Login successful!',
        REGISTER: 'Registration successful! Please verify your email.',
        LOGOUT: 'Logged out successfully.',
        PROFILE_UPDATE: 'Profile updated successfully.',
        BOOKMARK_ADD: 'Added to bookmarks.',
        BOOKMARK_REMOVE: 'Removed from bookmarks.',
        LIKE_ADD: 'Liked!',
        LIKE_REMOVE: 'Like removed.',
        COMMENT_ADD: 'Comment posted successfully.',
        COMMENT_UPDATE: 'Comment updated successfully.',
        COMMENT_DELETE: 'Comment deleted successfully.',
        EVENT_REGISTER: 'Successfully registered for event!',
        EVENT_UNREGISTER: 'Registration cancelled.',
    },
};

// API Endpoints Builder - Mapped to your actual PHP routes
const API_ENDPOINTS = {
    // Auth Endpoints - from auth.php
    AUTH: {
        LOGIN: `${CONFIG.AUTH_API}/login`,
        REGISTER: `${CONFIG.AUTH_API}/register`,
        LOGOUT: `${CONFIG.AUTH_API}/logout`,
        REFRESH: `${CONFIG.AUTH_API}/refresh`,
        VERIFY_EMAIL: `${CONFIG.AUTH_API}/verify-email`,
        RESEND_VERIFICATION: `${CONFIG.AUTH_API}/resend-verification`,
        FORGOT_PASSWORD: `${CONFIG.AUTH_API}/forgot-password`,
        RESET_PASSWORD: `${CONFIG.AUTH_API}/reset-password`,
        CHANGE_PASSWORD: `${CONFIG.AUTH_API}/change-password`,
        CREATE_REMEMBER_TOKEN: `${CONFIG.AUTH_API}/remember-token`,
        REMEMBER_LOGIN: `${CONFIG.AUTH_API}/remember-login`,
        DELETE_REMEMBER_TOKEN: `${CONFIG.AUTH_API}/remember-token`,
        GOOGLE_REDIRECT: `${CONFIG.AUTH_API}/google`,
        GOOGLE_CALLBACK: `${CONFIG.AUTH_API}/google/callback`,
        ENABLE_2FA: `${CONFIG.AUTH_API}/2fa/enable`,
        DISABLE_2FA: `${CONFIG.AUTH_API}/2fa/disable`,
        VERIFY_2FA: `${CONFIG.AUTH_API}/2fa/verify`,
    },

    // Public News Endpoints
    PUBLIC_NEWS: {
        LIST: `${CONFIG.PUBLIC_API}/news`,
        FEATURED: `${CONFIG.PUBLIC_API}/news/featured`,
        BREAKING: `${CONFIG.PUBLIC_API}/news/breaking`,
        TRENDING: `${CONFIG.PUBLIC_API}/news/trending`,
        BY_CATEGORY: (slug) => `${CONFIG.PUBLIC_API}/news/category/${slug}`,
        BY_TAG: (slug) => `${CONFIG.PUBLIC_API}/news/tag/${slug}`,
        BY_TAG_ID: (id) => `${CONFIG.PUBLIC_API}/news/tag/${id}`,
        DETAIL: (id) => `${CONFIG.PUBLIC_API}/news/${id}`,
        INCREASE_VIEW: (id) => `${CONFIG.PUBLIC_API}/news/${id}/increase-view`,
    },

    // Authenticated News Endpoints
    NEWS: {
        LIST: `${CONFIG.API_BASE}/news`,
        FEATURED: `${CONFIG.API_BASE}/news/featured`,
        BREAKING: `${CONFIG.API_BASE}/news/breaking`,
        TRENDING: `${CONFIG.API_BASE}/news/trending`,
        BY_CATEGORY: (slug) => `${CONFIG.API_BASE}/news/category/${slug}`,
        BY_TAG: (slug) => `${CONFIG.API_BASE}/news/tag/${slug}`,
        BY_TAG_ID: (id) => `${CONFIG.API_BASE}/news/tag/${id}`,
        DETAIL: (id) => `${CONFIG.API_BASE}/news/${id}`,
        INCREASE_VIEW: (id) => `${CONFIG.API_BASE}/news/${id}/increase-view`,
        LIKE: (id) => `${CONFIG.API_BASE}/news/${id}/like`,
        BOOKMARK: (id) => `${CONFIG.API_BASE}/news/${id}/bookmark`,
        LIKE_STATUS: (id) => `${CONFIG.API_BASE}/news/${id}/like-status`,
        BOOKMARK_STATUS: (id) => `${CONFIG.API_BASE}/news/${id}/bookmark-status`,
    },

    // Public Events Endpoints
    PUBLIC_EVENTS: {
        LIST: `${CONFIG.PUBLIC_API}/events`,
        FEATURED: `${CONFIG.PUBLIC_API}/events/featured`,
        UPCOMING: `${CONFIG.PUBLIC_API}/events/upcoming`,
        CALENDAR: `${CONFIG.PUBLIC_API}/events/calendar`,
        BY_CATEGORY: (slug) => `${CONFIG.PUBLIC_API}/events/category/${slug}`,
        DETAIL: (id) => `${CONFIG.PUBLIC_API}/events/${id}`,
        INCREASE_VIEW: (id) => `${CONFIG.PUBLIC_API}/events/${id}/increase-view`,
    },

    // Authenticated Events Endpoints
    EVENTS: {
        LIST: `${CONFIG.API_BASE}/events`,
        FEATURED: `${CONFIG.API_BASE}/events/featured`,
        UPCOMING: `${CONFIG.API_BASE}/events/upcoming`,
        STATISTICS: `${CONFIG.API_BASE}/events/statistics`,
        CALENDAR: `${CONFIG.API_BASE}/events/calendar`,
        BY_CATEGORY: (slug) => `${CONFIG.API_BASE}/events/category/${slug}`,
        DETAIL: (id) => `${CONFIG.API_BASE}/events/${id}`,
        INCREASE_VIEW: (id) => `${CONFIG.API_BASE}/events/${id}/increase-view`,
        LIKE: (id) => `${CONFIG.API_BASE}/events/${id}/like`,
        BOOKMARK: (id) => `${CONFIG.API_BASE}/events/${id}/bookmark`,
        ATTEND: (id) => `${CONFIG.API_BASE}/events/${id}/attend`,
        LIKE_STATUS: (id) => `${CONFIG.API_BASE}/events/${id}/like-status`,
        BOOKMARK_STATUS: (id) => `${CONFIG.API_BASE}/events/${id}/bookmark-status`,
        ATTENDANCE_STATUS: (id) => `${CONFIG.API_BASE}/events/${id}/attendance-status`,
        ATTENDEES: (id) => `${CONFIG.API_BASE}/events/${id}/attendees`,
    },

    // Comments Endpoints
    COMMENTS: {
        BY_NEWS: (id) => `${CONFIG.PUBLIC_API}/news/${id}/comments`,
        BY_EVENT: (id) => `${CONFIG.PUBLIC_API}/events/${id}/comments`,
        CREATE_NEWS: (id) => `${CONFIG.API_BASE}/news/${id}/comments`,
        CREATE_EVENT: (id) => `${CONFIG.API_BASE}/events/${id}/comments`,
        UPDATE: (id) => `${CONFIG.API_BASE}/comments/${id}`,
        DELETE: (id) => `${CONFIG.API_BASE}/comments/${id}`,
        VOTE: (id) => `${CONFIG.API_BASE}/comments/${id}/vote`,
        REMOVE_VOTE: (id) => `${CONFIG.API_BASE}/comments/${id}/vote`,
        FLAG: (id) => `${CONFIG.API_BASE}/comments/${id}/flag`,
        REPLIES: (id) => `${CONFIG.API_BASE}/comments/${id}/replies`,
        USER_COMMENTS: `${CONFIG.API_BASE}/comments/me`,
        TRENDING: `${CONFIG.API_BASE}/comments/trending`,
        NEWS_STATS: (id) => `${CONFIG.API_BASE}/news/${id}/comments/stats`,
        EVENT_STATS: (id) => `${CONFIG.API_BASE}/events/${id}/comments/stats`,
    },

    // Categories Endpoints
    CATEGORIES: {
        LIST: `${CONFIG.PUBLIC_API}/categories`,
        DETAIL: (id) => `${CONFIG.PUBLIC_API}/categories/${id}`,
        POPULAR: `${CONFIG.PUBLIC_API}/categories/popular`,
    },

    // Tags Endpoints
    TAGS: {
        LIST: `${CONFIG.PUBLIC_API}/tags`,
        DETAIL: (slug) => `${CONFIG.PUBLIC_API}/tags/${slug}`,
    },

    // User Endpoints
    USER: {
        PROFILE: `${CONFIG.API_BASE}/users/me`,
        UPDATE_PROFILE: `${CONFIG.API_BASE}/users/me`,
        UPLOAD_AVATAR: `${CONFIG.API_BASE}/users/me/avatar`,
        ACTIVITY: `${CONFIG.API_BASE}/users/me/activity`,
        BOOKMARKS: `${CONFIG.API_BASE}/users/me/bookmarks`,
        BOOKMARK_STATS: `${CONFIG.API_BASE}/users/me/bookmarks/stats`,
        BOOKMARKS_BY_CATEGORY: `${CONFIG.API_BASE}/users/me/bookmarks/categories`,
        ORGANIZE_BOOKMARKS: `${CONFIG.API_BASE}/bookmarks/organize`,
        UPDATE_BOOKMARK_CATEGORY: (id) => `${CONFIG.API_BASE}/bookmarks/${id}/category`,
        BULK_BOOKMARK_ACTION: `${CONFIG.API_BASE}/bookmarks/bulk-action`,
        PUBLIC_PROFILE: (id) => `${CONFIG.PUBLIC_API}/users/${id}/profile`,
    },

    // Subscriptions Endpoints
    SUBSCRIPTIONS: {
        SUBSCRIBE: `${CONFIG.API_BASE}/subscriptions`,
        UPDATE: (id) => `${CONFIG.API_BASE}/subscriptions/${id}`,
        UNSUBSCRIBE: (id) => `${CONFIG.API_BASE}/subscriptions/${id}`,
    },

    // Search Endpoints
    SEARCH: {
        SEARCH: `${CONFIG.PUBLIC_API}/search`,
        SUGGESTIONS: `${CONFIG.PUBLIC_API}/search/suggestions`,
        POPULAR: `${CONFIG.PUBLIC_API}/search/popular`,
    },

    // Media Endpoints
    MEDIA: {
        UPLOAD: `${CONFIG.API_BASE}/media/upload`,
        MY_UPLOADS: `${CONFIG.API_BASE}/media/my-uploads`,
        DETAIL: (id) => `${CONFIG.API_BASE}/media/${id}`,
        UPDATE: (id) => `${CONFIG.API_BASE}/media/${id}`,
        DELETE: (id) => `${CONFIG.API_BASE}/media/${id}`,
        FLAG: (id) => `${CONFIG.API_BASE}/media/${id}/flag`,
        DOWNLOAD: (id) => `${CONFIG.PUBLIC_API}/media/${id}/download`,
        DOWNLOAD_URL: (id) => `${CONFIG.PUBLIC_API}/media/${id}/download-url`,
        SERVE: (id) => `${CONFIG.PUBLIC_API}/media/${id}/serve`,
    },

    // Contributor Endpoints
    CONTRIBUTOR: {
        // News Management
        MY_NEWS: `${CONFIG.CONTRIBUTOR_API}/news`,
        CREATE_NEWS: `${CONFIG.CONTRIBUTOR_API}/news/create`,
        UPDATE_NEWS: (id) => `${CONFIG.CONTRIBUTOR_API}/news/${id}/update`,
        DELETE_NEWS: (id) => `${CONFIG.CONTRIBUTOR_API}/news/${id}/delete`,
        PUBLISH_NEWS: (id) => `${CONFIG.CONTRIBUTOR_API}/news/${id}/publish`,
        NEWS_DETAIL: (id) => `${CONFIG.CONTRIBUTOR_API}/news/${id}`,
        NEWS_MODERATION: `${CONFIG.CONTRIBUTOR_API}/news/moderation`,
        NEWS_ANALYTICS: `${CONFIG.CONTRIBUTOR_API}/news/analytics`,
        NEWS_STATISTICS: `${CONFIG.CONTRIBUTOR_API}/news/statistics`,
        NEWS_DEEP_ANALYTICS: `${CONFIG.CONTRIBUTOR_API}/news/deep-analytics`,
        
        // Events Management
        MY_EVENTS: `${CONFIG.CONTRIBUTOR_API}/events`,
        CREATE_EVENT: `${CONFIG.CONTRIBUTOR_API}/events`,
        UPDATE_EVENT: (id) => `${CONFIG.CONTRIBUTOR_API}/events/${id}`,
        DELETE_EVENT: (id) => `${CONFIG.CONTRIBUTOR_API}/events/${id}`,
        PUBLISH_EVENT: (id) => `${CONFIG.CONTRIBUTOR_API}/events/${id}/publish`,
        
        // Analytics
        ANALYTICS_OVERVIEW: `${CONFIG.CONTRIBUTOR_API}/analytics/overview`,
        NEWS_ANALYTICS: (id) => `${CONFIG.CONTRIBUTOR_API}/analytics/news/${id}`,
        EVENT_ANALYTICS: (id) => `${CONFIG.CONTRIBUTOR_API}/analytics/events/${id}`,
        
        // Media Management
        MEDIA_LIST: `${CONFIG.CONTRIBUTOR_API}/media`,
        MEDIA_UPLOAD: `${CONFIG.CONTRIBUTOR_API}/media/upload`,
        MEDIA_UPDATE: (id) => `${CONFIG.CONTRIBUTOR_API}/media/${id}`,
        MEDIA_DELETE: (id) => `${CONFIG.CONTRIBUTOR_API}/media/${id}`,
        MEDIA_STATISTICS: `${CONFIG.CONTRIBUTOR_API}/media/statistics`,
        
        // Upload Routes
        UPLOAD_IMAGE: `${CONFIG.CONTRIBUTOR_API}/upload/image`,
        DELETE_IMAGE: `${CONFIG.CONTRIBUTOR_API}/upload/delete`,
        CLEANUP_IMAGES: `${CONFIG.CONTRIBUTOR_API}/upload/cleanup`,
    },
};

// Helper function to build media URL
const buildMediaUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `${CONFIG.API_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, API_ENDPOINTS, buildMediaUrl };
}