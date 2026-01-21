'use client';

interface User {
  id: number;
  email: string;
  name: string | null;
  role: string;
  photo: string | null;
  phone_number: string | null;
  profession: string | null;
  age: number | null;
  gender: string | null;
  created_at: string;
}

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="bg-zinc-800 rounded-xl overflow-hidden border border-zinc-700 h-full">
      {/* Photo */}
      <div className="relative h-64 overflow-hidden">
        {user.photo ? (
          <img
            src={user.photo.startsWith('/') ? user.photo : `/${user.photo}`}
            alt={user.name || user.email}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-zinc-700 flex items-center justify-center">
            <div className="text-6xl text-zinc-400">
              {user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()}
            </div>
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="p-6 bg-zinc-800">
        <div className="space-y-2">
          {/* Role first, then badge */}
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white lowercase">
              {user.role || 'user'}
            </h3>
            {user.role && user.role !== 'admin' && (
              <span className={`px-2 py-1 text-xs font-semibold rounded ${
                user.role === 'platinum' ? 'bg-blue-600 text-white' :
                user.role === 'gold' ? 'bg-yellow-500 text-white' :
                'bg-zinc-600 text-white'
              }`}>
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </span>
            )}
          </div>
          
          {/* Email */}
          <p className="text-sm text-zinc-400">
            {user.email}
          </p>
          
          {/* Age, Gender, Phone */}
          <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
            {user.age && (
              <span>Age: {user.age}</span>
            )}
            {user.gender && (
              <span>• {user.gender}</span>
            )}
            {user.phone_number && (
              <span>• {user.phone_number}</span>
            )}
          </div>
          
          {/* View Profile Button */}
          <button className="mt-4 w-full px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
            <span>View Profile</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
