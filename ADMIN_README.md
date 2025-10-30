# Kabini.ai Blog Admin System

A modern, professional blog administration system built with Next.js and React.

## Features

### 🎨 Modern UI Design
- Clean, professional interface with Tailwind CSS
- Responsive design that works on all devices
- Consistent design language throughout the admin panel
- Smooth animations and transitions

### 📝 Blog Management
- **Dashboard Overview**: View all posts with statistics
- **Grid/List View**: Toggle between different post layouts
- **Search & Filter**: Find posts quickly by title, description, or status
- **Status Management**: Handle drafts and published posts
- **Rich Editor**: Full-featured post editor with preview mode

### 🔧 Admin Features
- **Post Creation**: Create new blog posts with rich metadata
- **Post Editing**: Edit existing posts with live preview
- **SEO Optimization**: Built-in SEO fields and preview
- **Image Management**: Cover image upload and preview
- **Tag Management**: Organize posts with tags
- **Publication Control**: Draft/publish workflow

### 🚀 Technical Features
- **Modern Stack**: Built with Next.js 14, React 18, and Tailwind CSS
- **Component Architecture**: Reusable, modular components
- **Type Safety**: TypeScript-ready components
- **Performance**: Optimized for fast loading and smooth interactions
- **Accessibility**: WCAG compliant interface elements

## Getting Started

### Access the Admin Panel

1. **Login Page**: Navigate to `/admin/login`
   - Demo credentials:
     - Email: `admin@kabini.ai`
     - Password: `admin123`

2. **Dashboard**: After login, you'll be redirected to `/admin`

### Creating a New Post

1. Click the "New Post" button in the dashboard
2. Fill in the post details:
   - Title (required)
   - Description (required)
   - URL slug (auto-generated from title)
   - Tags (comma-separated)
   - Cover image URL
   - Draft status
3. Click "Create Post" to save

### Editing Posts

1. From the dashboard, click "Edit" on any post card
2. Use the tabbed editor interface:
   - **Content**: Edit title, description, and main content
   - **Settings**: Manage publication date, status, cover image, and tags
   - **SEO**: Optimize meta titles, descriptions, and keywords
3. Toggle between edit and preview modes
4. Save changes when ready

## File Structure

```
app/
├── admin/
│   ├── page.jsx                 # Main admin dashboard
│   ├── login/
│   │   └── page.jsx            # Admin login page
│   └── posts/
│       └── [slug]/
│           └── edit/
│               └── page.jsx     # Post editor page

components/
├── admin/
│   ├── AdminLayout.jsx         # Admin panel layout
│   ├── PostCard.jsx           # Post card component
│   ├── CreatePostModal.jsx    # New post modal
│   └── PostEditor.jsx         # Rich post editor

libs/
├── posts.js                   # Post management utilities
└── adminAuth.js              # Admin authentication
```

## Components Overview

### AdminLayout
- Responsive sidebar navigation
- Top navigation bar with user menu
- Consistent layout wrapper for all admin pages

### PostCard
- Supports both grid and list view modes
- Shows post status, date, tags, and actions
- Quick actions for edit, view, and delete

### CreatePostModal
- Modal dialog for creating new posts
- Form validation and auto-slug generation
- Real-time URL preview

### PostEditor
- Tabbed interface for content, settings, and SEO
- Live preview mode for content
- SEO preview with search engine simulation
- Auto-save functionality (simulated)

## Styling

The admin system uses a consistent design system:

- **Colors**: Blue primary (#3B82F6), with gray neutrals
- **Typography**: System fonts with clear hierarchy
- **Spacing**: Consistent 4px grid system
- **Shadows**: Subtle elevation for cards and modals
- **Borders**: Soft gray borders with rounded corners

## Authentication

Currently uses a simple cookie-based authentication system:
- Demo login with hardcoded credentials
- Session stored in browser cookies
- Can be easily extended with real authentication

## Future Enhancements

- [ ] Real backend integration
- [ ] File upload for images
- [ ] Rich text editor (WYSIWYG)
- [ ] Analytics dashboard
- [ ] User management
- [ ] Comment moderation
- [ ] Bulk actions
- [ ] Export/import functionality

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Lazy loading for images
- Optimized bundle size
- Fast page transitions
- Responsive design patterns