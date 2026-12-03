import { ethers } from "ethers";
const iface = new ethers.Interface(["function checkIn(string shout) external"]);
console.log(iface.encodeFunctionData("checkIn", [""]));
