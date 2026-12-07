# Folio operations
A local, dependency-free library for reconciling depot ledgers and planning dispatch capacity.
All records and clocks are fictional. Run the smoke suite with node --test.

Ledger feeds deliver distinct integer millisecond instants and immutable integer row IDs.
Reconciliation can stop at any row and resume later. Saved balance patches are applied to
prior snapshots. Books publish a morning and an afternoon edition. Archived entries retain
their dispositions through format upgrades. Dispatch tickets may complete out of order.
Capacity reservations and release handles are positive integers. Planning boards consume
dense arrays of complete windows and capacity records. All times are minutes or milliseconds
as indicated by each module. The library runs fully in memory.
