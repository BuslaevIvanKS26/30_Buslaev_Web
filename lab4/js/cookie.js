const CookieManager = (function() {
    'use strict';

    function setCookie(name, value, options = {}) {
        if (!name || typeof name !== 'string') {
            console.error('Cookie name must be a non-empty string');
            return false;
        }

        try {
            const encodedValue = encodeURIComponent(JSON.stringify(value));
            let cookieString = `${name}=${encodedValue}`;
            
            if (options.maxAge && typeof options.maxAge === 'number') {
                cookieString += `; max-age=${options.maxAge}`;
            }
            
            if (options.expires) {
                if (options.expires instanceof Date) {
                    cookieString += `; expires=${options.expires.toUTCString()}`;
                } else {
                    console.warn('Invalid expires date, must be Date object');
                }
            }
            
            cookieString += `; path=${options.path || '/'}`;
            
            if (options.domain) {
                cookieString += `; domain=${options.domain}`;
            }
            
            if (options.secure) {
                cookieString += '; secure';
            }
            
            const sameSite = options.samesite || 'Lax';
            if (['Strict', 'Lax', 'None'].includes(sameSite)) {
                cookieString += `; samesite=${sameSite}`;
            } else {
                console.warn(`Invalid samesite value: ${sameSite}. Using 'Lax'`);
                cookieString += '; samesite=Lax';
            }
            
            document.cookie = cookieString;
            return true;
            
        } catch (error) {
            console.error('Error setting cookie:', error);
            return false;
        }
    }

    function getCookie(name) {
        if (!name || typeof name !== 'string') {
            console.error('Cookie name must be a non-empty string');
            return null;
        }

        try {
            const matches = document.cookie.match(
                new RegExp(
                    '(?:^|; )' +
                    name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') +
                    '=([^;]*)'
                )
            );
            
            if (matches && matches[1]) {
                const decoded = decodeURIComponent(matches[1]);
                try {
                    return JSON.parse(decoded);
                } catch (e) {
                    return decoded;
                }
            }
            
            return null;
        } catch (error) {
            console.error('Error getting cookie:', error);
            return null;
        }
    }

    function deleteCookie(name, path = '/', domain) {
        if (!name || typeof name !== 'string') {
            console.error('Cookie name must be a non-empty string');
            return false;
        }

        try {
            let cookieString = `${name}=; max-age=0; path=${path}`;
            
            if (domain) {
                cookieString += `; domain=${domain}`;
            }
            
            document.cookie = cookieString;
            return true;
        } catch (error) {
            console.error('Error deleting cookie:', error);
            return false;
        }
    }

    function hasCookie(name) {
        return getCookie(name) !== null;
    }

    function getAllCookies() {
        const cookies = {};
        const cookieArray = document.cookie.split(';');
        
        cookieArray.forEach(cookie => {
            const [name, ...valueParts] = cookie.trim().split('=');
            const value = valueParts.join('=');
            
            if (name && value) {
                try {
                    const decoded = decodeURIComponent(value);
                    cookies[name] = JSON.parse(decoded);
                } catch (e) {
                    cookies[name] = decodeURIComponent(value);
                }
            }
        });
        
        return cookies;
    }

    function clearAllCookies(path = '/') {
        const cookies = getAllCookies();
        let count = 0;
        
        Object.keys(cookies).forEach(name => {
            if (deleteCookie(name, path)) {
                count++;
            }
        });
        
        return count;
    }

    return {
        setCookie,
        getCookie,
        deleteCookie,
        hasCookie,
        getAllCookies,
        clearAllCookies
    };

})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CookieManager;
}