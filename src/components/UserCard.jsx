import React from 'react'
import { Link } from 'react-router-dom'

const UserCard = ({ user, compact = false }) => {
  if (compact) {
    return (
      <Link to={`/profile/${user.id}`} className="block">
        <div className="flex items-center p-3 rounded-lg hover:bg-gray-100 transition-colors">
          <img
            src={user.profilePicture}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover mr-3"
          />
          <div>
            <h3 className="font-medium text-gray-900">{user.name}</h3>
            <p className="text-sm text-gray-500">@{user.username}</p>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center">
              <img
                src={user.profilePicture}
                alt={user.name}
                className="w-14 h-14 rounded-full object-cover mr-3"
              />
              <div>
                <h3 className="font-medium text-lg text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-500">@{user.username}</p>
              </div>
            </div>
          </div>
          {user.bio && (
            <p className="mt-3 text-gray-700 text-sm">{user.bio}</p>
          )}
        </div>
    </div>
  )
}

export default UserCard
