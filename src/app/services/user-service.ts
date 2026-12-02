import { Service } from '@angular/core';

@Service()
export class UserService {
    userList() {
    // Implementation for fetching user list
    return [
      { id: 1, name: 'Deepak Thakur', age: 27, email: 'deepak@test.com', city: 'Bangalore' },
      { id: 2, name: 'John Doe', age: 30, email: 'john@test.com', city: 'New York' },
      { id: 3, name: 'Jane Smith', age: 25, email: 'jane@test.com', city: 'Los Angeles' },
      { id: 4, name: 'Alice Johnson', age: 28, email: 'alice@test.com', city: 'Chicago' },
      { id: 5, name: 'Bob Brown', age: 35, email: 'bob@test.com', city: 'Houston' },
    ];
  }
}
