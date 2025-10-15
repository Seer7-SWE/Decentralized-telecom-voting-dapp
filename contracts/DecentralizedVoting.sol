// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";

contract DecentralizedVoting is Ownable {
    struct Proposal {
        string title;
        string ipfsHash;
        uint256 voteCount;
        bool exists;
    }

    Proposal[] public proposals;

    // proposalId => voterIdHash => voted
    mapping(uint256 => mapping(bytes32 => bool)) public hasVoted;

    address public relayer;

    event ProposalCreated(uint256 indexed id, string title, string ipfsHash);
    event Voted(uint256 indexed id, bytes32 indexed voterIdHash);
    event RelayerChanged(address indexed newRelayer);

    modifier onlyRelayer() {
        require(msg.sender == relayer, "only relayer");
        _;
    }

    constructor() {}

    function setRelayer(address _relayer) external onlyOwner {
        relayer = _relayer;
        emit RelayerChanged(_relayer);
    }

    function createProposal(string calldata title, string calldata ipfsHash) external onlyOwner {
        proposals.push(Proposal({title: title, ipfsHash: ipfsHash, voteCount: 0, exists: true}));
        emit ProposalCreated(proposals.length - 1, title, ipfsHash);
    }

    function proposalCount() external view returns (uint256) {
        return proposals.length;
    }

    // Only the relayer can call this (backend)
    function voteByRelayer(uint256 proposalId, bytes32 voterIdHash) external onlyRelayer {
        require(proposalId < proposals.length, "invalid proposal");
        require(!hasVoted[proposalId][voterIdHash], "already voted");

        hasVoted[proposalId][voterIdHash] = true;
        proposals[proposalId].voteCount += 1;

        emit Voted(proposalId, voterIdHash);
    }

    // view helper
    function getProposal(uint256 id) external view returns (string memory title, string memory ipfsHash, uint256 voteCount, bool exists) {
        require(id < proposals.length, "invalid id");
        Proposal storage p = proposals[id];
        return (p.title, p.ipfsHash, p.voteCount, p.exists);
    }
}
