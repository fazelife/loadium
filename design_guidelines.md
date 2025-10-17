# Freight Co-Pilot Dashboard - Design Guidelines

## Design Approach
**Selected Approach**: Design System (Material Design + Linear-inspired aesthetics)  
**Justification**: This is a utility-focused, data-intensive logistics application requiring efficient information scanning, clear hierarchy, and professional credibility. The design prioritizes function over form while maintaining modern visual appeal.

**Key Principles**:
- Data clarity and scannability above all
- Rapid load identification and comparison
- Professional, trustworthy interface for freight industry
- Efficient workflows with minimal cognitive load

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**:
- Background: 222 8% 9% (deep charcoal)
- Surface: 222 8% 12% (elevated panels)
- Surface Elevated: 222 8% 15% (cards, modals)
- Border: 222 8% 20% (subtle dividers)
- Primary: 210 100% 50% (freight blue - CTAs, active states)
- Success: 142 76% 36% (available loads, positive status)
- Warning: 38 92% 50% (urgent loads, time-sensitive)
- Danger: 0 84% 60% (expired, unavailable)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 71%
- Text Muted: 0 0% 55%

**Light Mode**:
- Background: 0 0% 100%
- Surface: 0 0% 98%
- Surface Elevated: 0 0% 100% with shadow
- Border: 220 13% 91%
- Primary: 210 100% 45%
- (Success/Warning/Danger remain same saturation, adjusted lightness)

### B. Typography

**Font Families**:
- Primary: 'Inter' (via Google Fonts) - UI, data tables, headings
- Monospace: 'JetBrains Mono' - load IDs, tracking numbers, rates

**Type Scale**:
- Display: 32px/40px, weight 600 - Dashboard title
- H1: 24px/32px, weight 600 - Section headers
- H2: 18px/28px, weight 500 - Card titles, load headers
- Body: 14px/20px, weight 400 - Standard text, descriptions
- Small: 12px/16px, weight 400 - Metadata, timestamps
- Micro: 11px/14px, weight 500 - Labels, tags

### C. Layout System

**Spacing Units**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistency
- Component padding: p-4 to p-6
- Section spacing: gap-8, space-y-12
- Card margins: m-4
- Icon sizes: h-4, h-5, h-6

**Grid Structure**:
- Dashboard container: max-w-[1600px] mx-auto
- Sidebar: w-64 fixed left
- Main content: Fluid with px-8
- Load cards grid: grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4

### D. Component Library

**Navigation**:
- Top bar: h-16, fixed, with search bar, refresh button, user menu
- Left sidebar: Filters panel (collapsible on mobile), filter chips, load board toggles
- Breadcrumb trail for navigation context

**Load Cards**:
- Card design: Elevated surface, rounded-lg, border-l-4 (status color indicator)
- Header: Load ID (monospace), broker name, posted time (relative)
- Key metrics grid: 2x2 layout (Origin → Destination, Equipment Type, Weight, Rate)
- Status badge: Top-right corner with availability indicator
- Action footer: "View Details" button, bookmark icon

**Data Tables** (Alternative view):
- Sticky header with sortable columns
- Striped rows (subtle) for scannability
- Hover state: Elevated row with subtle background shift
- Columns: Load ID | Origin → Destination | Equipment | Weight | Rate | Broker | Status | Actions

**Filtering Panel**:
- Accordion sections: Location, Equipment Type, Rate Range, Load Boards
- Multi-select checkboxes with load board logos
- Range sliders for weight/rate
- Clear filters button (text-danger)

**Status Indicators**:
- Available: Solid green dot + "Available" label
- Pending: Amber dot + "Pending Verification"
- Booked: Blue dot + "Booked"
- Expired: Gray dot with strikethrough text

**Search & Actions**:
- Global search: Prominent top-bar placement, icon + placeholder "Search loads, brokers, locations..."
- Refresh button: Circular arrow icon, shows timestamp of last refresh
- Auto-refresh indicator: Small pulse animation when updating

**Modals/Details View**:
- Slide-out panel (right): Full load details, contact info, booking CTA
- Backdrop blur: backdrop-blur-sm bg-black/50
- Close button: Top-right, clear X icon

### E. Animations

**Minimal, Purposeful Motion**:
- Card hover: transform scale(1.01), transition 150ms
- Filter application: Fade-in results, duration 200ms
- Refresh indicator: Gentle rotation on icon during fetch
- Data updates: Subtle highlight flash on new/updated loads (green tint, fade out 1s)
- No scroll-triggered animations - focus on data clarity

### F. Iconography
- **Library**: Heroicons (outline for UI, solid for status indicators)
- **Usage**: 
  - h-5 for standard UI actions
  - h-4 for inline metadata icons
  - h-6 for primary actions/CTAs
- **Key Icons**: Truck (loads), MapPin (locations), Scale (weight), CurrencyDollar (rates), Clock (time), Funnel (filters)

## Dashboard-Specific Features

**Hero Section** (Top of Dashboard):
- Compact header bar: "Freight Co-Pilot" title + tagline "All load boards, one dashboard"
- Key metrics row: Total loads available, Avg rate/mile, Last updated timestamp
- Quick actions: Manual refresh, Export data, View saved loads

**Load Board Toggles**:
- Checkbox list with load board logos (DAT, Truckstop, 123Loadboard, etc.)
- Real-time count badges showing loads per board
- "Select All" / "Deselect All" quick actions

**Empty States**:
- No results: Large truck icon, "No loads match your filters" message, "Clear filters" CTA
- Loading: Skeleton cards with shimmer effect
- Error state: Warning icon, retry button, error message

**Responsive Behavior**:
- Desktop (lg+): 3-column load grid, visible sidebar
- Tablet (md): 2-column grid, collapsible sidebar
- Mobile: Single column, bottom sheet filters, simplified card view

## Visual Quality Standards
- Every card includes complete freight information - never sparse layouts
- Consistent 4px border-radius on all cards and panels
- Subtle shadows for depth: shadow-sm on cards, shadow-md on modals
- High contrast for accessibility: WCAG AA minimum
- Monospace fonts for all numerical/ID data for alignment and scannability
- Freight industry-appropriate visual language: professional, trustworthy, efficient