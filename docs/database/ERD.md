# ERD Documentation

## Generic Master Management (STD)
- `std_header`: Stores category definitions.
- `std_detail`: Stores the actual master data linked to headers.

## PDAM Core
- `customer`: Linked to `std_detail` (CUST_GRP).
- `billing`: Linked to `customer` and `std_detail` (BILL_STS).

## Diagram (Mermaid)
```mermaid
erDiagram
    STD_HEADER ||--o{ STD_DETAIL : contains
    STD_DETAIL ||--o{ CUSTOMER : "defines group"
    CUSTOMER ||--o{ BILLING : "has"
    STD_DETAIL ||--o{ BILLING : "defines status"

    STD_HEADER {
        string field_code PK
        string field_name
        string module_name
        char is_active
    }

    STD_DETAIL {
        string field_code PK, FK
        string field_code_dt PK
        string description
        decimal ext_number_1
    }

    CUSTOMER {
        string id PK
        string name
        string address
        string customer_group_code FK
    }

    BILLING {
        string id PK
        string customer_id FK
        string period
        float usage
        float total_amount
        string status_code FK
    }
```
