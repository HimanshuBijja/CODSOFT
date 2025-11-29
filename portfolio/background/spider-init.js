// Initialize Spider Web Background
(function() {
    'use strict';
    
    // Wait for DOM to be fully loaded
    function initSpiderBackground() {
        // Find the hero section or create a background container
        const hero = document.querySelector('.hero');
        
        if (!hero) {
            console.warn('Hero section not found for spider background');
            return;
        }
        
        // Add spider background class
        hero.classList.add('spider-background');
        
        // Create a wrapper for existing hero content
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.position = 'relative';
            heroContent.style.zIndex = '20';
        }
        
        // Initialize the spider animation
        if (typeof SpiderBackground !== 'undefined') {
            // Use the hero section's ID or create one
            if (!hero.id) {
                hero.id = 'spider-hero';
            }
            
            const spider = new SpiderBackground(hero.id);
            
            // Store instance for cleanup if needed
            window.spiderBackgroundInstance = spider;
            
            console.log('Spider background initialized successfully');
        } else {
            console.error('SpiderBackground class not found. Make sure spider.js is loaded.');
        }
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSpiderBackground);
    } else {
        // DOM is already ready
        initSpiderBackground();
    }
    
    // Re-initialize on page navigation (for SPAs)
    window.addEventListener('load', function() {
        if (!window.spiderBackgroundInstance) {
            initSpiderBackground();
        }
    });
})();
