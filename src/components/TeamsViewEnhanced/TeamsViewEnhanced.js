import React, { useState, useEffect } from 'react';
import { Theme } from '@twilio-paste/core/theme';
import {
  SideModal,
  SideModalContainer,
  SideModalButton,
  SideModalHeader,
  SideModalHeading,
  SideModalBody,
  useSideModalState,
} from '@twilio-paste/core/side-modal';
import { Box } from '@twilio-paste/core/box';
import TaskSearchBar from '../TaskSearchBar';
import TaskSearchResults from '../TaskSearchResults';
import TaskQueryService from '../../services/TaskQueryService';

const TeamsViewEnhanced = ({ manager }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [matchingTasks, setMatchingTasks] = useState([]);
  const [taskQueryService] = useState(() => new TaskQueryService(manager));
  const [isInitialized, setIsInitialized] = useState(false);
  const sideModalState = useSideModalState();

  // Initialize the task query service
  useEffect(() => {
    const init = async () => {
      const success = await taskQueryService.initialize();
      setIsInitialized(success);
    };
    init();

    return () => {
      taskQueryService.cleanup();
    };
  }, [taskQueryService]);

  // Handle search changes
  const handleSearchChange = async (value) => {
    setSearchTerm(value);

    if (!value || value.trim() === '') {
      setMatchingTasks([]);
      return;
    }

    try {
      // Search for tasks matching the criteria
      const tasks = await taskQueryService.searchTasks(value);
      setMatchingTasks(tasks);

      console.log(
        `[TeamsViewEnhanced] Found ${tasks.length} matching tasks`,
        tasks
      );
    } catch (error) {
      console.error('[TeamsViewEnhanced] Error during search:', error);
    }
  };

  const handleTaskSelect = () => {
    // Close modal when a task is selected
    sideModalState.hide();
    setSearchTerm('');
    setMatchingTasks([]);
  };

  return (
    <Theme.Provider theme="default">
      <Box position="absolute" top="space90" right="space90">
        <SideModalContainer state={sideModalState}>
          <SideModalButton variant="primary">Search Tasks</SideModalButton>
          <SideModal aria-label="Task Search">
            <SideModalHeader>
              <SideModalHeading>Search Tasks</SideModalHeading>
            </SideModalHeader>
            <SideModalBody>
              <TaskSearchBar onSearchChange={handleSearchChange} />
              {searchTerm && matchingTasks.length > 0 && (
                <Box marginTop="space60">
                  <TaskSearchResults
                    tasks={matchingTasks}
                    manager={manager}
                    onTaskSelect={handleTaskSelect}
                  />
                </Box>
              )}
            </SideModalBody>
          </SideModal>
        </SideModalContainer>
      </Box>
    </Theme.Provider>
  );
};

export default TeamsViewEnhanced;
