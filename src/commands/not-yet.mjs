export const notYet = (command, version) => {
  console.log(`mamac ${command} is planned for ${version}. See docs/08-roadmap.md.`);
  process.exitCode = 2;
};
