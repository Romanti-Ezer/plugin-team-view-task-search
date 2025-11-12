import React from 'react';
import { Actions } from '@twilio/flex-ui';
import { Box } from '@twilio-paste/core/box';
import { Card } from '@twilio-paste/core/card';
import { Heading } from '@twilio-paste/core/heading';
import { Text } from '@twilio-paste/core/text';
import { Stack } from '@twilio-paste/core/stack';

const TaskSearchResults = ({ tasks }) => {
  if (!tasks) {
    return null;
  }

  const handleTaskClick = (task) => {
    console.log('[TaskSearchResults] Task clicked:', task);

    try {
      console.log(
        '[TaskSearchResults] Selecting task:',
        task.accepted_reservation_sid
      );
      Actions.invokeAction('SelectTaskInSupervisor', {
        sid: task.accepted_reservation_sid,
      });
    } catch (error) {
      console.error(
        '[TaskSearchResults] SelectTaskInSupervisor failed:',
        error
      );
    }
  };

  return (
    <Box
      padding="space90"
      backgroundColor="colorBackgroundBody"
      borderBottomStyle="solid"
      borderBottomWidth="borderWidth10"
      borderBottomColor="colorBorderWeaker"
      maxHeight="300px"
      overflowY="auto"
    >
      <Box marginBottom="space30">
        <Heading as="h3" variant="heading40">
          Found {tasks.length} matching task{tasks.length !== 1 ? 's' : ''}
        </Heading>
      </Box>

      <Stack orientation="vertical" spacing="space30">
        {tasks.map((task) => {
          const attrs = task.attributes || {};
          const customerName = attrs.name || attrs.customers?.name;
          const customerPhone =
            attrs.from ||
            attrs.phone ||
            attrs.customer_phone ||
            attrs.customers?.phone;

          return (
            <Box
              key={task.task_sid}
              cursor="pointer"
              onClick={() => handleTaskClick(task)}
            >
              <Card padding="space40">
                <Stack orientation="vertical" spacing="space20">
                  <Text as="div" fontSize="fontSize20" color="colorTextWeak">
                    Task: {task.task_sid}
                  </Text>
                  {customerName && (
                    <Text as="div" fontWeight="fontWeightBold">
                      {customerName}
                    </Text>
                  )}
                  {customerPhone && (
                    <Text as="div" fontSize="fontSize30">
                      {customerPhone}
                    </Text>
                  )}
                </Stack>
              </Card>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
};

export default TaskSearchResults;
