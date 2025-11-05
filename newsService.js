// assets/js/services/newsService.js
// News API Service - Integrated with Real API

class NewsService {
    constructor() {
        this.cacheKey = CONFIG.CACHE.KEYS.FEATURED_NEWS;
    }

    /**
     * Get all news with pagination
     * Uses public endpoint if not authenticated, authenticated endpoint otherwise
     */
    async getNews(params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.LIST 
                : API_ENDPOINTS.PUBLIC_NEWS.LIST;
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get news failed:', error);
            throw error;
        }
    }

    /**
     * Get featured news
     */
    async getFeaturedNews() {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.FEATURED 
                : API_ENDPOINTS.PUBLIC_NEWS.FEATURED;

            return await window.storage.getOrFetch(
                this.cacheKey,
                async () => {
                    const data = await window.api.get(endpoint);
                    return data;
                },
                CONFIG.CACHE.TTL
            );
        } catch (error) {
            console.error('Get featured news failed:', error);
            throw error;
        }
    }

    /**
     * Get breaking news
     */
    async getBreakingNews() {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.BREAKING 
                : API_ENDPOINTS.PUBLIC_NEWS.BREAKING;
            
            const data = await window.api.get(endpoint);
            return data;
        } catch (error) {
            console.error('Get breaking news failed:', error);
            throw error;
        }
    }

    /**
     * Get trending news
     */
    async getTrendingNews(params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.TRENDING 
                : API_ENDPOINTS.PUBLIC_NEWS.TRENDING;
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get trending news failed:', error);
            throw error;
        }
    }

    /**
     * Get news by category
     */
    async getNewsByCategory(slug, params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.BY_CATEGORY(slug) 
                : API_ENDPOINTS.PUBLIC_NEWS.BY_CATEGORY(slug);
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get news by category failed:', error);
            throw error;
        }
    }

    /**
     * Get news by tag
     */
    async getNewsByTag(slug, params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.BY_TAG(slug) 
                : API_ENDPOINTS.PUBLIC_NEWS.BY_TAG(slug);
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get news by tag failed:', error);
            throw error;
        }
    }

    /**
     * Get news by tag ID
     */
    async getNewsByTagId(id, params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.BY_TAG_ID(id) 
                : API_ENDPOINTS.PUBLIC_NEWS.BY_TAG_ID(id);
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get news by tag ID failed:', error);
            throw error;
        }
    }

    /**
     * Get single news article
     */
    async getNewsById(id) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.DETAIL(id) 
                : API_ENDPOINTS.PUBLIC_NEWS.DETAIL(id);
            
            const data = await window.api.get(endpoint);
            return data;
        } catch (error) {
            console.error('Get news by ID failed:', error);
            throw error;
        }
    }

    /**
     * Increase news view count
     */
    async increaseView(id) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.NEWS.INCREASE_VIEW(id) 
                : API_ENDPOINTS.PUBLIC_NEWS.INCREASE_VIEW(id);
            
            const data = await window.api.post(endpoint);
            return data;
        } catch (error) {
            console.error('Increase view failed:', error);
            // Don't throw error for view count failures
            return null;
        }
    }

    /**
     * Like news article (requires authentication)
     */
    async likeNews(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.post(API_ENDPOINTS.NEWS.LIKE(id));
            return data;
        } catch (error) {
            console.error('Like news failed:', error);
            throw error;
        }
    }

    /**
     * Unlike news article (requires authentication)
     */
    async unlikeNews(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.delete(API_ENDPOINTS.NEWS.LIKE(id));
            return data;
        } catch (error) {
            console.error('Unlike news failed:', error);
            throw error;
        }
    }

    /**
     * Bookmark news article (requires authentication)
     */
    async bookmarkNews(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.post(API_ENDPOINTS.NEWS.BOOKMARK(id));
            return data;
        } catch (error) {
            console.error('Bookmark news failed:', error);
            throw error;
        }
    }

    /**
     * Remove bookmark from news article (requires authentication)
     */
    async unbookmarkNews(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.delete(API_ENDPOINTS.NEWS.BOOKMARK(id));
            return data;
        } catch (error) {
            console.error('Unbookmark news failed:', error);
            throw error;
        }
    }

    /**
     * Get like status (requires authentication)
     */
    async getLikeStatus(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                return { liked: false };
            }

            const data = await window.api.get(API_ENDPOINTS.NEWS.LIKE_STATUS(id));
            return data;
        } catch (error) {
            console.error('Get like status failed:', error);
            return { liked: false };
        }
    }

    /**
     * Get bookmark status (requires authentication)
     */
    async getBookmarkStatus(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                return { bookmarked: false };
            }

            const data = await window.api.get(API_ENDPOINTS.NEWS.BOOKMARK_STATUS(id));
            return data;
        } catch (error) {
            console.error('Get bookmark status failed:', error);
            return { bookmarked: false };
        }
    }

    /**
     * Get news with interaction status (for authenticated users)
     */
    async getNewsWithStatus(id) {
        try {
            const news = await this.getNewsById(id);
            
            if (window.auth.isAuthenticated()) {
                const [likeStatus, bookmarkStatus] = await Promise.all([
                    this.getLikeStatus(id),
                    this.getBookmarkStatus(id)
                ]);

                news.isLiked = likeStatus.liked || false;
                news.isBookmarked = bookmarkStatus.bookmarked || false;
            } else {
                news.isLiked = false;
                news.isBookmarked = false;
            }

            return news;
        } catch (error) {
            console.error('Get news with status failed:', error);
            throw error;
        }
    }

    /**
     * Toggle like status
     */
    async toggleLike(id, currentStatus) {
        try {
            if (currentStatus) {
                return await this.unlikeNews(id);
            } else {
                return await this.likeNews(id);
            }
        } catch (error) {
            console.error('Toggle like failed:', error);
            throw error;
        }
    }

    /**
     * Toggle bookmark status
     */
    async toggleBookmark(id, currentStatus) {
        try {
            if (currentStatus) {
                return await this.unbookmarkNews(id);
            } else {
                return await this.bookmarkNews(id);
            }
        } catch (error) {
            console.error('Toggle bookmark failed:', error);
            throw error;
        }
    }

    /**
     * Clear featured news cache
     */
    clearCache() {
        window.storage.cacheRemove(this.cacheKey);
    }

    /**
     * Parse API response (handle different response formats)
     */
    parseResponse(response) {
        // Handle pagination response
        if (response.data && Array.isArray(response.data)) {
            return {
                data: response.data,
                pagination: response.pagination || response.meta || null,
                total: response.total || response.data.length,
            };
        }

        // Handle direct array response
        if (Array.isArray(response)) {
            return {
                data: response,
                pagination: null,
                total: response.length,
            };
        }

        // Handle single item response
        return response;
    }
}

// Create singleton instance and make it globally available
const newsService = new NewsService();

// Make it available globally
window.newsService = newsService;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = newsService;
}

console.log('News service initialized:', newsService);