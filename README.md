# Parcel reports

A dependency-free, in-memory example for preparing pickup manifests and partner reports.
All inputs are fictional. The package has no network, persistence, or credentials.
Run the smoke check with `node --test`.

Manifest input is a dense array of complete pickup records in caller-specified order.
The partner format contains public manifest fields. Internal bookkeeping fields are reserved
for staff exports. Daily activity snapshots are aggregated independently and report one
count per distinct event, including when a dispatcher retries an event within the snapshot.
