import type { User } from '@/types';

export type UserCardProps = User;

export function UserCard(props: UserCardProps) {
  return (
    <div className="flex flex-col gap-2 bg-gray-200 rounded-md max-w-sm">
      <p>{props.id}</p>
      <h2 className="text-lg font-bold">{props.name}</h2>
      <p className="text-gray-600">{props.email}</p>
    </div>
  );
}
