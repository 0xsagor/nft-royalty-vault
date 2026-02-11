# NFT Royalty Vault

A professional implementation of a non-fungible token (NFT) contract that natively supports on-chain royalty specifications. By implementing the EIP-2981 standard, this contract ensures that marketplaces can easily query and respect creator royalties.

## Features
* **EIP-2981 Integration:** Standardized royalty info for cross-platform compatibility.
* **Auto-Incrementing IDs:** Gas-efficient token ID management using OpenZeppelin counters.
* **Metadata Support:** Ready for IPFS-based URI storage.
* **Flat File Structure:** Optimized for rapid auditing and deployment.

## Technical Overview
The contract allows the owner to set a global royalty percentage (in basis points) and a receiver address. For example, a 5% royalty is represented as `500` basis points.
