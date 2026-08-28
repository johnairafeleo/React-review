import { useEffect, useState } from 'react';
import { UserCard } from './user-card';
import type { User } from '@/types';

const initialUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Doe', email: 'jane@example.com' },
  { id: 3, name: 'Bob Smith', email: 'bob@example.com' },
];

const NewUser: User = {
  id: 4,
  name: 'Alice Johnson',
  email: 'alice@example.com',
};

export default function UserList() {
  const [users, setUsers] = useState(initialUsers);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setUsers((prevUsers) => [...prevUsers, NewUser]);
    }, 10000);

    return () => clearTimeout(timeoutId);
  }, []);
  return (
    <div>
      <h1>Users Lists</h1>

      <div className="flex flex-col gap-4 px-10">
        {users.map((user) => (
          <UserCard key={user.id} {...user} />
        ))}
      </div>
    </div>
  );
}

//props not changable
