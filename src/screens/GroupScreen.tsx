// @ts-nocheck
import { Plus, Search } from 'lucide-react';
import { Group } from '../App';

interface GroupsScreenProps {
  groups: Group[];
  onSelectGroup: (id: string) => void;
}

export function GroupsScreen({ groups, onSelectGroup }: GroupsScreenProps) {
  const activeGroups = groups.filter(g => g.yourBalance !== 0);
  const settledGroups = groups.filter(g => g.yourBalance === 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 pt-12 pb-6">
        <h1 className="text-gray-900 text-2xl mb-4">Groups</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search groups..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 placeholder-gray-400"
          />
        </div>
      </div>

      <div className="px-6 pt-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl p-4 text-white">
            <p className="text-purple-100 text-sm mb-1">Total Groups</p>
            <p className="text-3xl">{groups.length}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-4 text-white">
            <p className="text-green-100 text-sm mb-1">Active Groups</p>
            <p className="text-3xl">{activeGroups.length}</p>
          </div>
        </div>

        {/* Active Groups */}
        {activeGroups.length > 0 && (
          <div className="mb-6">
            <h3 className="text-gray-900 text-lg mb-3">Active Groups</h3>
            <div className="space-y-3">
              {activeGroups.map((group) => (
                <button
                  key={group.id}
                  onClick={() => onSelectGroup(group.id)}
                  className="w-full bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-gray-100 text-left"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`w-14 h-14 bg-gradient-to-br ${group.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                      {group.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-gray-900 text-lg truncate mb-1">{group.name}</h4>
                      <p className="text-gray-500 text-sm">{group.members.join(', ')}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      <p className="text-gray-500 text-xs mb-1">Total expenses</p>
                      <p className="text-gray-900">₹{group.totalExpenses.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-500 text-xs mb-1">Your balance</p>
                      <p className={`text-lg ${group.yourBalance > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {group.yourBalance > 0 ? '+' : ''}₹{group.yourBalance.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Settled Groups */}
        {settledGroups.length > 0 && (
          <div>
            <h3 className="text-gray-900 text-lg mb-3">Settled Groups</h3>
            <div className="space-y-3">
              {settledGroups.map((group) => (
                <button
                  key={group.id}
                  onClick={() => onSelectGroup(group.id)}
                  className="w-full bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-gray-100 text-left opacity-75"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${group.color} rounded-2xl flex items-center justify-center text-3xl`}>
                      {group.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-gray-900 text-lg truncate mb-1">{group.name}</h4>
                      <p className="text-gray-500 text-sm">{group.members.length} members</p>
                    </div>
                    <div className="px-3 py-1.5 bg-green-100 rounded-lg">
                      <p className="text-green-700 text-sm">✓ Settled</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-40">
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
