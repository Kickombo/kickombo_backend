/** Whether either person blocked the other; the social feature provides it */
export interface ProfileVisibility {
  hidden(viewerId: string, userId: string): Promise<boolean>;
}

/** An uploaded image ready to use as an avatar or banner; the media feature provides it */
export interface ProfileImages {
  imageUrl(userId: string, mediaId: string): Promise<string>;
}

/** Club details for favourite clubs; the matches feature provides it */
export interface TeamCatalog {
  byIds(ids: string[]): Promise<{ id: string }[]>;
}
