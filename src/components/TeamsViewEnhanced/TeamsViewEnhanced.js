import React, { useState, useEffect } from 'react';
import { Theme } from '@twilio-paste/core/theme';
import TaskSearchBar from '../TaskSearchBar';
import TaskSearchResults from '../TaskSearchResults';
import TaskQueryService from '../../services/TaskQueryService';

const TeamsViewEnhanced = ({ children, manager }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [matchingTasks, setMatchingTasks] = useState([]);
  const [taskQueryService] = useState(() => new TaskQueryService(manager));
  const [isInitialized, setIsInitialized] = useState(false);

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

  return (
    <Theme.Provider theme="default">
      <>
        <TaskSearchBar onSearchChange={handleSearchChange} />
        {searchTerm && (
          <TaskSearchResults tasks={matchingTasks} manager={manager} />
        )}
        {children}
      </>
    </Theme.Provider>
  );
};

export default TeamsViewEnhanced;
