# ocra-gh-check

Scratch repository for trying [Ocra](https://ocracloud.com)'s GitHub reviews end to end. Its pull requests are reviewed by the Ocra Cloud GitHub App installed on the organization; the repository runs no review workflow of its own. The [GitHub setup guide](https://ocracloud.com/docs/github) is the reference for new installations.

[CODEOWNERS](.github/CODEOWNERS) assigns owners to workflow and Ocra configuration changes.

## History

[Open-CR-Agent #289](https://github.com/ocrahq/Open-CR-Agent/issues/289) records the original test of the self-hosted Action setup on [PR #1](https://github.com/ocrahq/ocra-gh-check/pull/1), run by a workflow that used a separate GitHub App. That App was not installed after the repository moved to the `ocrahq` organization, so the workflow was removed (#32).
