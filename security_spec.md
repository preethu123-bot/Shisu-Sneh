# Security Specification for Shishu-Sneh

## 1. Data Invariants
- `User` profiles can only be created and updated by the authenticated user with matching UID.
- `Baby` documents must have a `parentId` matching the user's UID. Only the parent can read/write the baby's data.
- `WeightLog`, `Milestone`, and `Vaccination` records are subcollections of a `Baby`. Access is only granted if the user is the parent of the parent `Baby` document.
- `createdAt` and `updatedAt` field must be strictly validated against `request.time`.
- Document IDs must be validated to prevent poisoning.

## 2. The Dirty Dozen Payloads (Rejection Targets)

1. **Identity Spoofing (User Profile)**: User A tries to update User B's profile.
2. **Identity Spoofing (Baby Record)**: User A tries to create a `Baby` record with `parentId` set to User B's UID.
3. **Orphaned Write**: Trying to create a `WeightLog` without a corresponding `Baby` document (parent check).
4. **Data Poisoning (Document ID)**: Using a 2KB string as a `babyId`.
5. **System Field Injection**: Trying to set `isAdmin: true` on a user profile.
6. **Shadow Field Injection**: Adding `verified: true` to a `WeightLog` entry.
7. **Negative Weight**: Creating a `WeightLog` with `weight: -5`.
8. **Future Timestamp**: Setting `createdAt` to a date in the year 2099.
9. **Illegal Milestone ID**: Using a milestone ID with special characters like `$#@!`.
10. **State Shortcut**: Updating a `Vaccination` status to `completed` without owning the baby record.
11. **Malicious Array Expansion**: Overwriting a future array of notes with 10,000 strings.
12. **PII Leak**: An unauthenticated user tries to `get` a user's private info.

## 3. Test Runner Concept (firestore.rules.test.ts)
Tests will verify that any write without ownership or with invalid schema is rejected with `PERMISSION_DENIED`.
