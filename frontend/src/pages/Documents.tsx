import React, { useState } from 'react'
import { DocumentTextIcon, EyeIcon, DownloadIcon } from '@heroicons/react/24/outline'

interface Document {
  id: string
  title: string
  type: 'prd' | 'user_stories' | 'requirements' | 'analysis'
  projectName: string
  createdAt: Date
  version: number
}

export default function Documents() {
  const [documents] = useState<Document[]>([
    {
      id: '1',
      title: 'Mobile App Redesign - PRD',
      type: 'prd',
      projectName: 'Mobile App Redesign',
      createdAt: new Date('2024-01-20'),
      version: 2
    },
    {
      id: '2',
      title: 'Payment System - User Stories',
      type: 'user_stories',
      projectName: 'Payment System Integration',
      createdAt: new Date('2024-01-18'),
      version: 1
    },
    {
      id: '3',
      title: 'Dashboard Requirements',
      type: 'requirements',
      projectName: 'User Dashboard Enhancement',
      createdAt: new Date('2024-01-19'),
      version: 1
    },
    {
      id: '4',
      title: 'Market Analysis Report',
      type: 'analysis',
      projectName: 'Mobile App Redesign',
      createdAt: new Date('2024-01-17'),
      version: 1
    }
  ])

  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null)

  const getDocTypeColor = (type: Document['type']) => {
    switch (type) {
      case 'prd': return 'bg-blue-100 text-blue-800'
      case 'user_stories': return 'bg-green-100 text-green-800'
      case 'requirements': return 'bg-purple-100 text-purple-800'
      case 'analysis': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDocTypeLabel = (type: Document['type']) => {
    switch (type) {
      case 'prd': return 'PRD'
      case 'user_stories': return 'User Stories'
      case 'requirements': return 'Requirements'
      case 'analysis': return 'Analysis'
      default: return type
    }
  }

  const mockContent = `# Product Requirements Document: Mobile App Redesign

## Executive Summary
This document outlines the requirements for redesigning our mobile application to improve user experience, performance, and overall satisfaction.

## Problem Statement
The current mobile application suffers from:
- Poor user experience with outdated design patterns
- Performance issues leading to high abandonment rates
- Lack of accessibility features
- Inconsistent branding across different screens

## Goals and Objectives
1. **User Experience**: Improve user satisfaction scores by 40%
2. **Performance**: Reduce app load times by 50%
3. **Accessibility**: Achieve WCAG 2.1 AA compliance
4. **Brand Consistency**: Implement unified design system

## User Stories
### Core Navigation
- As a user, I want to easily navigate between app sections so that I can find what I need quickly
- As a user, I want a consistent layout across all screens so that I feel comfortable using the app

### Performance
- As a user, I want the app to load quickly so that I don't abandon my tasks
- As a user, I want smooth transitions and animations so that the app feels responsive

## Requirements
### Functional Requirements
1. **Navigation System**
   - Bottom tab navigation for primary sections
   - Back button functionality on all sub-screens
   - Search functionality with auto-complete

2. **User Interface**
   - Dark mode support
   - Responsive design for different screen sizes
   - Accessibility features (screen reader support, high contrast mode)

### Non-Functional Requirements
1. **Performance**
   - App launch time < 2 seconds
   - Screen transition time < 300ms
   - Memory usage < 200MB

2. **Compatibility**
   - iOS 14+ support
   - Android API level 21+ support

## Success Metrics
- User satisfaction score: Target 4.5/5 (currently 3.2/5)
- App store rating: Target 4.7/5 (currently 4.1/5)
- Task completion rate: Target 95% (currently 78%)
- Crash rate: Target < 0.1% (currently 0.3%)

## Timeline
- **Phase 1**: Design and prototyping (4 weeks)
- **Phase 2**: Development (8 weeks)
- **Phase 3**: Testing and QA (3 weeks)
- **Phase 4**: Deployment and monitoring (2 weeks)

## Risks and Mitigation
1. **Technical Risk**: Performance degradation
   - Mitigation: Extensive performance testing throughout development

2. **User Adoption Risk**: Users may resist change
   - Mitigation: Gradual rollout with user education and support

3. **Timeline Risk**: Development delays
   - Mitigation: Agile development with regular checkpoints`

  return (
    <div className="h-full flex">
      {/* Documents List */}
      <div className="w-1/3 bg-white border-r overflow-y-auto">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
          <p className="text-gray-600 mt-1">Generated PRDs, requirements, and analysis</p>
        </div>
        
        <div className="p-4 space-y-3">
          {documents.map((doc) => (
            <div
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                selectedDoc?.id === doc.id 
                  ? 'bg-primary-50 border-primary-200' 
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-gray-900 line-clamp-2 text-sm">
                  {doc.title}
                </h3>
                <span className={`px-2 py-1 text-xs rounded-full ${getDocTypeColor(doc.type)}`}>
                  {getDocTypeLabel(doc.type)}
                </span>
              </div>
              
              <p className="text-xs text-gray-600 mb-2">{doc.projectName}</p>
              
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>v{doc.version}</span>
                <span>{doc.createdAt.toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Document Viewer */}
      <div className="flex-1 bg-gray-50">
        {selectedDoc ? (
          <div className="h-full flex flex-col">
            {/* Document Header */}
            <div className="bg-white border-b p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{selectedDoc.title}</h2>
                  <p className="text-gray-600 text-sm mt-1">
                    {selectedDoc.projectName} • Version {selectedDoc.version} • {selectedDoc.createdAt.toLocaleDateString()}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button className="btn-secondary flex items-center text-sm">
                    <EyeIcon className="h-4 w-4 mr-1" />
                    Preview
                  </button>
                  <button className="btn-secondary flex items-center text-sm">
                    <DownloadIcon className="h-4 w-4 mr-1" />
                    Export
                  </button>
                </div>
              </div>
            </div>

            {/* Document Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
                <div className="prose prose-gray max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {mockContent}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <DocumentTextIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No document selected</h3>
              <p className="text-gray-600">Choose a document from the list to view its contents</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}