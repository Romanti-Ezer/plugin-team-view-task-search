import React, { useState, useCallback } from 'react';
import { Box } from '@twilio-paste/core/box';
import { Input } from '@twilio-paste/core/input';
import { Label } from '@twilio-paste/core/label';
import { SearchIcon } from '@twilio-paste/icons/esm/SearchIcon';
import { debounce } from 'lodash';

const TaskSearchBar = ({ onSearchChange }) => {
  const [searchValue, setSearchValue] = useState('');

  // Debounce search to avoid excessive queries
  const debouncedSearch = useCallback(
    debounce((value) => {
      if (onSearchChange) {
        onSearchChange(value);
      }
    }, 500),
    [onSearchChange]
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setSearchValue('');
    if (onSearchChange) {
      onSearchChange('');
    }
  };

  return (
    <Box
      padding="space90"
      backgroundColor="colorBackgroundBody"
      borderBottomStyle="solid"
      borderBottomWidth="borderWidth10"
      borderBottomColor="colorBorderWeaker"
      maxWidth="size40"
    >
      <Label htmlFor="task-search-input">Search Tasks</Label>
      <Input
        id="task-search-input"
        name="task-search"
        type="search"
        placeholder="Name, Email or Phone"
        value={searchValue}
        onChange={handleSearchChange}
        insertBefore={<SearchIcon decorative />}
      />
    </Box>
  );
};

export default TaskSearchBar;
