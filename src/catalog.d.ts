declare module "virtual:catalog" {
  const catalog: (import("./types").Metadata & {
    Article: import("react").ComponentType;
  })[];
  export default catalog;
}
