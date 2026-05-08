# Stage 1

## Problem

The campus notifications application receives many notifications and users lose track of the most important unread items. The goal is to build a Priority Inbox that returns the top N notifications based on importance and recency.

## Approach

1. Authenticate with the evaluation service using the provided login payload.
2. Fetch notifications from the protected route `http://4.224.186.213/evaluation-service/notifications`.
3. Compute a priority score for each notification using:
   - type weight
   - recency score
4. Sort the notifications in descending score order.
5. Return the top N notifications.

## Priority scoring

- `Placement` notifications are most important.
- `Result` notifications are next.
- `Event` notifications are last.

Weight values used:

- Placement = 3
- Result = 2
- Event = 1

Recency is computed from the notification timestamp. More recent notifications receive a higher secondary score.

## Scoring formula

```
score = typeWeight * 1000 + recencyScore
```

Where:

- `typeWeight` is the fixed weight by notification type
- `recencyScore` is based on how recent the notification is (newer receives higher score)

This ensures type importance is dominant, while recency breaks ties inside the same type.

## Design decisions

- No database is used, as required by the stage instructions.
- Notifications are fetched directly from the protected API.
- The app supports `node notification_app <topN>`.
- If a `Timestamp` field cannot be parsed, the notification receives a minimal recency benefit.

## How to use

```bash
node notification_app 10
```
1. [Placement] PayPal Holdings Inc. hiring
   ID: 2e13235e-7f72-4f8a-a48d-71816421d737
   Timestamp: 2026-05-07 23:35:57
   Score: 3000.0

2. [Placement] CSX Corporation hiring
   ID: b6e0677f-f73f-43ac-b66a-77c05950d587
   Timestamp: 2026-05-07 15:05:53
   Score: 3000.0

3. [Placement] Amazon.com Inc. hiring
   ID: 81a84021-335a-4269-b701-d5f16cf3ac43
   Timestamp: 2026-05-07 14:05:45
   Score: 3000.0

4. [Placement] Visa Inc. hiring
   ID: 72a9c648-c9c6-4a24-bb56-105d06d9482b
   Timestamp: 2026-05-07 23:05:33
   Score: 3000.0

5. [Placement] Advanced Micro Devices Inc. hiring
   ID: 5605839c-23c1-4188-acb5-cbb4484d931f
   Timestamp: 2026-05-07 12:35:25
   Score: 3000.0

6. [Placement] Tesla Inc. hiring
   ID: 414780db-fa3b-4460-a20b-c70dea34c222
   Timestamp: 2026-05-07 19:04:57
   Score: 3000.0

7. [Result] end-sem
   ID: 7d886780-92c7-4fe9-8f0d-5d1a557275da
   Timestamp: 2026-05-08 05:05:49
   Score: 2000.0

8. [Result] project-review
   ID: eca9fe35-5dec-43ab-937b-98cbcab1de42
   Timestamp: 2026-05-08 03:35:41
   Score: 2000.0

9. [Result] project-review
   ID: 67114b07-84f8-4c0e-a4a9-2dcf623b46af
   Timestamp: 2026-05-08 01:05:37
   Score: 2000.0

10. [Result] project-review
   ID: 61f8db06-58f3-4730-9a8b-53082da59067
   Timestamp: 2026-05-08 00:35:29
   Score: 2000.0
PS C:\Users\power.jiit\9923103089> 


This prints the top 10 notifications with highest priority.
