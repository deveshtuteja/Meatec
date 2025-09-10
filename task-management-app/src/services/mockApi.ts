import type { Task, User } from '../types';

export class MockAPIService {
  private static MOCK_USER = { id: '1', username: 'test' };
  private static MOCK_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock.token';
  
  private static delay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private static getStoredTasks(): Task[] {
    const stored = localStorage.getItem('mockTasks');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        title: 'Setup Development Environment',
        description: 'Install Node.js, VS Code, and necessary extensions',
        status: 'completed' as const,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: '2',
        title: 'Design UI Components',
        description: 'Create wireframes and design system for the application',
        status: 'in-progress' as const,
        createdAt: new Date(Date.now() - 43200000).toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        title: 'Implement Authentication',
        description: 'Add login/logout functionality with JWT simulation',
        status: 'todo' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }

  private static storeTasks(tasks: Task[]): void {
    localStorage.setItem('mockTasks', JSON.stringify(tasks));
  }

  static async login(username: string, password: string): Promise<User> {
    await this.delay();
    
    if (username === 'test' && password === 'test123') {
      const user = {
        ...this.MOCK_USER,
        token: this.MOCK_TOKEN
      };
      localStorage.setItem('mockAuthToken', this.MOCK_TOKEN);
      return user;
    }
    
    throw new Error('Invalid credentials');
  }

  static async getTasks(): Promise<Task[]> {
    await this.delay(300);
    
    const token = localStorage.getItem('mockAuthToken');
    if (!token) throw new Error('Unauthorized');
    
    return this.getStoredTasks();
  }

  static async createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    await this.delay();
    
    const token = localStorage.getItem('mockAuthToken');
    if (!token) throw new Error('Unauthorized');
    
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const tasks = this.getStoredTasks();
    tasks.push(newTask);
    this.storeTasks(tasks);
    
    return newTask;
  }

  static async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    await this.delay();
    
    const token = localStorage.getItem('mockAuthToken');
    if (!token) throw new Error('Unauthorized');
    
    const tasks = this.getStoredTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) throw new Error('Task not found');
    
    const updatedTask = {
      ...tasks[taskIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    tasks[taskIndex] = updatedTask;
    this.storeTasks(tasks);
    
    return updatedTask;
  }

  static async deleteTask(id: string): Promise<void> {
    await this.delay();
    
    const token = localStorage.getItem('mockAuthToken');
    if (!token) throw new Error('Unauthorized');
    
    const tasks = this.getStoredTasks();
    const filteredTasks = tasks.filter(t => t.id !== id);
    this.storeTasks(filteredTasks);
  }

  static logout(): void {
    localStorage.removeItem('mockAuthToken');
  }

  static isAuthenticated(): boolean {
    return !!localStorage.getItem('mockAuthToken');
  }
}