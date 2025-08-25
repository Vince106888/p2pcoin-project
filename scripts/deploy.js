async function main() {
  const initialSupply = 1000000; // 1 million tokens
  const P2Pcoin = await ethers.getContractFactory("P2Pcoin");
  const p2pcoin = await P2Pcoin.deploy(initialSupply);

  await p2pcoin.deployed();
  console.log(`✅ P2Pcoin deployed at: ${p2pcoin.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
