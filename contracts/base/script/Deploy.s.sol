// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

import "forge-std/Script.sol";
import "../src/ChainVote.sol";

contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);
        ChainVote chainVote = new ChainVote();
        console.log("ChainVote deployed to:", address(chainVote));
        vm.stopBroadcast();
    }
}
