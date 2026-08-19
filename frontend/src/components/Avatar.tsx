import { User } from '@/lib/types';

const GRADIENTS = [
  'from-fuchsia-500 to-indigo-600',
  'from-orange-400 to-pink-500',
  'from-emerald-400 to-cyan-600',
  'from-amber-400 to-red-500',
  'from-sky-400 to-violet-600',
];

function gradientFor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

export default function Avatar({
  user,
  size = 28,
}: {
  user: Pick<User, 'fullName' | 'avatarUrl'> | null | undefined;
  size?: number;
}) {
  const name = user?.fullName || '?';
  const initial = name.charAt(0).toUpperCase();

  if (user?.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.avatarUrl}
        alt={name}
        style={{ width: size, height: size }}
        className="rounded-full object-cover"
      />
    );
  }

  return (
    <div
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      className={`rounded-full bg-gradient-to-br ${gradientFor(name)} text-white flex items-center justify-center font-semibold shrink-0`}
    >
      {initial}
    </div>
  );
}
