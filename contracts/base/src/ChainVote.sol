// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

contract ChainVote {
    struct Proposal {
        string description;
        uint256 voteCountYes;
        uint256 voteCountNo;
        uint256 endTime;
        bool exists;
    }

    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    uint256 public nextProposalId;

    event ProposalCreated(uint256 indexed id, string description, uint256 endTime);
    event Voted(uint256 indexed id, address indexed voter, bool support);

    function createProposal(string calldata description) external returns (uint256) {
        uint256 id = nextProposalId++;
        proposals[id] = Proposal({
            description: description,
            voteCountYes: 0,
            voteCountNo: 0,
            endTime: block.timestamp + 7 days,
            exists: true
        });
        emit ProposalCreated(id, description, block.timestamp + 7 days);
        return id;
    }

    function vote(uint256 proposalId, bool support) external {
        require(proposals[proposalId].exists, "Proposal does not exist");
        require(block.timestamp < proposals[proposalId].endTime, "Voting ended");
        require(!hasVoted[proposalId][msg.sender], "Already voted");

        hasVoted[proposalId][msg.sender] = true;
        if (support) {
            proposals[proposalId].voteCountYes++;
        } else {
            proposals[proposalId].voteCountNo++;
        }
        emit Voted(proposalId, msg.sender, support);
    }

    function getProposal(uint256 proposalId) external view returns (Proposal memory) {
        return proposals[proposalId];
    }
}
