// assets/js/core/storage.js
// LocalStorage and Cache Manager

class StorageManager {
    constructor() {
        this.cache = new Map();
        this.cacheEnabled = CONFIG.CACHE.ENABLED;
        this.cacheTTL = CONFIG.CACHE.TTL;
    }

    /**
     * Set item in localStorage
     */
    setItem(key, value) {
        try {
            const data = JSON.stringify(value);
            localStorage.setItem(key, data);
            return true;
        } catch (error) {
            console.error('Storage setItem failed:', error);
            return false;
        }
    }

    /**
     * Get item from localStorage
     */
    getItem(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('Storage getItem failed:', error);
            return defaultValue;
        }
    }

    /**
     * Remove item from localStorage
     */
    removeItem(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage removeItem failed:', error);
            return false;
        }
    }

    /**
     * Clear all localStorage
     */
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Storage clear failed:', error);
            return false;
        }
    }

    /**
     * Check if key exists
     */
    hasItem(key) {
        return localStorage.getItem(key) !== null;
    }

    /**
     * Get all keys
     */
    getAllKeys() {
        return Object.keys(localStorage);
    }

    /**
     * Get storage size in bytes
     */
    getSize() {
        let size = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                size += localStorage[key].length + key.length;
            }
        }
        return size;
    }

    /**
     * Set with expiration
     */
    setWithExpiry(key, value, ttl = this.cacheTTL) {
        const now = new Date();
        const item = {
            value: value,
            expiry: now.getTime() + ttl,
        };
        this.setItem(key, item);
    }

    /**
     * Get with expiration check
     */
    getWithExpiry(key, defaultValue = null) {
        const item = this.getItem(key);
        
        if (!item) {
            return defaultValue;
        }

        const now = new Date();
        
        if (now.getTime() > item.expiry) {
            this.removeItem(key);
            return defaultValue;
        }

        return item.value;
    }

    /**
     * Set item in memory cache
     */
    cacheSet(key, value, ttl = this.cacheTTL) {
        if (!this.cacheEnabled) return;

        const expiry = Date.now() + ttl;
        this.cache.set(key, { value, expiry });
    }

    /**
     * Get item from memory cache
     */
    cacheGet(key, defaultValue = null) {
        if (!this.cacheEnabled) return defaultValue;

        const item = this.cache.get(key);
        
        if (!item) {
            return defaultValue;
        }

        if (Date.now() > item.expiry) {
            this.cache.delete(key);
            return defaultValue;
        }

        return item.value;
    }

    /**
     * Remove item from cache
     */
    cacheRemove(key) {
        this.cache.delete(key);
    }

    /**
     * Clear all cache
     */
    cacheClear() {
        this.cache.clear();
    }

    /**
     * Check if key exists in cache
     */
    cacheHas(key) {
        if (!this.cacheEnabled) return false;
        
        const item = this.cache.get(key);
        if (!item) return false;
        
        if (Date.now() > item.expiry) {
            this.cache.delete(key);
            return false;
        }
        
        return true;
    }

    /**
     * Get or fetch data (cache wrapper)
     */
    async getOrFetch(key, fetchFunction, ttl = this.cacheTTL) {
        // Check cache first
        const cachedData = this.cacheGet(key);
        if (cachedData !== null) {
            return cachedData;
        }

        // Fetch data
        try {
            const data = await fetchFunction();
            this.cacheSet(key, data, ttl);
            return data;
        } catch (error) {
            console.error('getOrFetch failed:', error);
            throw error;
        }
    }

    /**
     * Session storage methods
     */
    sessionSet(key, value) {
        try {
            const data = JSON.stringify(value);
            sessionStorage.setItem(key, data);
            return true;
        } catch (error) {
            console.error('Session setItem failed:', error);
            return false;
        }
    }

    sessionGet(key, defaultValue = null) {
        try {
            const data = sessionStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('Session getItem failed:', error);
            return defaultValue;
        }
    }

    sessionRemove(key) {
        try {
            sessionStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Session removeItem failed:', error);
            return false;
        }
    }

    sessionClear() {
        try {
            sessionStorage.clear();
            return true;
        } catch (error) {
            console.error('Session clear failed:', error);
            return false;
        }
    }

    /**
     * Cookie methods
     */
    setCookie(name, value, days = 7) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = `expires=${date.toUTCString()}`;
        document.cookie = `${name}=${value};${expires};path=/`;
    }

    getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        
        return null;
    }

    deleteCookie(name) {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
    }

    /**
     * Clean expired cache entries
     */
    cleanExpiredCache() {
        const now = Date.now();
        
        for (const [key, item] of this.cache.entries()) {
            if (now > item.expiry) {
                this.cache.delete(key);
            }
        }
    }

    /**
     * Get cache statistics
     */
    getCacheStats() {
        let total = 0;
        let expired = 0;
        const now = Date.now();

        for (const [key, item] of this.cache.entries()) {
            total++;
            if (now > item.expiry) {
                expired++;
            }
        }

        return {
            total,
            active: total - expired,
            expired,
            size: this.cache.size,
        };
    }

    /**
     * Export data to JSON
     */
    exportToJSON() {
        const data = {};
        
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            data[key] = this.getItem(key);
        }
        
        return JSON.stringify(data, null, 2);
    }

    /**
     * Import data from JSON
     */
    importFromJSON(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            
            for (const [key, value] of Object.entries(data)) {
                this.setItem(key, value);
            }
            
            return true;
        } catch (error) {
            console.error('Import failed:', error);
            return false;
        }
    }

    /**
     * Backup storage
     */
    backup() {
        const backup = {
            timestamp: new Date().toISOString(),
            data: {},
        };

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            backup.data[key] = this.getItem(key);
        }

        return backup;
    }

    /**
     * Restore from backup
     */
    restore(backup) {
        try {
            if (!backup.data) {
                throw new Error('Invalid backup format');
            }

            this.clear();

            for (const [key, value] of Object.entries(backup.data)) {
                this.setItem(key, value);
            }

            return true;
        } catch (error) {
            console.error('Restore failed:', error);
            return false;
        }
    }
}

// Create singleton instance and make it globally available
const storage = new StorageManager();

// Make it available globally
window.storage = storage;

// Clean expired cache periodically (every 5 minutes)
setInterval(() => {
    storage.cleanExpiredCache();
}, 5 * 60 * 1000);

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = storage;
}

console.log('Storage manager initialized:', storage);