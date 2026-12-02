"use client";

import { useEffect, useState } from 'react';
import { usePathname } from '@/i18n/routing';
import { routes, protectedRoutes } from '@/app/resources';
import { Flex, Spinner, Input, Button, Heading } from '@/once-ui/components';
import NotFound from '@/app/[locale]/not-found';

interface RouteGuardProps {
    children: React.ReactNode;
}

function checkRouteEnabled(pathname: string | null): boolean {
    if (!pathname) return false;

    if (pathname in routes) {
        return Boolean(routes[pathname as keyof typeof routes]);
    }

    const dynamicRoutes = ['/blog', '/work'] as const;
    for (const route of dynamicRoutes) {
        if (pathname.startsWith(route) && routes[route]) {
            return true;
        }
    }

    return false;
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
    const pathname = usePathname();
    const isRouteEnabled = checkRouteEnabled(pathname);
    const isPasswordRequired = Boolean(pathname && protectedRoutes[pathname as keyof typeof protectedRoutes]);

    const [password, setPassword] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const [authLoading, setAuthLoading] = useState(isPasswordRequired);

    useEffect(() => {
        if (!isRouteEnabled || !isPasswordRequired) {
            setAuthLoading(false);
            setIsAuthenticated(false);
            return;
        }

        let cancelled = false;
        const checkAuth = async () => {
            setAuthLoading(true);
            try {
                const response = await fetch('/api/check-auth');
                if (!cancelled && response.ok) {
                    setIsAuthenticated(true);
                }
            } finally {
                if (!cancelled) {
                    setAuthLoading(false);
                }
            }
        };

        checkAuth();
        return () => {
            cancelled = true;
        };
    }, [pathname, isRouteEnabled, isPasswordRequired]);

    const handlePasswordSubmit = async () => {
        const response = await fetch('/api/authenticate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password }),
        });

        if (response.ok) {
            setIsAuthenticated(true);
            setError(undefined);
        } else {
            setError('Incorrect password');
        }
    };

    if (!isRouteEnabled) {
        return <NotFound />;
    }

    if (isPasswordRequired && authLoading) {
        return (
        <Flex fillWidth paddingY="128" justifyContent="center">
            <Spinner />
        </Flex>
        );
    }

    if (isPasswordRequired && !isAuthenticated) {
        return (
        <Flex
            fillWidth paddingY="128" maxWidth={24} gap="24"
            justifyContent="center" direction="column" alignItems="center">
            <Heading align="center" wrap="balance">
                This page is password protected
            </Heading>
            <Input
                id="password"
                type="password"
                label="Enter password"
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value);
                    setError(undefined);
                }}
                error={error}/>
            <Button onClick={handlePasswordSubmit} size="l">
                Submit
            </Button>
        </Flex>
        );
    }

    return <>{children}</>;
};

export { RouteGuard };