// assets/js/core/auth.js
// Authentication Manager

class AuthManager {
    constructor() {
        this.user = null;
        this.token = null;
        this.listeners = [];
        this.init();
    }

    /**
     * Initialize auth from storage
     */
    init() {
        const token = this.getStoredToken();
        const userData = this.getStoredUser();

        if (token && userData) {
            this.token = token;
            this.user = userData;
            this.validateToken();
        }
    }

    /**
     * Get stored token
     */
    getStoredToken() {
        return localStorage.getItem(CONFIG.AUTH.TOKEN_KEY);
    }

    /**
     * Get stored user data
     */
    getStoredUser() {
        const userData = localStorage.getItem(CONFIG.AUTH.USER_KEY);
        return userData ? JSON.parse(userData) : null;
    }

    /**
     * Store token
     */
    storeToken(token) {
        localStorage.setItem(CONFIG.AUTH.TOKEN_KEY, token);
        this.token = token;
    }

    /**
     * Store user data
     */
    storeUser(userData) {
        localStorage.setItem(CONFIG.AUTH.USER_KEY, JSON.stringify(userData));
        this.user = userData;
    }

    /**
     * Clear stored auth data
     */
    clearStorage() {
        localStorage.removeItem(CONFIG.AUTH.TOKEN_KEY);
        localStorage.removeItem(CONFIG.AUTH.USER_KEY);
        localStorage.removeItem(CONFIG.AUTH.REMEMBER_KEY);
        this.token = null;
        this.user = null;
    }

    /**
     * Validate token (check expiry)
     */
    async validateToken() {
        try {
            // Attempt to refresh token
            const response = await window.api.post(API_ENDPOINTS.AUTH.REFRESH);
            
            if (response.token) {
                this.storeToken(response.token);
            }
            
            return true;
        } catch (error) {
            console.error('Token validation failed:', error);
            this.clearStorage();
            return false;
        }
    }

