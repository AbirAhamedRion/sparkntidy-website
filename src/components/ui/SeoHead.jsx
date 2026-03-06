import React, { useEffect, memo } from 'react';

/**
 * Enhanced SEO Head Component
 * - Manages Document Titles
 * - Manages Meta Descriptions
 * - Injects LocalBusiness Schema
 * - Injects Breadcrumb Schema (New)
 */
const SeoHead = memo(({ title, description, schema, path = "" }) => {
    useEffect(() => {
        // 1. Update Document Title
        document.title = title || "SparkNtidy | Sydney Cleaning Services";

        // 2. Update Meta Description
        let metaDescription = document.querySelector("meta[name='description']");
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.setAttribute('name', 'description');
            document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', description || "Professional house, bond, and office cleaning in Sydney. 100% Satisfaction Guarantee.");

        // 3. Create Breadcrumb Schema based on current path
        const breadcrumbSchema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://sparkntidy.com/"
                }
            ]
        };

        if (path && path !== "home") {
            breadcrumbSchema.itemListElement.push({
                "@type": "ListItem",
                "position": 2,
                "name": path.charAt(0).toUpperCase() + path.slice(1),
                "item": `https://sparkntidy.com/${path}`
            });
        }

        // 4. Inject Scripts
        const injectSchema = (id, data) => {
            let script = document.getElementById(id);
            if (!script) {
                script = document.createElement('script');
                script.id = id;
                script.type = 'application/ld+json';
                document.head.appendChild(script);
            }
            script.text = JSON.stringify(data);
        };

        // Inject the provided LocalBusiness schema
        if (schema) injectSchema('seo-schema-business', schema);

        // Inject the Breadcrumb schema
        injectSchema('seo-schema-breadcrumbs', breadcrumbSchema);

    }, [title, description, schema, path]);

    return null;
});

SeoHead.displayName = 'SeoHead';
export default SeoHead;