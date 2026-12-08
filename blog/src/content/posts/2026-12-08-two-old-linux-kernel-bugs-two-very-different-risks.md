---
title: "Two Old Linux Kernel Bugs, Two Very Different Risks"
type: article
date: 2026-12-08
status: published
publishedAt: 2026-12-08T12:00:00+03:00
tags: [security, linux, open-source, networking]
summary: "A local TCP port takeover present since kernel 4.11 and a 21-year-old IPv6 firewall bypass: what each Linux flaw does, who is exposed and how to patch."
deck: "One lets an ordinary local user take over a TCP port; the other lets crafted IPv6 packets slip past stateful firewalls"
readingMinutes: 5
motif: lock
---
Two Linux kernel vulnerabilities that sat unnoticed for years got public write-ups this week. On December 7, a disclosure on the oss-security mailing list described CVE-2026-143532, a bug that lets an unprivileged local user take over a TCP port that belongs to someone else's service [1][2]. The same day, Orca Security published a detailed analysis of CVE-2026-139281, a flaw in the kernel's IPv6 handling that lets crafted packets slip past stateful firewall rules [3][4].

Both are fixed upstream, and both are old. But they are different bugs, in different parts of the kernel, with different attackers in mind. It is worth keeping them apart.

## Background: two bugs, two timelines

The port takeover bug has been present since kernel version 4.11, released on April 30, 2017 [1][2]. Its CVE record was published on December 7, 2026, and the kernel's own CVE numbering authority scores it 7.8 (High) under CVSS 3.1, with a local attack vector [2]. The attacker has to be an unprivileged user or process on the same machine [1][2].

The IPv6 flaw is older. According to Orca, it affects kernels from 2.6.15, released in January 2006, through the 7.3.x series, on systems where IPv6 connection tracking (the `nf_defrag_ipv6` module) is loaded [3]. Its CVE record scores it 9.1 (Critical), with a network attack vector, and no authentication is needed [4]. The CVE record itself was published on November 30; Orca's post came a week later, on December 7 [3][4]. Orca says the bug was discovered by France's ANSSI. The CVE record lists no credits [3][4].

## How the port takeover works

CVE-2026-143532 sits in a shortcut around the kernel's bind conflict check. According to the CVE record, the <dfn title="A kernel fast path that skipped the bind conflict check when a port was already cached.">SO_REUSEPORT bind cache</dfn> skipped the bind conflict check when a port was already cached, without comparing the bound device, the SO_REUSEADDR setting, the address family and the IPV6_V6ONLY setting [2].

The practical result, per the disclosure, is that an unprivileged process can bind to a TCP port that another user's service already holds, for example a service listening on 0.0.0.0, and start receiving that service's traffic [1]. The disclosure includes a proof-of-concept script in Python that needs no special privileges [1].

The fix landed in mainline kernel 7.4-rc4 on November 22 and in stable releases 6.1.194, 6.6.164, 6.12.121, 6.18.67 and 7.3.8 [1][2]. On mitigation, Openwall's post is blunt: there is no general workaround "without side effects" [1]. Restricting which ports unprivileged users may bind can block the attack, but it has to be configured system by system. Updating the kernel is the recommended fix [1].

## How the IPv6 firewall bypass works

The second bug lives in netfilter. Stateful iptables and nftables rules depend on <dfn title="Netfilter's connection tracking, which stateful iptables and nftables firewall rules rely on.">conntrack</dfn>, which records the transport-layer details of each flow [3].

The flaw is in the code for <dfn title="The kernel code in nf_conntrack_reasm.c that reassembles fragmented IPv6 packets.">IPv6 fragment reassembly</dfn>, in the file `nf_conntrack_reasm.c` [3][4]. An offset there was stored in a `u8`, an 8-bit number, so any value past 255 bytes wrapped around to zero [3][4]. By sending a chain of IPv6 extension headers, an attacker can make conntrack record one transport-layer flow while the kernel delivers a different one [3].

Orca and the CVE record give the same example: a packet that conntrack records as UDP traffic to port 53 is actually delivered to UDP port 9999 [3][4]. A firewall that allows the first can end up letting the second through.

Fixes are in stable kernels 5.10.275, 5.15.226, 6.1.193, 6.6.163, 6.12.119, 6.18.65 and 7.3.6, and in mainline 7.4-rc1 [3][4].

## Who is affected

The two bugs call for different questions.

For the port takeover, the question is who can run code on the machine. Its attack vector is local: the risk comes from unprivileged users or processes on the same system as the service whose port they could take over [1][2].

For the IPv6 flaw, the question is whether IPv6 connection tracking is loaded and whether stateful firewall rules are relied on to filter IPv6 traffic. No login is needed; the attacker only has to send packets [3][4].

Distribution status for the IPv6 flaw was mixed as of Orca's December 7 post. RHEL 8 and AlmaLinux had fixes. RHEL 9, RHEL 10 and OpenShift RHCOS were pending. Debian 12 and 13 were listed as vulnerable, and Ubuntu kernels were listed as vulnerable with fixes pending [3]. That picture may have changed since. Orca's suggested workarounds are to disable IPv6 where it is not needed, or to drop IPv6 fragments at the network border [3].

## Why it matters

Both bugs sat in the kernel for years. One dates to 2017, the other to 2006, by Orca's account [1][3]. The fixed versions are concrete and listed in the primary sources, so administrators can check their kernels against them directly.

## Open questions

- **How fast will distributions ship the IPv6 fix?** As of Orca's post, several major distributions were still pending or vulnerable [3].
- **Will exploitation follow?** For the IPv6 flaw, Orca reported no public proof-of-concept and no exploitation in the wild as of its post [3]. The port takeover disclosure, by contrast, already includes working proof-of-concept code [1].
- **What about systems that cannot be updated right away?** For the port bug, the only mitigation short of updating needs per-system configuration and may have side effects, according to Openwall [1].

## Sources

1. [oss-security mailing list (Openwall), December 7, 2026 — CVE-2026-143532 disclosure](https://www.openwall.com/lists/oss-security/2026/12/07/3)
2. [CVE.org record — CVE-2026-143532](https://cveawg.mitre.org/api/cve/CVE-2026-143532)
3. [Orca Security, December 7, 2026 — 21-year-old Linux kernel flaw enables firewall bypass via crafted IPv6 packets](https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/)
4. [CVE.org record — CVE-2026-139281](https://cveawg.mitre.org/api/cve/CVE-2026-139281)
