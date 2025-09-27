# Healthcare AI Assistant - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern healthcare platforms like **Teladoc** and **WebMD**, combined with the clean, trustworthy aesthetic of **Stripe** for credibility and professional appearance.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Medical Blue: 210 85% 45% (trust, professionalism)
- Clean White: 0 0% 98% (sterility, clarity)
- Success Green: 142 76% 36% (health, validation)

**Dark Mode:**
- Deep Navy: 215 25% 15% (background)
- Soft Blue-Gray: 215 15% 85% (text)
- Accent Teal: 180 65% 55% (interactive elements)

**Alert Colors:**
- Warning Amber: 38 92% 50% (caution)
- Error Red: 0 84% 60% (critical alerts)

### B. Typography
- **Primary Font**: Inter (Google Fonts) - clean, medical-grade readability
- **Headings**: 600-700 weight, larger spacing for hierarchy
- **Body Text**: 400-500 weight, optimal line height for medical content
- **Accent Font**: Source Sans Pro for UI elements

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Consistent card spacing (p-6, m-4)
- Section margins (mb-12, mt-8)
- Button padding (px-6, py-3)

### D. Component Library

**Navigation:**
- Clean horizontal nav with medical icons
- Subtle shadows and hover states
- Breadcrumb navigation for complex flows

**Cards:**
- Rounded corners (rounded-lg)
- Soft shadows for depth
- Clear borders for prescription/analysis results
- Color-coded status indicators

**Forms:**
- Generous padding and spacing
- Clear validation states
- Progress indicators for multi-step flows
- File upload areas with drag-and-drop styling

**Data Displays:**
- Clean tables for prescription data
- Chart visualizations for health timelines
- Status badges with appropriate colors
- Timeline components for medical history

**Interactive Elements:**
- Primary buttons with medical blue
- Secondary outline buttons
- Icon buttons for quick actions
- Loading states for AI analysis

### E. Page-Specific Design

**Login/Signup:**
- Split layout with medical imagery
- Role selection (Patient/Doctor) with clear visual distinction
- Trust indicators and security badges

**Dashboard:**
- Grid layout for feature cards
- Hero section with value proposition
- Quick action buttons for core features
- Progress indicators for ongoing tasks

**Analysis Pages:**
- Clean file upload interface
- Real-time analysis progress
- Results display with clear visual hierarchy
- Downloadable reports option

**Doctor Consultation:**
- Availability calendar interface
- Video call preparation area
- Chat interface with medical context

## Images
**Hero Image**: Large, professional medical imagery showing diverse healthcare professionals or patients using technology - positioned as background with overlay text and call-to-action buttons with blurred backgrounds.

**Feature Cards**: Small icons representing stethoscope, prescription pad, hospital building, pill bottle, and consultation symbols.

**Trust Indicators**: Medical certification badges, security logos, and partnership emblems in footer/about sections.

## Key Design Principles
1. **Medical Trust**: Use established healthcare visual patterns
2. **Accessibility**: High contrast ratios and clear typography
3. **Progressive Disclosure**: Layer complex medical information
4. **Responsive Priority**: Mobile-first for patient accessibility
5. **Status Clarity**: Clear visual feedback for all AI processes