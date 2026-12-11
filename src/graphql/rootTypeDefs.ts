/** The root types; each module adds its operations with \`extend type\` */
export const rootTypeDefs = /* GraphQL */ `
  "Reads. Most work signed out; those that need you say so"
  type Query

  "Changes. All need a signed-in person (Authorization: Bearer <access token>)"
  type Mutation
`;
