/**
 * Service for querying tasks
 * This allows searching task attributes (customer name, email, phone, etc.)
 */

class TaskQueryService {
  constructor(manager) {
    this.manager = manager;
    this.insightsClient = null;
  }

  async initialize() {
    try {
      this.insightsClient = this.manager.insightsClient;
      console.log('[TaskQueryService] Service initialized successfully');
      return true;
    } catch (error) {
      console.error('[TaskQueryService] Failed to initialize:', error);
      return true;
    }
  }

  async searchTasks(searchTerm) {
    if (!searchTerm || searchTerm.trim() === '') {
      return [];
    }

    try {
      const searchTermLower = searchTerm.toLowerCase();
      const tasks = await this.queryActiveTasks(searchTermLower);
      return tasks;
    } catch (error) {
      console.error('[TaskQueryService] Error searching tasks:', error);
      return [];
    }
  }

  async queryActiveTasks(searchTerm) {
    try {
      // Use InsightsClient instantQuery to get all active tasks efficiently
      console.log('[TaskQueryService] Querying all tasks via instantQuery');

      const query = await this.insightsClient.instantQuery('tr-task');

      // Search for all tasks first (empty query or wildcard)
      const queryExpression = '';

      const results = await new Promise((resolve, reject) => {
        try {
          query.once('searchResult', (result) => {
            console.log('[TaskQueryService] Raw search result:', result);
            resolve(result);
          });
          query.search(queryExpression);
        } catch (e) {
          reject(e);
        }
      });

      console.log(
        '[TaskQueryService] Total tasks from instantQuery:',
        Object.keys(results || {}).length
      );
      console.log('[TaskQueryService] Results object:', results);

      if (!results || Object.keys(results).length === 0) {
        return [];
      }

      // Convert result object to array and filter by customer attributes
      const allTasks = Object.values(results);
      console.log('[TaskQueryService] All tasks as array:', allTasks);

      const matchingTasks = allTasks.filter((task) => {
        const attributes = task.attributes || {};

        if (
          attributes.name &&
          attributes.name.toLowerCase().includes(searchTerm)
        )
          return true;
        if (
          attributes.email &&
          attributes.email.toLowerCase().includes(searchTerm)
        )
          return true;
        if (
          attributes.from &&
          String(attributes.from).toLowerCase().includes(searchTerm)
        )
          return true;
        if (
          attributes.phone &&
          String(attributes.phone).toLowerCase().includes(searchTerm)
        )
          return true;
        if (
          attributes.customer_phone &&
          String(attributes.customer_phone).toLowerCase().includes(searchTerm)
        )
          return true;

        if (attributes.customers) {
          const customer = attributes.customers;
          if (
            (customer.name &&
              customer.name.toLowerCase().includes(searchTerm)) ||
            (customer.email &&
              customer.email.toLowerCase().includes(searchTerm)) ||
            (customer.phone &&
              String(customer.phone).toLowerCase().includes(searchTerm))
          ) {
            return true;
          }
        }

        return false;
      });

      // Map to include worker information
      const tasksWithWorkers = matchingTasks.map((task) => ({
        taskSid: task.task_sid || task.sid,
        workerSid: task.worker_sid || task.workerSid,
        attributes: task.attributes,
        status: task.assignment_status || task.status,
        taskChannelUniqueName:
          task.task_channel_unique_name || task.taskChannelUniqueName,
      }));

      console.log(
        '[TaskQueryService] Found matching tasks:',
        tasksWithWorkers.length,
        tasksWithWorkers
      );
      return tasksWithWorkers;
    } catch (error) {
      console.error('[TaskQueryService] Error querying tasks:', error);
      return [];
    }
  }

  getWorkerSidsFromTasks(tasks) {
    const workerSids = tasks
      .map((task) => task.workerSid)
      .filter((workerSid) => workerSid);

    return [...new Set(workerSids)];
  }

  cleanup() {
    // No cleanup needed
  }
}

export default TaskQueryService;
