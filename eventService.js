// assets/js/services/eventService.js
// Events API Service - Integrated with Real API

class EventService {
    constructor() {
        this.cacheKey = CONFIG.CACHE.KEYS.UPCOMING_EVENTS;
    }

    /**
     * Get all events with pagination
     */
    async getEvents(params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.EVENTS.LIST 
                : API_ENDPOINTS.PUBLIC_EVENTS.LIST;
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get events failed:', error);
            throw error;
        }
    }

    /**
     * Get featured events
     */
    async getFeaturedEvents() {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.EVENTS.FEATURED 
                : API_ENDPOINTS.PUBLIC_EVENTS.FEATURED;
            
            const data = await window.api.get(endpoint);
            return data;
        } catch (error) {
            console.error('Get featured events failed:', error);
            throw error;
        }
    }

    /**
     * Get upcoming events
     */
    async getUpcomingEvents(params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.EVENTS.UPCOMING 
                : API_ENDPOINTS.PUBLIC_EVENTS.UPCOMING;

            return await window.storage.getOrFetch(
                this.cacheKey,
                async () => {
                    const data = await window.api.get(endpoint, params);
                    return data;
                },
                CONFIG.CACHE.TTL
            );
        } catch (error) {
            console.error('Get upcoming events failed:', error);
            throw error;
        }
    }

    /**
     * Get calendar events
     */
    async getCalendarEvents(params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.EVENTS.CALENDAR 
                : API_ENDPOINTS.PUBLIC_EVENTS.CALENDAR;
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get calendar events failed:', error);
            throw error;
        }
    }

    /**
     * Get event statistics (requires authentication)
     */
    async getEventStatistics() {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.get(API_ENDPOINTS.EVENTS.STATISTICS);
            return data;
        } catch (error) {
            console.error('Get event statistics failed:', error);
            throw error;
        }
    }

    /**
     * Get events by category
     */
    async getEventsByCategory(slug, params = {}) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.EVENTS.BY_CATEGORY(slug) 
                : API_ENDPOINTS.PUBLIC_EVENTS.BY_CATEGORY(slug);
            
            const data = await window.api.get(endpoint, params);
            return data;
        } catch (error) {
            console.error('Get events by category failed:', error);
            throw error;
        }
    }

    /**
     * Get single event
     */
    async getEventById(id) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.EVENTS.DETAIL(id) 
                : API_ENDPOINTS.PUBLIC_EVENTS.DETAIL(id);
            
            const data = await window.api.get(endpoint);
            return data;
        } catch (error) {
            console.error('Get event by ID failed:', error);
            throw error;
        }
    }

    /**
     * Increase event view count
     */
    async increaseView(id) {
        try {
            const endpoint = window.auth.isAuthenticated() 
                ? API_ENDPOINTS.EVENTS.INCREASE_VIEW(id) 
                : API_ENDPOINTS.PUBLIC_EVENTS.INCREASE_VIEW(id);
            
            const data = await window.api.post(endpoint);
            return data;
        } catch (error) {
            console.error('Increase view failed:', error);
            // Don't throw error for view count failures
            return null;
        }
    }

    /**
     * Like event (requires authentication)
     */
    async likeEvent(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.post(API_ENDPOINTS.EVENTS.LIKE(id));
            return data;
        } catch (error) {
            console.error('Like event failed:', error);
            throw error;
        }
    }

    /**
     * Unlike event (requires authentication)
     */
    async unlikeEvent(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.delete(API_ENDPOINTS.EVENTS.LIKE(id));
            return data;
        } catch (error) {
            console.error('Unlike event failed:', error);
            throw error;
        }
    }

    /**
     * Bookmark event (requires authentication)
     */
    async bookmarkEvent(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.post(API_ENDPOINTS.EVENTS.BOOKMARK(id));
            return data;
        } catch (error) {
            console.error('Bookmark event failed:', error);
            throw error;
        }
    }

    /**
     * Remove bookmark from event (requires authentication)
     */
    async unbookmarkEvent(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.delete(API_ENDPOINTS.EVENTS.BOOKMARK(id));
            return data;
        } catch (error) {
            console.error('Unbookmark event failed:', error);
            throw error;
        }
    }

    /**
     * Register for event - attend (requires authentication)
     */
    async attendEvent(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.post(API_ENDPOINTS.EVENTS.ATTEND(id));
            return data;
        } catch (error) {
            console.error('Attend event failed:', error);
            throw error;
        }
    }

    /**
     * Unregister from event (requires authentication)
     */
    async unattendEvent(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.delete(API_ENDPOINTS.EVENTS.ATTEND(id));
            return data;
        } catch (error) {
            console.error('Unattend event failed:', error);
            throw error;
        }
    }

    /**
     * Get event attendees (requires authentication)
     */
    async getAttendees(id, params = {}) {
        try {
            if (!window.auth.isAuthenticated()) {
                throw new Error(CONFIG.ERRORS.UNAUTHORIZED);
            }

            const data = await window.api.get(API_ENDPOINTS.EVENTS.ATTENDEES(id), params);
            return data;
        } catch (error) {
            console.error('Get attendees failed:', error);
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

            const data = await window.api.get(API_ENDPOINTS.EVENTS.LIKE_STATUS(id));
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

            const data = await window.api.get(API_ENDPOINTS.EVENTS.BOOKMARK_STATUS(id));
            return data;
        } catch (error) {
            console.error('Get bookmark status failed:', error);
            return { bookmarked: false };
        }
    }

    /**
     * Get attendance status (requires authentication)
     */
    async getAttendanceStatus(id) {
        try {
            if (!window.auth.isAuthenticated()) {
                return { attending: false };
            }

            const data = await window.api.get(API_ENDPOINTS.EVENTS.ATTENDANCE_STATUS(id));
            return data;
        } catch (error) {
            console.error('Get attendance status failed:', error);
            return { attending: false };
        }
    }

    /**
     * Get event with interaction status (for authenticated users)
     */
    async getEventWithStatus(id) {
        try {
            const event = await this.getEventById(id);
            
            if (window.auth.isAuthenticated()) {
                const [likeStatus, bookmarkStatus, attendanceStatus] = await Promise.all([
                    this.getLikeStatus(id),
                    this.getBookmarkStatus(id),
                    this.getAttendanceStatus(id)
                ]);

                event.isLiked = likeStatus.liked || false;
                event.isBookmarked = bookmarkStatus.bookmarked || false;
                event.isAttending = attendanceStatus.attending || false;
            } else {
                event.isLiked = false;
                event.isBookmarked = false;
                event.isAttending = false;
            }

            return event;
        } catch (error) {
            console.error('Get event with status failed:', error);
            throw error;
        }
    }

    /**
     * Toggle like status
     */
    async toggleLike(id, currentStatus) {
        try {
            if (currentStatus) {
                return await this.unlikeEvent(id);
            } else {
                return await this.likeEvent(id);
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
                return await this.unbookmarkEvent(id);
            } else {
                return await this.bookmarkEvent(id);
            }
        } catch (error) {
            console.error('Toggle bookmark failed:', error);
            throw error;
        }
    }

    /**
     * Toggle attendance status
     */
    async toggleAttendance(id, currentStatus) {
        try {
            if (currentStatus) {
                return await this.unattendEvent(id);
            } else {
                return await this.attendEvent(id);
            }
        } catch (error) {
            console.error('Toggle attendance failed:', error);
            throw error;
        }
    }

    /**
     * Check if event is past
     */
    isPastEvent(eventDate) {
        const now = new Date();
        const date = new Date(eventDate);
        return date < now;
    }

    /**
     * Check if event is upcoming (within next 7 days)
     */
    isUpcomingEvent(eventDate) {
        const now = new Date();
        const date = new Date(eventDate);
        const sevenDaysFromNow = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000));
        return date >= now && date <= sevenDaysFromNow;
    }

    /**
     * Get time until event
     */
    getTimeUntilEvent(eventDate) {
        const now = new Date();
        const date = new Date(eventDate);
        const diff = date - now;

        if (diff < 0) {
            return 'Event has passed';
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (days > 0) {
            return `${days} day${days > 1 ? 's' : ''} away`;
        } else if (hours > 0) {
            return `${hours} hour${hours > 1 ? 's' : ''} away`;
        } else if (minutes > 0) {
            return `${minutes} minute${minutes > 1 ? 's' : ''} away`;
        } else {
            return 'Starting soon';
        }
    }

    /**
     * Clear events cache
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
const eventService = new EventService();

// Make it available globally
window.eventService = eventService;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = eventService;
}

console.log('Event service initialized:', eventService);