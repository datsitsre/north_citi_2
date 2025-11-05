// assets/js/core/api.js
// Centralized API Handler with CORS Support

class APIClient {
    constructor() {
        this.baseURL = CONFIG.API_BASE;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        };
    }

    /**
     * Get authorization token from storage
     */
    getAuthToken() {
        return localStorage.getItem(CONFIG.AUTH.TOKEN_KEY);
    }

    /**
     * Build headers with auth token if available
     */
    buildHeaders(customHeaders = {}) {
        const headers = { ...this.defaultHeaders, ...customHeaders };
        const token = this.getAuthToken();
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        return headers;
    }

    /**
     * Handle API response
     */
    async handleResponse(response) {
        const contentType = response.headers.get('content-type');
        let data;

        try {
            if (contentType && contentType.includes('application/json')) {
                data = await response.json();
            } else {
                const text = await response.text();
                // Try to parse as JSON anyway
                try {
                    data = JSON.parse(text);
                } catch {
                    data = text;
                }
            }
        } catch (error) {
            console.error('Error parsing response:', error);
            data = null;
        }

        if (!response.ok) {
            const errorMessage = data?.message || data?.error || this.getErrorMessage(response.status);
            const error = new Error(errorMessage);
            error.status = response.status;
            error.data = data;
            throw error;
        }

        return data;
    }

    /**
     * Get error message based on status code
     */
    getErrorMessage(status) {
        switch (status) {
            case 400:
                return CONFIG.ERRORS.VALIDATION;
            case 401:
                return CONFIG.ERRORS.UNAUTHORIZED;
            case 403:
                return CONFIG.ERRORS.FORBIDDEN;
            case 404:
                return CONFIG.ERRORS.NOT_FOUND;
            case 500:
            case 502:
            case 503:
                return CONFIG.ERRORS.SERVER_ERROR;
            default:
                return CONFIG.ERRORS.NETWORK;
        }
    }

    /**
     * Build URL with query parameters
     */
    buildURL(endpoint, params = {}) {
        try {
            // If endpoint is already a full URL, use it directly
            let url;
            if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
                url = new URL(endpoint);
            } else {
                // If it's a relative path, combine with base URL
                url = new URL(endpoint, this.baseURL);
            }
            
            // Add query parameters
            Object.keys(params).forEach(key => {
                if (params[key] !== null && params[key] !== undefined) {
                    url.searchParams.append(key, params[key]);
                }
            });
            
            return url.toString();
        } catch (error) {
            console.error('Error building URL:', error, 'endpoint:', endpoint);
            // Fallback: if URL construction fails, try to use endpoint directly
            if (Object.keys(params).length === 0) {
                return endpoint;
            }
            
            // Build query string manually
            const queryString = Object.keys(params)
                .filter(key => params[key] !== null && params[key] !== undefined)
                .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
                .join('&');
            
            return queryString ? `${endpoint}?${queryString}` : endpoint;
        }
    }

    /**
     * GET request
     */
    async get(endpoint, params = {}, headers = {}) {
        try {
            const url = this.buildURL(endpoint, params);
            
            console.log('GET request to:', url);
            
            const response = await fetch(url, {
                method: 'GET',
                headers: this.buildHeaders(headers),
                mode: 'cors', // Explicitly set CORS mode
                credentials: 'omit', // Don't send cookies for now
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('GET request failed:', error);
            throw error;
        }
    }

    /**
     * POST request
     */
    async post(endpoint, data = {}, headers = {}) {
        try {
            console.log('POST request to:', endpoint, 'with data:', data);
            
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: this.buildHeaders(headers),
                body: JSON.stringify(data),
                mode: 'cors', // Explicitly set CORS mode
                credentials: 'omit', // Don't send cookies for now
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('POST request failed:', error);
            
            // If it's a CORS error, provide helpful message
            if (error.message.includes('CORS') || error.message.includes('NetworkError')) {
                console.error('CORS Error detected. Make sure your backend has proper CORS headers.');
                console.error('Required headers:');
                console.error('  Access-Control-Allow-Origin: *');
                console.error('  Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
                console.error('  Access-Control-Allow-Headers: Content-Type, Authorization');
            }
            
            throw error;
        }
    }

    /**
     * PUT request
     */
    async put(endpoint, data = {}, headers = {}) {
        try {
            console.log('PUT request to:', endpoint, 'with data:', data);
            
            const response = await fetch(endpoint, {
                method: 'PUT',
                headers: this.buildHeaders(headers),
                body: JSON.stringify(data),
                mode: 'cors',
                credentials: 'omit',
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('PUT request failed:', error);
            throw error;
        }
    }

    /**
     * DELETE request
     */
    async delete(endpoint, headers = {}) {
        try {
            console.log('DELETE request to:', endpoint);
            
            const response = await fetch(endpoint, {
                method: 'DELETE',
                headers: this.buildHeaders(headers),
                mode: 'cors',
                credentials: 'omit',
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('DELETE request failed:', error);
            throw error;
        }
    }

    /**
     * Upload file (FormData)
     */
    async upload(endpoint, formData, onProgress = null) {
        try {
            const token = this.getAuthToken();
            const headers = {};
            
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            console.log('UPLOAD request to:', endpoint);

            // Create XMLHttpRequest for progress tracking
            if (onProgress) {
                return new Promise((resolve, reject) => {
                    const xhr = new XMLHttpRequest();

                    xhr.upload.addEventListener('progress', (e) => {
                        if (e.lengthComputable) {
                            const percentComplete = (e.loaded / e.total) * 100;
                            onProgress(percentComplete);
                        }
                    });

                    xhr.addEventListener('load', () => {
                        if (xhr.status >= 200 && xhr.status < 300) {
                            try {
                                resolve(JSON.parse(xhr.responseText));
                            } catch {
                                resolve(xhr.responseText);
                            }
                        } else {
                            reject(new Error(xhr.statusText));
                        }
                    });

                    xhr.addEventListener('error', () => {
                        reject(new Error('Upload failed'));
                    });

                    xhr.open('POST', endpoint);
                    
                    if (token) {
                        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
                    }

                    xhr.send(formData);
                });
            }

            // Standard fetch for no progress tracking
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: headers,
                body: formData,
                mode: 'cors',
                credentials: 'omit',
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Upload failed:', error);
            throw error;
        }
    }

    /**
     * Test CORS configuration
     */
    async testCORS(endpoint) {
        console.log('Testing CORS for:', endpoint);
        
        try {
            // First, try OPTIONS request
            const optionsResponse = await fetch(endpoint, {
                method: 'OPTIONS',
                headers: {
                    'Origin': window.location.origin,
                    'Access-Control-Request-Method': 'POST',
                    'Access-Control-Request-Headers': 'Content-Type, Authorization',
                },
            });

            console.log('OPTIONS Response Status:', optionsResponse.status);
            console.log('OPTIONS Response Headers:');
            optionsResponse.headers.forEach((value, key) => {
                console.log(`  ${key}: ${value}`);
            });

            // Then try actual GET request
            const getResponse = await fetch(endpoint, {
                method: 'GET',
                mode: 'cors',
            });

            console.log('GET Response Status:', getResponse.status);
            console.log('GET Response Headers:');
            getResponse.headers.forEach((value, key) => {
                console.log(`  ${key}: ${value}`);
            });

            return {
                success: true,
                optionsStatus: optionsResponse.status,
                getStatus: getResponse.status,
            };
        } catch (error) {
            console.error('CORS Test Failed:', error);
            return {
                success: false,
                error: error.message,
            };
        }
    }

    /**
     * Request interceptor (can be extended)
     */
    addRequestInterceptor(callback) {
        this.requestInterceptor = callback;
    }

    /**
     * Response interceptor (can be extended)
     */
    addResponseInterceptor(callback) {
        this.responseInterceptor = callback;
    }
}

// Create singleton instance and make it globally available
const api = new APIClient();

// Make it available globally
window.api = api;

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
}

console.log('API client initialized:', api);

// Add a helper function to test CORS
window.testCORS = function(endpoint) {
    return api.testCORS(endpoint || API_ENDPOINTS.PUBLIC_NEWS.LIST);
};

console.log('To test CORS, run: testCORS("http://10.30.252.49/northcity/api/public/news")');