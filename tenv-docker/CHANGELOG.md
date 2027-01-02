# tenv-workbench changelog

## v5.1.0 (from v5.0.1)

### Breaking or needs action
- Terragrunt `base64gzip()` now returns Go 1.27 gzip output, so a resource that compares it (for example `user_data_base64` with `user_data_replace_on_change`) can plan a replacement; use the experimental `base64gzip_compat()` to keep the old value.
- Terragrunt S3 bootstrap no longer adds the `RootAccess` bucket policy statement, and `skip_bucket_root_access` is deprecated (set `enable_bucket_root_access` to keep the statement). Terraform `log` and `pow` now fail when the result is ±Infinity.
- Cached AWS provider `6.75.0` includes breaking changes made in minor releases: the `aws_ebs_encryption_by_default` `id` is now the Region, nested `aws_wafv2_web_acl_rule` statements AWS rejects were removed, the `aws_route53domains_delegation_signer_record` import ID format changed, and RDS/DocumentDB clusters accept at most 3 `availability_zones`.

### Worth knowing
- Terraform 1.17 accepts variables and locals in provider requirements, adds `-minimal-refresh`, and makes Terraform Policy (`-policies`) generally available; `terraform version -json` now includes `format_version`.
- Terragrunt 1.2 adds non-interactive `terragrunt catalog --format`, and deprecates `--use-partial-parse-config-cache` (it no longer has any effect). Its experimental `mcp` server writes to disk only with `--allow=fs-rw`. tenv 4.16 contains bug fixes, dependency bumps and release-packaging changes.

### Changed in our image
- tenv `v4.15.1` → `v4.16.9`, Terraform `1.16.3` → `1.17.3`, Terragrunt `1.1.5` → `1.2.4`, AWS CLI `2.37.9` → `2.44.8`.
- Cached providers: AWS `6.65.0` → `6.75.0`, Vault `5.12.0` → `5.14.0`. Base: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).

### Links
- [Terraform 1.17 changelog](https://github.com/hashicorp/terraform/blob/v1.17.3/CHANGELOG.md) · [Terragrunt releases](https://github.com/gruntwork-io/terragrunt/releases) · [tenv releases](https://github.com/tofuutils/tenv/releases) · [AWS CLI changelog](https://github.com/aws/aws-cli/blob/v2/CHANGELOG.rst) · [AWS provider changelog](https://github.com/hashicorp/terraform-provider-aws/blob/v6.75.0/CHANGELOG.md) · [Vault provider changelog](https://github.com/hashicorp/terraform-provider-vault/blob/v5.14.0/CHANGELOG.md)

## v5.0.1

### Changed in our image
- Builds publish ordered `v5.0.1-r<number>` tags alongside `v5.0.1-latest` and `v5.0.1-<sha>`, with a GitHub release `tenv-workbench-v5.0.1-r<number>` per build.
- Base image: `ghcr.io/spigell/universal-workbench` (ordered build tag from the dispatch, or the newest published one).
- Bundles tenv `v4.15.1` with Terraform `1.16.3`, Terragrunt `1.1.5` and AWS CLI `2.37.9`.
