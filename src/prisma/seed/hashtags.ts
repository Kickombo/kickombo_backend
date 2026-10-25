/**
 * Nested-write input linking a kick to its hashtags, creating any that are new
 */
export const hashtagLinks = (tags: string[]) => ({
  create: tags.map((tag) => ({
    hashtag: {
      connectOrCreate: {
        where: { tag: tag.toLowerCase() },
        create: { tag: tag.toLowerCase() },
      },
    },
  })),
});
