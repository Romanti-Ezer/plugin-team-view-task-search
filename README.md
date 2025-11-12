# Teams View Task Search Plugin

**⚠️ DISCLAIMER: This is sample code and a Type-B deliverable. It is provided as-is for reference and customization purposes. This code should be tested thoroughly in a development environment before being deployed to production.**

## Overview

This Twilio Flex plugin enhances the Teams View by adding the ability to search for agents based on their active tasks' customer attributes (name, email, phone). This is particularly useful for supervisors monitoring large teams who need to quickly locate which agent is handling a specific customer.

## Features

- **Custom Search Bar**: Adds a search input above the existing Teams View using Twilio Paste components for consistent UI/UX
- **Task Attribute Search**: Searches through active tasks for customer name, email, or phone number
- **Visual Worker Filtering**: Highlights workers with matching tasks and dims others for easy identification
- **Real-time Search**: Debounced search with immediate visual feedback
- **Bilingual Support**: Addresses the Portuguese customer requirement: "pesquisar pelo cliente pela tela de equipes"

## How It Works

1. **Search Input**: A Twilio Paste search input is rendered at the top of the Teams View
2. **Task Querying**: When a supervisor types in the search box, the plugin queries all active tasks in the workspace
3. **Attribute Matching**: Tasks are filtered by checking customer attributes:
   - `attributes.name` - Customer name
   - `attributes.email` - Customer email
   - `attributes.from` - Customer phone/identifier
   - `attributes.customers.*` - Nested customer object
4. **Worker Highlighting**: Workers handling matching tasks are highlighted with a blue border and background, while others are dimmed
5. **Independent Search**: This search is independent of the built-in worker search, allowing supervisors to search by customer attributes while the worker search continues to function for agent attributes

## Technical Implementation

### Components

- **TaskSearchBar**: Twilio Paste-based search input with debouncing
- **TeamsViewEnhanced**: Wrapper component that integrates the search bar into Teams View
- **TaskQueryService**: Service class for querying tasks and extracting worker information

### Architecture

```
TeamsView (Flex Native)
└── TeamsViewEnhanced (Wrapper)
    ├── TaskSearchBar (Custom Search)
    └── Original TeamsView Content
```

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

The plugin searches the following task attributes by default. To add or modify searched attributes, edit `/src/services/TaskQueryService.js`:

```javascript
// Example: Add search for customer phone
if (
  attributes.customerPhone &&
  attributes.customerPhone.toLowerCase().includes(searchTerm)
) {
  return true;
}
```

### Customizing Visual Highlighting

To change the highlighting style, modify the `applyWorkerFilter` function in `/src/components/TeamsViewEnhanced/TeamsViewEnhanced.js`:

```javascript
// Customize highlight color
card.style.backgroundColor = '#YOUR_COLOR';
card.style.border = '2px solid #YOUR_BORDER_COLOR';
```

## Limitations & Considerations

1. **Client-Side Querying**: This implementation queries tasks from the Flex Redux store (client-side), which means it only searches tasks visible to the current supervisor. For enterprise deployments with many tasks, consider implementing a server-side search using TaskRouter APIs.

2. **Live Query Note**: While the initial requirement mentioned Twilio Sync Live Query, this implementation uses client-side task filtering for simplicity and immediate availability. For real-time updates as tasks change, you could extend this to use Sync or TaskRouter events.

3. **Performance**: The search is debounced (500ms) to avoid excessive filtering. For very large teams (100+ agents), consider adding pagination or limiting search results.

4. **Attribute Structure**: Task attributes vary by channel and configuration. You may need to customize the search logic based on your specific attribute structure.
