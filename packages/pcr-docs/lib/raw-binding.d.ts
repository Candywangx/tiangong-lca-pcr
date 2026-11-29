/** The release materializer installs the verified, deployment-specific binding before compilation. */
declare module '*raw-binding.json' {
  const binding: unknown;
  export default binding;
}
