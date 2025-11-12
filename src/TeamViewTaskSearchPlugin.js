import React from 'react';
import { FlexPlugin } from '@twilio/flex-plugin';
import TeamsViewEnhanced from './components/TeamsViewEnhanced';

const PLUGIN_NAME = 'TeamViewTaskSearchPlugin';

export default class TeamViewTaskSearchPlugin extends FlexPlugin {
  constructor() {
    super(PLUGIN_NAME);
  }

  /**
   * This code is run when your plugin is being started
   * Use this to modify any UI components or attach to the actions framework
   *
   * @param flex { typeof import('@twilio/flex-ui') }
   */
  async init(flex, manager) {
    // Add search button to TeamsView without affecting layout
    flex.TeamsView.Content.add(
      <TeamsViewEnhanced manager={manager} key="teams-view-enhanced" />,
      {
        sortOrder: -1,
        align: 'start',
      }
    );

    console.log('[TeamViewTaskSearchPlugin] Plugin initialized successfully');
  }
}
