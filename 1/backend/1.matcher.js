function createRouter() {
    const routes = [];

    function splitPath(pathname) {
        if (!pathname) return [];
        return pathname.split('/').filter(Boolean);
    }

    function add(method, handler, pathname) {
        routes.push({
            method: method.toUpperCase(),
            pathname,
            handler,
            segments: splitPath(pathname)
        });
    }

    function register(method) {
        return (pathname, handler) => add(method, handler, pathname)
    }

    function match(method, pathname) {
        let pathMatches = [];
        const requestSegments = splitPath(pathname);

        for (const route of routes) {
            if (route.segments.length != requestSegments.length) continue;

            let params = {};
            let score = 0;
            let valid = true;

            for (let i = 0; i<route.segments.length; i++) {
                const expected = route.segments[i];
                const actual = requestSegments[i];

                if (expected.startsWith(':')) {
                    params[expected.slice(1)] = actual;
                    score += 1;
                } else if (expected == actual) {
                    score += 10;
                } else {
                    valid = false;
                    break;
                }
            }

            if (valid) {
                pathMatches.push({
                    score,
                    params,
                    route
                })
            } 
        }

        const methodMatches = pathMatches.filter(path => path.route.method == method.toUpperCase()).sort((a, b) => b.score - a.score);

        if (methodMatches.length > 0) {
            const foundMatch = methodMatches[0];
            return {
                type: 'match',
                handler: foundMatch.route.handler,
                method: foundMatch.route.method,
                params: foundMatch.params,
            }
        }

        if (pathMatches.length > 0) {
            return {
                type: 'method-not-allowed'
            }
        } 

        return {
            type: 'not-found'
        }
    }

    // GET, POST, PUT, PATCH, DELETE
    return {
        add,
        get: register('GET'),
        post: register('POST'),
        put: register('PUT'),
        patch: register('PATCH'),
        delete: register('DELETE'),
        match
    }
}

module.exports = { createRouter }