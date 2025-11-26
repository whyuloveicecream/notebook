# WEBSITE_SPEC.md - Notebook (Private Reviews Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Notebook is a review platform with encrypted ratings and comments. Reviews and ratings remain private until decrypted.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Notebook" (click → home)
- Navigation:
  - "Reviews" (click → /reviews)
  - "Write Review" (click → /write-review)
  - "My Reviews" (click → /my-reviews)
  - "Moderation" (click → /moderation) - Moderator only
- "Connect Wallet" button

**Hero:**
- Title: "Private Review Platform"
- Subtitle: "Write reviews with encrypted ratings and comments"
- Button "Browse Reviews" (click → /reviews)

**Features:**
- "Encrypted Reviews" - reviews stay private
- "Private Ratings" - ratings encrypted
- "Confidential Comments" - comments remain private
- "Fair Reviews" - review without exposure

### Page "Reviews" (/reviews)

**Review List:**
- Cards for each review:
  - Item/Service Name
  - Rating (encrypted, shown as "***")
  - Review Preview (encrypted, shown as "***")
  - Author (encrypted)
  - Date
  - Button "View Review"
  - Button "Decrypt Review"

**Filters:**
- By Category
- By Rating (encrypted range)
- By Date
- Search bar

### Page "Write Review" (/write-review)

**Review Form:**
- Field "Item/Service Name" (text)
- Field "Category" (dropdown)
- Field "Rating" (1-5 stars, will be encrypted)
- Field "Review Text" (textarea, will be encrypted)
- Field "Pros" (textarea, will be encrypted)
- Field "Cons" (textarea, will be encrypted)
- Button "Encrypt & Submit Review"
  - On click: encrypts review and submits
  - Shows "Review submitted successfully"
  - Redirects to /reviews

### Page "My Reviews" (/my-reviews)

**Review List:**
- Table of your reviews:
  - Columns: Item, Rating (encrypted), Date, Status, Actions
  - Button "Decrypt Review"
  - Button "Edit Review"
  - Button "Delete Review"
- Button "Decrypt All" - decrypt all reviews

**Review Details:**
- Full review (encrypted, button "Decrypt")
- Rating (encrypted, button "Decrypt")
- Comments (encrypted)
- Button "Edit Review"

### Page "Moderation" (/moderation) - Moderator Only

**Moderation Queue:**
- List of reported reviews
- Review preview (encrypted, shown as "***")
- Report reason
- Button "Approve"
- Button "Remove"
- Button "Decrypt Review" - decrypt for moderation

## Common UI Elements

### Modals

**Modal "Review Details":**
- Full review information
- Encrypted fields shown as "***"
- Button "Decrypt Review"
- Button "Report Review"
- Button "Close"

**Modal "Decrypt Review":**
- Warning: "Decrypting will reveal review details. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Review submitted successfully" (green)
- "Review decrypted" (info)
- "Review removed" (warning)

### Loading

- "Encrypting review..."
- "Submitting review..."
- "Decrypting review..."

## Navigation

- `/` - Home
- `/reviews` - Browse reviews
- `/write-review` - Write review
- `/my-reviews` - My reviews
- `/moderation` - Moderation (Moderator)

## Design

- Review/rating theme
- Clean, readable design
- Star ratings (encrypted)
- Encrypted data as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for review encryption
- Display encrypted data as "***"
- Rating system
- Moderation system
- Decryption on user request

