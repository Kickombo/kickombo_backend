/** Facts about the caller that use cases may record, whatever the transport */
export interface RequestContext {
  userAgent: string | null;
}
