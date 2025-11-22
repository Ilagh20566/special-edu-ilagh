# تصميم موقع التربية الخاصة - Design Guidelines

## Design Approach
**Reference-Inspired System**: Drawing from educational platforms like Khan Academy and Coursera, combined with accessibility-first principles for diverse learners. Simple, clear, and welcoming design that serves multiple user groups effectively.

**RTL Arabic Layout**: Full right-to-left support with proper Arabic typography and spacing throughout.

---

## Typography System

### Font Families
- **Primary**: 'Cairo' or 'Tajawal' (Google Fonts) - clean, modern Arabic fonts
- **Headers**: Font weight 700 (bold)
- **Body**: Font weight 400 (regular)
- **Emphasis**: Font weight 600 (semibold)

### Type Scale
- **Hero Title**: text-5xl md:text-6xl
- **Section Headers**: text-3xl md:text-4xl
- **Card Titles**: text-xl md:text-2xl
- **Body Text**: text-base md:text-lg
- **Small Text**: text-sm

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20
- Section padding: py-16 md:py-20
- Card spacing: p-6 md:p-8
- Element gaps: gap-6 or gap-8
- Container max-width: max-w-7xl

**Grid Patterns**:
- Hero: Single column, centered content
- User Groups: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Resources: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Content sections: Single column max-w-4xl for readability

---

## Component Library

### Navigation (RTL)
- Sticky header with logo on right
- Menu items align right-to-left
- Hamburger menu on left for mobile
- Clear visual hierarchy with current page indicator

### Hero Section
**Image**: Large, welcoming image showing diverse students and teachers in special education setting (colorful classroom, assistive technology, inclusive learning)
- Full-width with overlay for text readability
- Height: min-h-[500px] md:min-h-[600px]
- Buttons with backdrop blur (backdrop-blur-md bg-white/20)

### User Group Cards
Four distinct cards for each audience:
- Icon at top (large, simple)
- Title and brief description
- "اكتشف المزيد" (Discover More) button
- Equal height cards with hover lift effect
- Rounded corners: rounded-2xl

### Resource Library Section
- Filterable card grid
- Category tags
- Thumbnail + title + excerpt
- Download/view buttons
- Search functionality

### Content Sections
- Alternating layout: text-right with image-left, then flip
- Supporting imagery for each section
- Clear headings with decorative underline accents
- Generous whitespace for readability

### FAQ Component
- Accordion-style expandable questions
- Right-aligned text with expand icon on left (RTL)
- Smooth expand/collapse transitions

### Footer
- Multi-column layout (4 columns on desktop, stack on mobile)
- Quick links for each user group
- Contact information
- Social media links
- Newsletter signup with simple form
- Trust indicators (if applicable)

---

## Images

**Hero Image**: Vibrant, inclusive special education classroom scene showing teachers working with diverse students using assistive technology and adaptive learning materials. Natural lighting, warm and welcoming atmosphere.

**Section Images**: 
- Teachers section: Educators collaborating, planning lessons
- Students section: Children engaged in adaptive learning activities
- Parents section: Parent-teacher meeting or family support
- Administrators section: Professional development or resource planning

**Resource Cards**: Icons or small thumbnails representing different resource types (worksheets, guides, videos)

All images should feel authentic, diverse, and optimistic.

---

## Accessibility & Arabic UX

- High contrast text for readability
- Large touch targets (min 44x44px)
- Clear focus states for keyboard navigation
- Simplified language with clear hierarchy
- Icon + text labels (not icons alone)
- Consistent RTL alignment throughout
- Sufficient line-height for Arabic text (1.8)
- No justified text (use text-right)

---

## Page Structure

**Homepage Sections**:
1. Hero with main value proposition and imagery
2. Four user group cards (معلمون، طلاب، أولياء أمور، إداريون)
3. Featured resources showcase
4. Key benefits/services section
5. Latest articles/news
6. Quick stats or testimonials
7. CTA section for getting started
8. Comprehensive footer

**Resource Library Page**:
- Filter sidebar (categories, types)
- Grid of resource cards
- Pagination

**User-Specific Pages**: Tailored content sections, resources, and guidance for each audience

---

**Note**: User has specified pink, yellow, and purple color palette - this will be implemented in the final design phase to create a warm, accessible, and engaging visual identity appropriate for educational content.