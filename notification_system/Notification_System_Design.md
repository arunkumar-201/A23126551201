# Campus Notification System Design

## Stage 1: API Design

### Get All Notifications

GET /notifications

Response:

```json
[
  {
    "id": 1,
    "type": "Placement",
    "message": "Company hiring drive",
    "isRead": false
  }
]
```

### Get Unread Notifications

GET /notifications/unread

Response:

```json
[
  {
    "id": 1,
    "type": "Placement",
    "message": "Company hiring drive"
  }
]
```

### Mark Notification as Read

PATCH /notifications/:id/read

Response:

```json
{
  "message": "Notification marked as read"
}
```

### Create Notification

POST /notifications

Request:

```json
{
  "type": "Placement",
  "message": "New company drive"
}
```

Response:

```json
{
  "message": "Notification created"
}
```

### Delete Notification

DELETE /notifications/:id

Response:

```json
{
  "message": "Notification deleted"
}
```

---

## Stage 2: Database Design

### Students Table

| Column | Type    |
| ------ | ------- |
| id     | INTEGER |
| name   | VARCHAR |
| email  | VARCHAR |

### Notifications Table

| Column     | Type      |
| ---------- | --------- |
| id         | INTEGER   |
| type       | VARCHAR   |
| message    | TEXT      |
| created_at | TIMESTAMP |

### StudentNotifications Table

| Column          | Type    |
| --------------- | ------- |
| student_id      | INTEGER |
| notification_id | INTEGER |
| is_read         | BOOLEAN |

Relationships:

* One student can receive many notifications.
* One notification can be sent to many students.
* StudentNotifications acts as a junction table.

---

## Stage 3: Query Optimization

Original Query:

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdDate DESC;
```

Problems:

1. SELECT * fetches unnecessary columns.
2. Full table scan may occur.
3. Sorting becomes expensive for large datasets.

Optimized Query:

```sql
SELECT id, message, createdDate
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdDate DESC;
```

Index:

```sql
CREATE INDEX idx_notification
ON notifications(studentID, isRead, createdDate DESC);
```

---

## Stage 4: Scalability Improvements

1. Redis caching
2. Pagination
3. WebSocket notifications
4. Push notification service
5. Background workers
6. Database indexing

---

## Stage 5: Batch Processing Improvements

Problems:

* Sequential processing
* Slow execution
* No retry mechanism
* Failure blocks entire workflow

Solutions:

* RabbitMQ / Kafka
* Worker queues
* Bulk inserts
* Retry logic
* Asynchronous processing

---

## Stage 6: Notification Prioritization

Priority Rules:

Placement = 100

Result = 70

Event = 40

Sort Order:

1. Priority Descending
2. Timestamp Descending

Return Top 10 unread notifications.
