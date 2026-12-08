# Architecture decisions

Name the owner of each write, revision and lifecycle. Let higher layers consume versioned lower-layer interfaces; lower layers must not import upper product policy or types. Draw allowed edges and verify declarations plus a consumer. Keep canonical state separate from derived projections, caches and UI. A cache miss may mean unavailable; do not substitute unrelated data or convert integrity failure into missing data. Use a neutral three-layer example: app → contract → storage; storage must not import app.
