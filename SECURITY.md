# Security policy

## Supported scope

The source candidate is a pre-release educational racing game. It is not a production service and has no guaranteed support period. The latest clean source candidate is the basis for fixes.

## Reporting

Report suspected security vulnerabilities privately to the project maintainer via GitHub's private vulnerability reporting feature if enabled. If it is not available, contact the maintainer privately without publishing exploit details or sensitive information. Include the affected commit, environment, reproducible steps, impact and possible mitigation. Do not include passwords, tokens, personal saves or other people's information.

## Network boundaries

LAN is intended for trusted participants on the same local network. The relay uses TCP/UDP port 5959 and is not an internet-facing service. Do not forward the port to the public internet. Private room PINs are not encryption or strong authentication. The Android wrapper restricts web navigation to the bundled game and uses a native bridge for local networking. The temporary-key APK is for developer testing only.

Please test only systems you own or have permission to test. We do not promise a particular response or fix timeline.
