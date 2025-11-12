/**
 * Example configuration for customizing the Teams View Task Search plugin
 *
 * This file demonstrates how to customize various aspects of the plugin behavior
 */

export const PLUGIN_CONFIG = {
  // Search configuration
  search: {
    // Debounce time in milliseconds (default: 500)
    debounceMs: 500,

    // Minimum characters required to trigger search (set to 0 for no minimum)
    minSearchLength: 0,

    // Enable case-sensitive search
    caseSensitive: false,
  },

  // Visual configuration for worker highlighting
  visual: {
    // Highlighting colors for matching workers
    matchingWorker: {
      backgroundColor: '#E1F5FE',
      borderColor: '#0263E0',
      borderWidth: '2px',
      opacity: '1',
    },

    // Styling for non-matching workers
    nonMatchingWorker: {
      backgroundColor: 'transparent',
      borderColor: 'none',
      borderWidth: '0',
      opacity: '0.4',
    },
  },

  // Task attribute paths to search
  // Add or remove attributes based on your task structure
  searchAttributes: [
    'attributes.name', // Customer name
    'attributes.email', // Customer email
    'attributes.from', // Customer phone/identifier
    'attributes.customers.name', // Nested customer name
    'attributes.customers.email', // Nested customer email

    // Add your custom attributes here
    // Example:
    // 'attributes.customer_phone',
    // 'attributes.customer_id',
  ],

  // UI Text (for localization)
  strings: {
    searchLabel: 'Search Tasks by Customer Name or Email',
    searchPlaceholder: 'Search for customer name or email...',
    noResultsMessage: 'No workers found with tasks matching',
    resultsFoundMessage: 'Found {count} worker(s) with tasks matching',
  },
};

export default PLUGIN_CONFIG;
