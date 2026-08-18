import { useEffect, useState } from 'react';

type User = {
  id: number;
  name: string;
  email: string;
};

const UserList: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Doe', email: 'jane@example.com' },
  { id: 3, name: 'Bob Smith', email: 'bob@example.com' },
];

const NewUser: User = {
  id: 4,
  name: 'Alice Johnson',
  email: 'alice@example.com',
};

export default function App() {
  const [users, setUsers] = useState(UserList);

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

function UserCard(props: User) {
  return (
    <div className="flex flex-col gap-2 bg-gray-200 rounded-md max-w-sm">
      <p>{props.id}</p>
      <h2 className="text-lg font-bold">{props.name}</h2>
      <p className="text-gray-600">{props.email}</p>
    </div>
  );
}

//props not changable
