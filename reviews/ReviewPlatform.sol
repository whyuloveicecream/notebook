// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint32} from "@fhevm/solidity/lib/FHE.sol";

contract ReviewPlatform is ZamaEthereumConfig {
    using FHE for euint32;
    struct Review {
        address reviewer;
        uint256 itemId;
        euint32 rating;
        bytes32 commentHash;
        uint256 timestamp;
    }

    mapping(uint256 => Review[]) public itemReviews;
    mapping(uint256 => euint32) public averageRatings;

    event ReviewSubmitted(uint256 indexed itemId, address indexed reviewer);
    event RatingUpdated(uint256 indexed itemId);

    function submitReview(
        uint256 itemId,
        euint32 encryptedRating,
        bytes32 encryptedComment
    ) external {
        itemReviews[itemId].push(Review({
            reviewer: msg.sender,
            itemId: itemId,
            rating: encryptedRating,
            commentHash: encryptedComment,
            timestamp: block.timestamp
        }));
        
        emit ReviewSubmitted(itemId, msg.sender);
    }

    function updateAverageRating(uint256 itemId, euint32 encryptedAverage) external {
        averageRatings[itemId] = encryptedAverage;
        emit RatingUpdated(itemId);
    }
}


