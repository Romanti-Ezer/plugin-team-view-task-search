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
    // Add wrapper to TeamsView to include task search functionality
    flex.TeamsView.Content.addWrapper(
      (OriginalComponent) => (originalProps) => {
        return (
          <TeamsViewEnhanced manager={manager}>
            <OriginalComponent {...originalProps} />
          </TeamsViewEnhanced>
        );
      }
    );

    console.log('[TeamViewTaskSearchPlugin] Plugin initialized successfully');
  }
}
