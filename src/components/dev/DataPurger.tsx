/**
 * DataPurger - Emergency Data Cleanup Utility
 * 
 * ☢️ PHASE 8: Clean Slate Protocol ☢️
 * 
 * This component runs once on mount to purge all corrupt zombie data
 * from localStorage and sessionStorage. This fixes crash loops caused
 * by stale/corrupt cached data with empty IDs or broken URLs.
 * 
 * IMPORTANT: Remove this component after data has been purged!
 */

'use client';

import { useEffect, useState } from 'react';

export function DataPurger() {
    const [purged, setPurged] = useState(false);

    useEffect(() => {
        // Only run once
        if (purged) return;

        console.warn('☢️ EXECUTING DATA PURGE ☢️');
        console.warn('Clearing localStorage and sessionStorage to fix zombie data...');

        try {
            // Count items before purge
            const localStorageCount = localStorage.length;
            const sessionStorageCount = sessionStorage.length;

            // Purge everything
            localStorage.clear();
            sessionStorage.clear();

            console.log(`✅ Purged ${localStorageCount} localStorage items`);
            console.log(`✅ Purged ${sessionStorageCount} sessionStorage items`);
            console.log('✅ Data purge complete. Refresh the page if issues persist.');

            setPurged(true);
        } catch (error) {
            console.error('❌ Data purge failed:', error);
        }
    }, [purged]);

    // Render nothing - this is a utility component
    return null;
}
