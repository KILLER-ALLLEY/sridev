import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// Sanity CMS is disabled — using hardcoded fallback data.
// Use a valid-format dummy projectId to avoid validation errors at import time.
const DUMMY_PROJECT_ID = 'disabled0';

export const sanityClient = createClient({
    projectId: DUMMY_PROJECT_ID,
    dataset: 'production',
    useCdn: true,
    apiVersion: '2024-03-01',
});

const builder = createImageUrlBuilder(sanityClient);

export const urlFor = (source) => builder.image(source);

export const getProxyUrl = (imageBuilder) => {
    if (!imageBuilder) return null;
    const url = imageBuilder.url();
    if (url && typeof window !== 'undefined') {
        return url.replace('https://cdn.sanity.io', '/sanity-cdn');
    }
    return url;
};
