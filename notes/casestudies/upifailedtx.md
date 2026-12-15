
# How UPI Handles Failed, Delayed, and Duplicate Transactions

## A. Problem Overview
When a user sends money over UPI, the request crosses at least four independent systems: the payer's app (PSP), the remitter bank, NPCI's central switch, and the beneficiary bank. If a network timeout happens mid-flight, the sender's account may be debited while the receiver never gets a confirmation.

## B. Real-World Context
- **Scale:** Billions of monthly transactions across hundreds of Indian banks.
- **Core Constraint:** Real-time settlement expectations with zero tolerance for silent money loss or double debits.

## C. Existing Implementation
### Request Flow
1. The PSP generates a globally unique transaction ID (`txnId`).
2. NPCI routes the debit request to the remitter bank and credit request to the beneficiary bank.
3. If no acknowledgment arrives within the timeout window, the transaction enters a **Pending** state instead of immediately failing.

### Reconciliation
Automated `ChkTxn` (Check Transaction) APIs and T+1 settlement cycles resolve ambiguous states and trigger auto-reversals.

## D. Technical Concepts
- **Idempotency:** Retrying a request with the same `txnId` never executes a second debit.
- **Eventual Consistency:** Temporary pending states converge to either `SUCCESS` or `REVERSED`.

## E. Failure Scenarios and Limitations
- **Beneficiary Bank Timeout:** Money is debited from the sender, but the credit confirmation is lost.
- **Retry Storms:** Impatient users retrying failed payments can trigger duplicate transfers if idempotency is poorly enforced on the client side.

## F. Potential Improvements
- Smarter client-side circuit breakers that warn users when a specific bank's switch is degraded.
- Faster asynchronous webhook-based status updates to reduce polling overhead.

## G. Trade-offs
- **Strict Consistency vs. Availability:** Waiting indefinitely for synchronous confirmation locks up threads; returning `PENDING` keeps throughput high at the cost of temporary user anxiety.

## H. Interview Takeaways
> Always emphasize **idempotency keys**, **explicit state machines** (`INITIATED → PENDING → SUCCESS/FAILED/REVERSED`), and **out-of-band reconciliation** when discussing payment systems.

## I. References
- NPCI UPI Procedural Guidelines & Technical Specifications

