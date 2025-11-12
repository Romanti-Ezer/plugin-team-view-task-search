# Teams View Task Search Plugin

**⚠️ DISCLAIMER: This is sample code and a Type-B deliverable. It is provided as-is for reference and customization purposes. This code should be tested thoroughly in a development environment before being deployed to production.**

## Overview

This Twilio Flex plugin enhances the Teams View by adding the ability to search for active tasks based on customer attributes (name, email, phone). Supervisors can quickly find tasks by searching for customer information, and clicking on a task opens it in the supervisor monitoring panel.

## Features

- **Custom Search Bar**: Adds a search input at the top of Teams View using Twilio Paste components for consistent UI/UX
- **Task Attribute Search**: Searches through active tasks for customer name, email, or phone number
- **Task Results Display**: Shows matching tasks as clickable cards with customer information
- **Task Monitoring**: Click on any task card to open it in the supervisor monitoring panel
- **Real-time Search**: Debounced search (500ms) with immediate results
- **InsightsClient Integration**: Uses Twilio InsightsClient for efficient task querying

## How It Works

1. **Search Input**: A Twilio Paste search input is rendered at the top of the Teams View
2. **Task Querying**: When a supervisor types in the search box, the plugin uses InsightsClient `instantQuery` to search all active tasks
3. **Attribute Matching**: Tasks are filtered by checking customer attributes:
   - `attributes.name` - Customer name
   - `attributes.email` - Customer email
   - `attributes.from` - Customer phone number
   - `attributes.phone` - Customer phone
   - `attributes.customer_phone` - Alternative phone field
   - `attributes.customers.*` - Nested customer object (name, email, phone)
4. **Results Display**: Matching tasks are displayed as simple cards showing:
   - Task SID
   - Customer name (if available)
   - Customer phone number (if available)
5. **Task Selection**: Clicking a task card invokes `SelectTaskInSupervisor` action to open the task in the monitoring panel

## Technical Implementation

### Components

- **TaskSearchBar**: Twilio Paste-based search input with debouncing (500ms)
- **TaskSearchResults**: Displays matching tasks as clickable cards
- **TeamsViewEnhanced**: Wrapper component that integrates the search bar into Teams View
- **TaskQueryService**: Service class for querying tasks using InsightsClient

### Architecture

```
TeamsView (Flex Native)
└── TeamsViewEnhanced (Wrapper)
    ├── TaskSearchBar (Custom Search)
    ├── TaskSearchResults (Matching Tasks)
    └── Original TeamsView Content
```

### Key Technologies

- **Twilio Paste**: UI component library for consistent styling
- **InsightsClient**: For querying task data from Flex Insights
- **Flex Actions**: `SelectTaskInSupervisor` for task monitoring
- **React Hooks**: State management and lifecycle handling

## Setup

Make sure you have [Node.js](https://nodejs.org) as well as [`npm`](https://npmjs.com). We support Node >= 10.12 (and recommend the _even_ versions of Node). Afterwards, install the dependencies by running `npm install`:

```bash
cd plugin-team-view-task-search

# If you use npm
npm install
```

Next, please install the [Twilio CLI](https://www.twilio.com/docs/twilio-cli/quickstart) by running:

```bash
brew tap twilio/brew && brew install twilio
```

Finally, install the [Flex Plugin extension](https://github.com/twilio-labs/plugin-flex/tree/v1-beta) for the Twilio CLI:

```bash
twilio plugins:install @twilio-labs/plugin-flex
```

## Development

Run `twilio flex:plugins --help` to see all the commands we currently support. For further details on Flex Plugins refer to our documentation on the [Twilio Docs](https://www.twilio.com/docs/flex/developer/plugins/cli) page.

Run the plugin locally:

```bash
twilio flex:plugins:start
```

### Deployment

Deploy to your Flex instance:

```bash
twilio flex:plugins:deploy --changelog "Initial deployment of task search plugin"
```

Release the plugin:

```bash
twilio flex:plugins:release --plugin plugin-team-view-task-search@0.0.0 --name "Task Search Release" --description "Enables searching tasks by customer attributes"
```

## Configuration

### Customizing Search Attributes

The plugin searches the following task attributes by default. To add or modify searched attributes, edit `/src/services/TaskQueryService.js` in the `queryActiveTasks` method:

```javascript
// Example: Add search for additional custom attribute
if (
  attributes.customerId &&
  String(attributes.customerId).toLowerCase().includes(searchTerm)
) {
  return true;
}
```

### Customizing Task Card Display

To change what information is displayed in the task cards, modify `/src/components/TaskSearchResults/TaskSearchResults.js`:

```javascript
// Customize displayed fields
const customerName = attrs.name || attrs.customers?.name;
const customerContact = attrs.from || attrs.email || attrs.phone;
```

### Query Parameters

The InsightsClient query can be customized in `/src/services/TaskQueryService.js`:

```javascript
const query = await this.insightsClient.instantQuery('tr-task');
// Add filters or modify query expression as needed
const queryExpression = ''; // Empty returns all tasks
```

## Limitations & Considerations

1. **InsightsClient Query**: This implementation uses Twilio InsightsClient with an empty query expression to retrieve all active tasks. The query returns tasks from the Insights index, which may have slight delays compared to real-time TaskRouter state.

2. **Task Selection**: The plugin uses the `SelectTaskInSupervisor` Flex action to open tasks. This requires the task to be in the supervisor's visible workspace.

3. **Performance**: The search is debounced (500ms) to avoid excessive queries. For very large contact centers with thousands of simultaneous tasks, consider adding pagination or result limits.

4. **Attribute Structure**: Task attributes vary by channel and configuration. You may need to customize the search logic in `TaskQueryService.js` based on your specific attribute structure.

5. **UI Layout**: The search bar appears at the top of the Teams View but maintains its own container. The original Teams View content displays below the search section.