    /**
     * Login
     */
    async login(email, password, remember = false) {
        try {
            const response = await window.api.post(API_ENDPOINTS.AUTH.LOGIN, {
                email,
                password,
                remember
            });

            if (response.token && response.user) {
                this.storeToken(response.token);
                this.storeUser(response.user);
                
                if (remember && response.remember_token) {
                    localStorage.setItem(CONFIG.AUTH.REMEMBER_KEY, response.remember_token);
                }

                this.notifyListeners('login', response.user);
                return response;
            }

            throw new Error('Invalid response from server');
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    }

    /**
     * Register
     */
    async register(userData) {
        try {
            const response = await window.api.post(API_ENDPOINTS.AUTH.REGISTER, userData);

            if (response.token && response.user) {
                this.storeToken(response.token);
                this.storeUser(response.user);
                this.notifyListeners('register', response.user);
                return response;
            }

            return response;
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        }
    }

    /**
     * Logout
     */
    async logout() {
        try {
            await window.api.post(API_ENDPOINTS.AUTH.LOGOUT);
        } catch (error) {
            console.error('Logout request failed:', error);
        } finally {
            this.clearStorage();
            this.notifyListeners('logout', null);
        }
    }

    /**
     * Forgot password
     */
    async forgotPassword(email) {
        try {
            const response = await window.api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
            return response;
        } catch (error) {
            console.error('Forgot password failed:', error);
            throw error;
        }
    }

    /**
     * Reset password
     */
    async resetPassword(token, password, passwordConfirmation) {
        try {
            const response = await window.api.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
                token,
                password,
                password_confirmation: passwordConfirmation
            });
            return response;
        } catch (error) {
            console.error('Reset password failed:', error);
            throw error;
        }
    }

    /**
     * Change password
     */
    async changePassword(currentPassword, newPassword, newPasswordConfirmation) {
        try {
            const response = await window.api.post(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, {
                current_password: currentPassword,
                new_password: newPassword,
                new_password_confirmation: newPasswordConfirmation
            });
            return response;
        } catch (error) {
            console.error('Change password failed:', error);
            throw error;
        }
    }

    /**
     * Verify email
     */
    async verifyEmail(token) {
        try {
            const response = await window.api.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, { token });
            
            if (response.user) {
                this.storeUser(response.user);
                this.notifyListeners('emailVerified', response.user);
            }
            
            return response;
        } catch (error) {
            console.error('Email verification failed:', error);
            throw error;
        }
    }

    /**
     * Google OAuth callback
     */
    async googleCallback(code) {
        try {
            const response = await window.api.post(API_ENDPOINTS.AUTH.GOOGLE_CALLBACK, { code });

            if (response.token && response.user) {
                this.storeToken(response.token);
                this.storeUser(response.user);
                this.notifyListeners('login', response.user);
                return response;
            }

            throw new Error('Invalid response from server');
        } catch (error) {
            console.error('Google OAuth failed:', error);
            throw error;
        }
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!(this.token && this.user);
    }

    /**
     * Get current user
     */
    getUser() {
        return this.user;
    }

    /**
     * Get current token
     */
    getToken() {
        return this.token;
    }

    /**
     * Check if user has role
     */
    hasRole(role) {
        if (!this.user) return false;
        
        if (Array.isArray(role)) {
            return role.includes(this.user.role);
        }
        
        return this.user.role === role;
    }

    /**
     * Check if user is contributor
     */
    isContributor() {
        return this.hasRole(['contributor', 'super_admin']);
    }

    /**
     * Check if user is admin
     */
    isAdmin() {
        return this.hasRole('super_admin');
    }

    /**
     * Update user profile
     */
    async updateProfile(userData) {
        try {
            const response = await window.api.put(API_ENDPOINTS.USER.UPDATE_PROFILE, userData);
            
            if (response.user) {
                this.storeUser(response.user);
                this.notifyListeners('profileUpdated', response.user);
            }
            
            return response;
        } catch (error) {
            console.error('Profile update failed:', error);
            throw error;
        }
    }

    /**
     * Upload avatar
     */
    async uploadAvatar(file, onProgress = null) {
        try {
            const formData = new FormData();
            formData.append('avatar', file);

            const response = await window.api.upload(
                API_ENDPOINTS.USER.UPLOAD_AVATAR,
                formData,
                onProgress
            );
            
            if (response.user) {
                this.storeUser(response.user);
                this.notifyListeners('avatarUpdated', response.user);
            }
            
            return response;
        } catch (error) {
            console.error('Avatar upload failed:', error);
            throw error;
        }
    }

    /**
     * Add auth state listener
     */
    addListener(callback) {
        this.listeners.push(callback);
    }

    /**
     * Remove auth state listener
     */
    removeListener(callback) {
        this.listeners = this.listeners.filter(cb => cb !== callback);
    }

    /**
     * Notify all listeners
     */
    notifyListeners(event, data) {
        this.listeners.forEach(callback => {
            try {
                callback(event, data);
            } catch (error) {
                console.error('Listener error:', error);
            }
        });
    }

    /**
     * Require authentication
     * Redirects to login if not authenticated
     */
    requireAuth(redirectUrl = '/login') {
        if (!this.isAuthenticated()) {
            const currentUrl = window.location.pathname;
            window.location.href = `${redirectUrl}?redirect=${encodeURIComponent(currentUrl)}`;
            return false;
        }
        return true;
    }

    /**
     * Require role
     * Shows error if user doesn't have required role
     */
    requireRole(role) {
        if (!this.isAuthenticated()) {
            return this.requireAuth();
        }

        if (!this.hasRole(role)) {
            throw new Error(CONFIG.ERRORS.FORBIDDEN);
        }

        return true;
    }
}

// Create singleton instance and make it globally available
const auth = new AuthManager();

// Make it available globally
window.auth = auth;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = auth;
}

console.log('Auth manager initialized:', auth);