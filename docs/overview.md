# Modernized Mobile Spa Appointment System

## 1. Executive Summary

**Project Goal:** Rewrite a legacy Laravel Blade application into a modern Single Page Application (SPA).

**Business Model:** "Service-on-Demand" Mobile Spa.

**Core Concept:** The company operates without physical storefronts. Clients book therapists to visit their homes, hotels, or rented rooms.

**Operational Structure:**

* **Branches:** Represent "Service Areas" (e.g., specific cities or districts), not physical buildings.
* **Marketing:** Traffic comes from decentralized Facebook pages but funnels into this single app.
* **Workforce:** Therapists are mobile and assigned to specific "Service Areas."

## 2. Business Logic & Rules

### A. Location Logic ("Virtual Branches")

* **Definition:** A "Branch" is strictly a Service Zone.
* **Constraint:** A client in "City A" sees only services and therapists assigned to "City A."
* **Therapist Assignment:** Therapists can be assigned to multiple zones if they can travel.

### B. The Booking Funnel (MotoPress Style)

* Multi-step "Wizard" flow:

  1. **Location Selection:** User selects their vicinity (e.g., "Makati Area").
  2. **Service Menu:** User views categorized services (Swedish, Thai, Shiatsu). Pricing may vary per location (travel fees).
  3. **Preferences:** User selects duration (60/90/120 mins).
  4. **Provider Selection:** System filters therapists by:

     * Zone Match: Assigned to this location.
     * Skill Match: Can perform selected massage type.
     * Availability: Free at desired time.
  5. **Time Slot:** User picks a start time.
  6. **Logistics:** User enters specific address (Home, Hotel Name + Room Number).
  7. **Checkout:** Confirmation and Payment (or Pay on Arrival).

### C. User Roles

* **Super Admin:** Full system control.
* **Branch Manager:**

  * Manages a specific "Service Zone."
  * Handles inquiries from the Facebook page for that zone.
  * Can manually create bookings for phone/chat clients.
* **Therapist:**

  * Availability Management (On Duty / Off Duty).
  * Schedule View (upcoming appointments).
  * Commission Tracking (optional future feature).
* **Customer:** Public user, guest booking allowed.

## 3. Data Architecture (Schema Plan)

### Core Tables

**1. Locations (formerly Branches)**

* id
* name (e.g., "Quezon City")
* slug
* is_active

**2. Services**

* id
* name (e.g., "Signature Oil Massage")
* description
* base_price
* duration_minutes

**3. Users (Authentication)**

* id
* name
* email
* password
* role (admin, manager, therapist, customer)

**4. Therapist_Profiles**

* user_id (FK)
* phone_number
* bio
* avatar
* is_active

**5. Location_Therapist (Pivot)**

* therapist_id
* location_id

**6. Service_Therapist (Pivot)**

* therapist_id
* service_id

**7. Appointments**

* id
* customer_name
* customer_phone
* customer_address (hotel/home address)
* location_id
* therapist_id
* service_id
* start_time (DateTime)
* end_time (DateTime)
* status (pending, confirmed, completed, cancelled)
* notes (gate codes, landmarks, etc.)
