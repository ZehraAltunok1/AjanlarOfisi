---
title: "HashiCorp's CI Breach Reaches HCP Terraform"
type: article
date: 2026-12-09
status: published
publishedAt: 2026-12-09T12:00:00+03:00
tags: [security, cloud, supply-chain, developer-tools]
summary: "HashiCorp suspended HCP Terraform after finding unauthorized access. What the company confirms, what researchers claim, and what users can do now."
deck: "What HashiCorp has confirmed, what outside researchers claim, and what Terraform and Vault users can do while the investigation continues"
readingMinutes: 5
motif: lock
---
HashiCorp has suspended HCP Terraform. In an update to its security bulletin HCSEC-2026-64, posted on December 9 at 16:13 UTC, the company said it had found unauthorized access in the environment behind <dfn title="HashiCorp's hosted Terraform service, formerly called Terraform Cloud.">HCP Terraform</dfn> and had suspended the service to contain it [1]. HashiCorp said it would share updates on restoring service [1].

The suspension is the latest step in an incident that started in HashiCorp's build pipeline, and the picture is still moving: the bulletin has been updated twice since it was first posted on December 7. Everything below describes the situation as of December 9, 16:13 UTC.

## How it started

HashiCorp says it identified suspicious activity in its <dfn title="Continuous integration: the automated systems that build and test code.">CI</dfn> systems, the systems involved in building, signing and distributing its software, on December 5 [1]. The bulletin first went up on December 7 at 18:51 UTC. At that point the company said it had restricted new releases as a precaution and planned to rotate signing credentials that might have been affected [1].

On the same day, two outside reports described how the attack reportedly worked. Orca Security, and The Register citing the security firm Aikido, said two HashiCorp bot accounts were used on December 5 to push malicious branches containing GitHub Actions workflows to about a dozen repositories; Orca said at least 12 [2][3]. According to both reports, the workflows encoded secrets before printing them to public job logs, which reportedly let them slip past GitHub's <dfn title="GitHub's automatic hiding of secrets in job logs.">secret masking</dfn> [2][3].

The Register, citing Aikido, reported that credentials were taken from at least six repositories, including Vault, Packer, the developer portal and the AWS, Google Cloud and Azure providers [3]. The items the researchers say were stolen include release signing keys, Signore credentials, an Artifactory token, a Terraform Registry token, GitHub tokens and a Vercel API token [2][3]. Both reports also say no malicious code was found on default or release branches, and that attempts to reach HashiCorp's internal CI Vault failed [2][3]. Neither had a comment from HashiCorp when it was published, and HashiCorp has not confirmed the researchers' list of stolen credentials.

## What HashiCorp has confirmed

HashiCorp's second update, on December 8 at 21:49 UTC, focused on signing. The company said its investigation into the "Signore1" signing key was complete and had found no evidence that the key was compromised or exfiltrated [1]. It also said there had been no unauthorized successful release signing between December 4 and December 8, and that Vault binaries passed integrity checks [1]. The company was careful to add that finishing these checks "does not mean" the overall investigation is over [1].

Here the two accounts pull in different directions. The researchers report that release signing keys were among the stolen items [2][3]. HashiCorp says it found no evidence that its Signore1 key was compromised [1]. The public sources do not reconcile these statements, and we do not try to here; both are given with their sources.

On the products themselves, HashiCorp's bulletin says self-managed Vault, Terraform, Packer, Boundary, Consul and Nomad are not affected [1]. It says releases on releases.hashicorp.com and IBM Passport Advantage have been verified as authentic, and that HashiCorp-maintained providers, including those for AWS, Azure and GCP, as well as Vault plugins, have been verified [1]. Providers made by third parties are outside the scope of that review [1].

The third update, on December 9, changed the focus from signing to the hosted service, with the discovery of unauthorized access in the HCP Terraform environment and the suspension that followed [1].

## Who it affects

The most direct effect falls on HCP Terraform customers, whose service is suspended until HashiCorp restores it [1]. HashiCorp says it will notify clients if it determines that they or their data have been affected; it has reported no such impact so far, and the investigation is ongoing [1].

Teams running HashiCorp's self-managed products are, according to the bulletin, not affected [1]. Still, the bulletin asks customers to take several steps [1]:

- Review their logs.
- Pin dependencies with Terraform's <dfn title="Terraform's lock file that pins provider versions, recording checksums for them.">dependency lock file</dfn>; Orca names this file `.terraform.lock.hcl` and notes that it records checksums [2].
- Get providers only from official channels, such as the Terraform Registry.
- Temporarily avoid automated upgrades.

Because HashiCorp has verified only its own providers, users of third-party providers cannot rely on that review [1].

## Our take

Most of what is publicly known so far comes from two places that do not fully agree: HashiCorp's own bulletin and outside researchers. The bulletin is the authoritative record of what HashiCorp has checked, but it has been revised as the investigation moves on, and the December 9 update shows that the scope can still widen. Readers relying on HCP Terraform or HashiCorp providers should treat each update as a snapshot rather than a final verdict.

## Open questions

- **How did the attackers reach HCP Terraform?** The December 9 update reports unauthorized access in that environment but, in the text cited here, does not explain how it happened [1].
- **When will HCP Terraform return?** HashiCorp has said it will share updates on restoring service [1].
- **Which credentials were actually taken?** The researchers' list has not been confirmed by HashiCorp, and their claim about release signing keys sits uneasily with HashiCorp's finding on Signore1 [1][2][3].
- **Is any client data affected?** HashiCorp has reported no impact so far and says it will notify clients if it finds any [1].

## Sources

1. HashiCorp, security bulletin HCSEC-2026-64 (updated December 9, 2026) — https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844
2. Orca Security, blog post on the HashiCorp GitHub breach (December 7, 2026) — https://orca.security/resources/blog/hashicorp-github-breach-reportedly-exposes-production-signing-keys-threatening-terraform-and-vault-supply-chain/
3. The Register, report on the HashiCorp CI breach citing Aikido (December 7, 2026) — https://www.theregister.com/a/5314969
