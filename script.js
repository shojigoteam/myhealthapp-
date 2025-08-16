/**
 * My Health Dashboard - Main JavaScript File
 * Handles all interactive functionality for the health dashboard
 */

// ===== CONFIGURATION =====
const CONFIG = {
    healthScoreUpdateInterval: 30000, // 30 seconds
    animationDuration: 150,
    fadeAnimationDuration: 600
};

// Section name mappings for navigation
const SECTION_NAMES = {
    'medications': 'Medications',
    'allergies': 'Allergies', 
    'problems': 'Health Problems',
    'results': 'Test Results',
    'immunizations': 'Immunizations',
    'notes': 'Health Notes',
    'care-plan': 'Care Plan',
    'surveys': 'Health Surveys',
    'records': 'Health Records'
};

// ===== SECTION INTERACTION FUNCTIONALITY =====
/**
 * Handles navigation to different health sections
 * @param {string} sectionName - The section identifier to navigate to
 */
function showSection(sectionName) {
    // Log navigation for debugging/analytics
    console.log(`Navigating to ${SECTION_NAMES[sectionName]} section`);
    
    // Provide visual feedback when section is clicked
    addClickFeedback();
    
    // In a real application, this would:
    // 1. Update the URL/routing
    // 2. Load section-specific content
    // 3. Update navigation state
    // 4. Possibly make API calls to fetch data
}

/**
 * Adds visual feedback when cards are clicked
 */
function addClickFeedback() {
    const cards = document.querySelectorAll('.health-card, .action-btn');
    cards.forEach(card => {