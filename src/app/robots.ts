import { baseURL } from '@/app/resources'

export default function robots() {
    const origin = baseURL.startsWith('http') ? baseURL : `https://${baseURL}`;
    return {
        rules: [
            {
                userAgent: '*',
            },
        ],
        sitemap: `${origin}/sitemap.xml`,
    }
}