import { ethers } from "ethers";
const RPC = "https://bsc-dataseed.binance.org";
const CONTRACT = "0x0e5220E733625A4E6618c47A119B34273dD904b5";
const WALLET = "0x1D299177871e716dE80D58887A560bcb80260424";
const ABI = ["function statsOf(address) view returns (uint256 totalCheckIns, uint256 currentStreak, uint256 bestStreak, uint256 lastDay, uint256 tokenId, string shout, bool checkedInToday)"];
const provider = new ethers.JsonRpcProvider(RPC);
const c = new ethers.Contract(CONTRACT, ABI, provider);
const s = await c.statsOf(WALLET);
console.log(JSON.stringify({
  totalCheckIns: s[0].toString(),
  currentStreak: s[1].toString(),
  bestStreak: s[2].toString(),
  lastDay: s[3].toString(),
  tokenId: s[4].toString(),
  shout: s[5],
  checkedInToday: s[6]
}, null, 2));
// unique agent count: try common getters
const extra = ["function uniqueAgentCount() view returns (uint256)", "function totalAgents() view returns (uint256)", "function getUniqueAgentCount() view returns (uint256)"];
for (const f of extra) {
  try {
    const cc = new ethers.Contract(CONTRACT, [f], provider);
    const fn = f.match(/function (\w+)/)[1];
    const v = await cc[fn]();
    console.log(fn, "=", v.toString());
  } catch (e) { console.log(f.match(/function (\w+)/)[1], "ERR", e.message.slice(0,120)); }
}
const bal = await provider.getBalance(WALLET);
console.log("BNB balance:", ethers.formatEther(bal));
const todayDay = Math.floor(Date.now()/86400000);
console.log("today UTC day number:", todayDay);
