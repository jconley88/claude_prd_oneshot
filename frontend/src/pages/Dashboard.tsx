import React from 'react'
import { Link } from 'react-router-dom'
import { 
  PlusIcon, 
  ChartBarIcon, 
  DocumentTextIcon, 
  ChatBubbleLeftIcon 
} from '@heroicons/react/24/outline'

export default function Dashboard() {
  const stats = [
    { name: 'Active Projects', value: '3', icon: ChartBarIcon, color: 'text-blue-600' },
    { name: 'PRDs Generated', value: '12', icon: DocumentTextIcon, color: 'text-green-600' },
    { name: 'Chat Sessions', value: '28', icon: ChatBubbleLeftIcon, color: 'text-purple-600' },
    { name: 'This Month', value: '5', icon: PlusIcon, color: 'text-orange-600' },
  ]

  const recentProjects = [
    { name: 'Mobile App Redesign', status: 'In Progress', updated: '2 hours ago' },
    { name: 'Payment System', status: 'Planning', updated: '1 day ago' },
    { name: 'User Dashboard', status: 'Review', updated: '3 days ago' },
  ]

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your product management overview.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link 
                to="/projects" 
                className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <PlusIcon className="h-5 w-5 text-primary-600 mr-3" />
                <span className="font-medium">Create New Project</span>
              </Link>
              <Link 
                to="/chat" 
                className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ChatBubbleLeftIcon className="h-5 w-5 text-primary-600 mr-3" />
                <span className="font-medium">Start Agent Chat</span>
              </Link>
              <Link 
                to="/documents" 
                className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <DocumentTextIcon className="h-5 w-5 text-primary-600 mr-3" />
                <span className="font-medium">Generate PRD</span>
              </Link>
            </div>
          </div>

          {/* Recent Projects */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Projects</h2>
            <div className="space-y-4">
              {recentProjects.map((project, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{project.name}</h3>
                    <p className="text-sm text-gray-600">Updated {project.updated}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    project.status === 'Planning' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              ))}
            </div>
            <Link to="/projects" className="block mt-4 text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all projects →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}