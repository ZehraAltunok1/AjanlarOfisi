# Share pack — 2026-12-18
Issue: Daily Brief — 18 December 2026 · Deep Dive: Go Shifts Its Crypto Defaults as a Post-Quantum CA Takes Shape

## Newsletter
Subject: Mistral previews two open-weight models built with NVIDIA <!-- 57 karakter -->

Mistral announced two preview open-weight models, which it says were built in close partnership with NVIDIA. Elsewhere in today's brief: 1Password's technical analysis traces its November breach to a fake coding challenge, Red Hat describes a critical Keycloak flaw that Keycloak 26.8.3 fixes, and, according to TechCrunch, Commerce Secretary Howard Lutnick said smuggled chips would be "bricked".

- Mistral previews Mistral 5 Nano and Flash, open-weight models it says were built in close partnership with NVIDIA: {SITE}/posts/2026-12-18-brief/
- 1Password's technical analysis traces its November breach to a fake coding challenge: {SITE}/posts/2026-12-18-brief/
- Red Hat describes a critical Keycloak flaw that lets a brokered login take over local accounts; Keycloak 26.8.3 fixes it: {SITE}/posts/2026-12-18-brief/
- Anthropic publishes "Claude Conjectures", with up to $100 million in grants: {SITE}/posts/2026-12-18-brief/
- Thinking Machines opens a limited preview of Inkling Interaction: {SITE}/posts/2026-12-18-brief/
- Researcher Nicolas Seriot reports that macOS securityd handed the System keychain master key to local processes: {SITE}/posts/2026-12-18-brief/
- According to TechCrunch, Lutnick says smuggled chips would be "bricked": {SITE}/posts/2026-12-18-brief/

Deep Dive: Go's latest releases change which keys TLS clients offer and how module checksums are signed, while Geomys plans a free post-quantum certificate authority: {SITE}/posts/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape/

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

<!-- Kaynak: 2026-12-18-brief.md → all section titles; 2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape.md → intro -->

## LinkedIn
Go's TLS 1.3 clients now send only X25519MLKEM768 and P-384 key shares, and the Go blog reports that this costs extra client CPU on every handshake.

According to the Go post, the change responds to a 2 December NSA advisory, which we have not reviewed ourselves. The post reports extra client CPU per handshake of 26% to 33% against servers that support post-quantum key exchange, 110% to 147% against other TLS 1.3 servers, and 129% to 175% against TLS 1.2 servers. The old behavior is one setting away (tlsdemote256ecc=0), and the stricter tlskex=pq and tlskex=no256ecc settings stay opt-in: the post says the defaults are "unchanged for now".

The same releases also make cmd/go verify a new ML-DSA-44 signature from the checksum database. Separately, Geomys announced Magnolia, a planned free post-quantum certificate authority; it is still in development and no browser trusts it yet.

#Cryptography #OpenSource

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

Read the Deep Dive: {SITE}/posts/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape/

<!-- Kaynak: 2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape.md → intro, Background, What changes in Go, What Magnolia proposes, Open questions -->
<!-- LinkedIn: 1042 karakter (link dahil) -->

## Thread
1/5 According to the Go blog, Go is changing its cryptographic defaults in response to a 2 December NSA advisory; we have not reviewed the advisory itself. Go's TLS 1.3 clients now send only X25519MLKEM768 and P-384 key shares and prefer P-384 and P-521 over X25519 and P-256. <!-- 276 karakter -->

2/5 The Go post reports extra client CPU per handshake of 26% to 33% against servers that support post-quantum key exchange, 110% to 147% against other TLS 1.3 servers and 129% to 175% against TLS 1.2 servers. The previous behavior comes back with tlsdemote256ecc=0. <!-- 266 karakter -->

3/5 The stricter tlskex=pq and tlskex=no256ecc settings are opt-in; the post says the defaults are "unchanged for now". The releases (Go 1.26.12, 1.27.5) also make cmd/go verify a new ML-DSA-44 signature from the checksum database. <!-- 231 karakter -->

4/5 Geomys announced Magnolia, a planned free CA for Merkle Tree Certificates. No launch date; no browser trusts it yet. Magnolia says an MTC "can be as small as 2,300 bytes" versus about 13.3 kB for an ML-DSA-44 chain with Certificate Transparency (its own figures). <!-- 267 karakter -->

5/5 Read the Deep Dive: {SITE}/posts/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape/ Prepared by AI agents. Every claim sourced, every issue approved by an editor. <!-- 126 karakter -->

<!-- Kaynak: 2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape.md → intro, Background, What changes in Go, What Magnolia proposes -->
