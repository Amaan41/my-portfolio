# API Contracts & Integration Plan

## Overview
This document outlines the API contracts and integration plan for Amaan Ahmed's portfolio website, transitioning from frontend-only with mock data to a full-stack application with backend database functionality.

## Current Mock Data Structure

### Personal Information
- **File**: `/frontend/src/data/mockData.js`
- **Current State**: Static data including name, title, email, headshot URL, resume URL, social links
- **Backend Plan**: Store in MongoDB as a single document, allow for easy updates

### Work Experience
- **Current State**: Array of 3 work experiences with timeline updates
- **Backend Plan**: Store as collection with CRUD operations for easy management

### Projects
- **Current State**: 6 projects including featured YouTube demo and 5 GitHub projects
- **Backend Plan**: Store as collection with project metadata, links, and featured flags

### Skills
- **Current State**: Categorized skills with proficiency levels
- **Backend Plan**: Store as structured document with categories and skill levels

### About Section
- **Current State**: Bio text and achievement highlights
- **Backend Plan**: Store as configurable content with editable highlights

## API Endpoints to Implement

### 1. Personal Information API
```
GET /api/personal-info
- Returns: Personal information object
- Used by: Hero component, Contact component, Footer component

PUT /api/personal-info
- Updates: Personal information
- Body: Updated personal info object
```

### 2. Work Experience API
```
GET /api/work-experience
- Returns: Array of work experience objects
- Used by: Experience component

POST /api/work-experience
- Creates: New work experience entry
- Body: Work experience object

PUT /api/work-experience/:id
- Updates: Specific work experience
- Body: Updated work experience object

DELETE /api/work-experience/:id
- Deletes: Specific work experience entry
```

### 3. Projects API
```
GET /api/projects
- Returns: Array of project objects
- Used by: Projects component

POST /api/projects
- Creates: New project entry
- Body: Project object

PUT /api/projects/:id
- Updates: Specific project
- Body: Updated project object

DELETE /api/projects/:id
- Deletes: Specific project entry
```

### 4. Skills API
```
GET /api/skills
- Returns: Skills object with categories
- Used by: Skills component

PUT /api/skills
- Updates: Complete skills structure
- Body: Updated skills object
```

### 5. About API
```
GET /api/about
- Returns: About section content
- Used by: About component

PUT /api/about
- Updates: About section content
- Body: Updated about object
```

### 6. Contact Form API
```
POST /api/contact
- Creates: Contact form submission
- Body: { name, email, subject, message }
- Action: Store submission and send email notification
```

## Database Schema

### Collections Structure

#### personal_info
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  email: String,
  headshot: String, // URL
  resume: String, // URL
  social: {
    linkedin: String,
    github: String,
    leetcode: String
  },
  instagram: {
    cskstory: String,
    testcricket: String
  },
  updatedAt: Date
}
```

#### work_experience
```javascript
{
  _id: ObjectId,
  title: String,
  company: String,
  period: String,
  description: String,
  achievements: [String],
  order: Number, // For display ordering
  createdAt: Date,
  updatedAt: Date
}
```

#### projects
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  technologies: [String],
  github: String, // Optional
  demo: String, // Optional
  videoUrl: String, // Optional
  featured: Boolean,
  order: Number, // For display ordering
  createdAt: Date,
  updatedAt: Date
}
```

#### skills
```javascript
{
  _id: ObjectId,
  programming: [{ name: String, level: Number }],
  frameworks: [{ name: String, level: Number }],
  tools: [{ name: String, level: Number }],
  databases: [{ name: String, level: Number }],
  cloud: [{ name: String, level: Number }],
  updatedAt: Date
}
```

#### about
```javascript
{
  _id: ObjectId,
  bio: String,
  highlights: [{
    number: String,
    label: String
  }],
  updatedAt: Date
}
```

#### contact_submissions
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  submittedAt: Date,
  status: String // 'new', 'read', 'responded'
}
```

## Frontend Integration Plan

### Component Updates Required

1. **Remove Mock Data Imports**
   - Update all components to fetch from API instead of mockData.js
   - Add loading states and error handling

2. **Add API Service Layer**
   - Create `/frontend/src/services/api.js` for all API calls
   - Implement proper error handling and loading states

3. **Update Component State Management**
   - Add loading states for all data-dependent components
   - Implement error boundaries for graceful error handling

### Implementation Steps

1. **Backend Development**
   - Set up MongoDB models
   - Implement API endpoints
   - Add data validation and error handling
   - Seed database with current mock data

2. **Frontend Integration**
   - Create API service layer
   - Update components to use API calls
   - Add loading states and error handling
   - Remove mock data dependencies

3. **Testing & Validation**
   - Test all CRUD operations
   - Verify frontend-backend integration
   - Ensure proper error handling
   - Validate responsive design still works

## Migration Strategy

1. **Database Seeding**: Use current mock data to populate initial database
2. **Gradual Migration**: Update components one by one to use backend APIs
3. **Fallback Handling**: Implement graceful degradation if backend is unavailable
4. **Performance**: Add caching where appropriate for frequently accessed data

## Security Considerations

- Input validation on all API endpoints
- Rate limiting on contact form submission
- Sanitization of user inputs
- CORS configuration for frontend-backend communication
- Environment variables for sensitive configuration

This contract ensures a smooth transition from the current frontend-only implementation to a full-stack application while maintaining all existing functionality and design.