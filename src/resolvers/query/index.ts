export const Query = {
  hello: () => "Hello from SoccerVerse GraphQL!",
  
  me: async (parent: any, args: any, context: any) => {
    // TODO: Implement user authentication context
    return {
      id: "1",
      username: "soccerfan",
      email: "fan@soccerverse.com",
      credibility_score: 0,
    };
  },
  
  users: async (parent: any, args: any, context: any) => {
    // TODO: Implement user listing
    return [];
  },
};
