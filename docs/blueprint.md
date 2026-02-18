# **App Name**: Sahhaya

## Core Features:

- User Authentication: Secure user authentication with email/password via Firebase Auth, including email verification and role-based access control (user/healer).
- Healer Profiles: Creation and management of healer profiles including bio, specialty, services, charges, certifications, and availability, stored in Firestore.
- Healer Directory & Search: Browseable directory of healers with search and filtering capabilities, powered by AI to match seekers with appropriate healers based on specialty and seeker input using tool.
- Availability Management: Healers can manage their availability calendar by creating and managing time slots.
- Booking Workflow: Users can book sessions with healers by selecting available time slots. Booking requests are sent to healers for approval/rejection.
- Role-Based Dashboards: Separate dashboards for users (seekers) and healers, displaying relevant information and actions.
- Secure Booking: Uses Firestore and Cloud Functions, to manage booking status, prevent overlapping slots, and mark slots as booked.

## Style Guidelines:

- Primary color: Light, calming blue (#A0D2EB) to evoke a sense of peace and wellness. This choice avoids literalness by hinting at the idea of the sky.
- Background color: Very light blue (#E8F5FF), slightly desaturated to maintain a calming atmosphere.
- Accent color: Soft lavender (#BCA0E3), analogous to blue, adds a touch of sophistication and uniqueness.
- Body and headline font: 'PT Sans' a humanist sans-serif for both headlines and body text
- Lucide icons for a clean, modern look.
- Minimal, card-based layout with a mobile-first responsive design.
- Subtle animations and transitions for a smooth user experience.