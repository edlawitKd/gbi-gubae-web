import React, { useState } from 'react'
import UserCard from '../components/UserCard'
import { SearchIcon,Users} from 'lucide-react'
import { users as allUsers } from '../datas/User' 
import BottomNav from '../components/BottomNav'

const MembersPage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredUsers = allUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sortedUsers = [...filteredUsers].sort((a, b) =>
    a.name.localeCompare(b.name)
  )

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-center">
        <img
          src="src\Images\IMG_5216.JPG"
          alt="Church Logo"
          className="h-24 w-24 rounded-full border-4 border-[#f7c600] shadow-md transition-transform duration-300 hover:rotate-2"
        />
      </div>
        <h2 className="text-xl font-semibold text-[#710020] my-4 flex items-center justify-center gap-2">
        <Users className="w-5 h-5" />
        ግቢ ጉባእ አባላት
      </h2>
        {/* Search */}
        <div className="mb-6">
          <div className="flex items-center relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <SearchIcon size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search a member"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#800020]"
            />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button className="bg-[#800020] text-white px-4 py-2 rounded-full">
            All Members
          </button>
        </div>

        {/* Members List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedUsers.length > 0 ? (
            sortedUsers.map((user) => <UserCard key={user.id} user={user} />)
          ) : (
            <div className="col-span-2 text-center py-8">
              <p className="text-gray-600">No members found</p>
            </div>
          )}
        </div>
        <BottomNav />
      </div>
  )
}

export default MembersPage
